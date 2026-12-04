export type RecordingTarget = { account: string; workspace: string; course: string; lecture: string };
export type LocalRecording = RecordingTarget & {
  id: string; title: string; started_at: string; ended_at: string; sample_rate: number;
  status: "capturing" | "review" | "interrupted" | "saved"; frames: number; segments: number;
  retain_transcript: boolean | null; registered: boolean; recovered: boolean;
};

type Chunk = { id: string; seq: number; buffer: ArrayBuffer; sha256: string };

export function recordingStore(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("companion-recordings", 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      db.createObjectStore("recordings", { keyPath: "id" }).createIndex("target", ["account", "workspace", "course", "lecture"]);
      db.createObjectStore("chunks", { keyPath: ["id", "seq"] });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function completed(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error ?? new Error("Recording storage transaction aborted"));
  });
}

function result<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

const keys = (id: string) => IDBKeyRange.bound([id, 0], [id, Number.MAX_SAFE_INTEGER]);
const owns = (row: LocalRecording | undefined, target: RecordingTarget) =>
  row?.account === target.account && row.workspace === target.workspace &&
  row.course === target.course && row.lecture === target.lecture;

export async function history(db: IDBDatabase, target: RecordingTarget): Promise<LocalRecording[]> {
  const tx = db.transaction("recordings");
  return (await result<LocalRecording[]>(tx.objectStore("recordings").index("target")
    .getAll([target.account, target.workspace, target.course, target.lecture])))
    .sort((a, b) => b.started_at.localeCompare(a.started_at));
}

export async function writeRecording(db: IDBDatabase, row: LocalRecording, create = false) {
  const tx = db.transaction("recordings", "readwrite", { durability: "strict" });
  const store = tx.objectStore("recordings");
  const done = completed(tx);
  if (create) store.add(row);
  else {
    const lookup = store.get(row.id);
    lookup.onsuccess = () => {
      if (!owns(lookup.result, row)) tx.abort();
      else store.put(row);
    };
  }
  await done;
}

async function checksum(buffer: ArrayBuffer) {
  return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", buffer)),
    byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function appendAudio(db: IDBDatabase, row: LocalRecording, buffer: ArrayBuffer): Promise<LocalRecording> {
  const sha256 = await checksum(buffer);
  const updated = { ...row, segments: row.segments + 1, frames: row.frames + buffer.byteLength / 2,
    ended_at: new Date(Math.max(Date.now(), Date.parse(row.started_at))).toISOString() };
  const tx = db.transaction(["recordings", "chunks"], "readwrite", { durability: "strict" });
  tx.objectStore("chunks").add({ id: row.id, seq: row.segments, buffer, sha256 } satisfies Chunk);
  tx.objectStore("recordings").put(updated);
  await completed(tx);
  return updated;
}

export async function removeRecording(db: IDBDatabase, target: RecordingTarget, row: LocalRecording) {
  const tx = db.transaction(["recordings", "chunks"], "readwrite", { durability: "strict" });
  const done = completed(tx);
  const store = tx.objectStore("recordings");
  const lookup = store.get(row.id);
  lookup.onsuccess = () => {
    const current: LocalRecording | undefined = lookup.result;
    if (!current || !owns(current, target) || current.status === "saved") {
      tx.abort();
      return;
    }
    store.delete(row.id);
    tx.objectStore("chunks").delete(keys(row.id));
  };
  await done;
}

export function wavHeader(rate: number, bytes: number) {
  if (bytes >= 0xffff_ff00) throw new Error("Recording is too large for a WAV file");
  const buffer = new ArrayBuffer(44);
  const data = new DataView(buffer);
  const tag = (offset: number, text: string) => [...text].forEach((ch, i) => data.setUint8(offset + i, ch.charCodeAt(0)));
  tag(0, "RIFF"); data.setUint32(4, 36 + bytes, true); tag(8, "WAVE"); tag(12, "fmt ");
  data.setUint32(16, 16, true); data.setUint16(20, 1, true); data.setUint16(22, 1, true);
  data.setUint32(24, rate, true); data.setUint32(28, rate * 2, true);
  data.setUint16(32, 2, true); data.setUint16(34, 16, true);
  tag(36, "data"); data.setUint32(40, bytes, true);
  return buffer;
}

export async function playback(db: IDBDatabase, target: RecordingTarget, row: LocalRecording) {
  const tx = db.transaction(["recordings", "chunks"]);
  const chunks = await new Promise<Chunk[]>((resolve, reject) => {
    const lookup = tx.objectStore("recordings").get(row.id);
    lookup.onerror = () => reject(lookup.error);
    lookup.onsuccess = () => {
      if (!owns(lookup.result, target)) { reject(new Error("Recording unavailable")); return; }
      void result<Chunk[]>(tx.objectStore("chunks").getAll(keys(row.id))).then(resolve, reject);
    };
  });
  const playable: ArrayBuffer[] = [];
  for (const chunk of chunks) {
    if (chunk.buffer.byteLength % 2 === 0 && await checksum(chunk.buffer) === chunk.sha256) {
      playable.push(chunk.buffer);
    }
  }
  const bytes = playable.reduce((size, buffer) => size + buffer.byteLength, 0);
  return {
    audio: bytes ? new Blob([wavHeader(row.sample_rate, bytes), ...playable], { type: "audio/wav" }) : null,
    frames: bytes / 2,
    damaged: playable.length !== row.segments || bytes / 2 !== row.frames,
  };
}
