"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { appendAudio, history, playback, recordingStore, removeRecording, writeRecording,
  type LocalRecording, type RecordingTarget } from "@/lib/recording/store";
import { registerRecording } from "./recording-actions";
import { browserSessionChanged } from "@/lib/recording/session";

const english = {
  heading: "Recordings", title: "Recording title", consent: "I have permission to record this session.",
  help: "Keep this page open during recording. A browser interruption may leave only the audio already saved on this device.",
  start: "Start recording", pause: "Pause", resume: "Resume", stop: "Stop and review",
  review: "Recording review", save: "Save recording", discard: "Discard", confirm: "Discard this recording and its audio from this browser?",
  close: "Close review",
  recover: "Recover available audio", open: "Open recording", history: "Recording history", empty: "No recordings on this device.",
  missing: "The microphone is unavailable or blocked. Check your browser permissions and try again.",
  storage: "Could not write to browser storage. Available audio is kept for recovery.",
  busy: "A recording is already active in this browser.", starting: "Starting", recording: "Recording",
  paused: "Paused", saving: "Saving", idle: "Ready", damaged: "Some audio is missing or damaged. Playback contains the verified portions.",
  interrupted: "Recording interrupted. Review the audio that was saved.", saved: "Saved on this device.",
  metadata: "Audio is saved locally. The recording details could not be registered. Retry when the service is available.",
  export: "Download audio", retain: "Keep full transcript if processed later", choose: "Decide when processing",
  yes: "Keep", no: "Do not keep", elapsed: "Saved audio", noAudio: "There is no playable audio in this recording.",
  locked: "Recording access changed. Reopen this lecture after signing in.",
  offline: "Could not verify access to this lecture. Try again when the service is available.",
};
const urdu: typeof english = {
  heading: "ریکارڈنگز", title: "ریکارڈنگ کا عنوان", consent: "مجھے یہ سیشن ریکارڈ کرنے کی اجازت ہے۔",
  help: "ریکارڈنگ کے دوران یہ صفحہ کھلا رکھیں۔ براؤزر بند ہونے پر صرف پہلے سے محفوظ آواز دستیاب ہو سکتی ہے۔",
  start: "ریکارڈنگ شروع کریں", pause: "روکیں", resume: "جاری رکھیں", stop: "ختم کریں اور دیکھیں",
  review: "ریکارڈنگ کا جائزہ", save: "ریکارڈنگ محفوظ کریں", discard: "حذف کریں", confirm: "کیا اس براؤزر سے یہ ریکارڈنگ اور اس کی آواز حذف کریں؟",
  close: "جائزہ بند کریں",
  recover: "دستیاب آواز بحال کریں", open: "ریکارڈنگ کھولیں", history: "ریکارڈنگ کی فہرست", empty: "اس آلے پر کوئی ریکارڈنگ نہیں۔",
  missing: "مائیکروفون دستیاب نہیں یا اجازت نہیں ہے۔ براؤزر کی اجازت دیکھ کر دوبارہ کوشش کریں۔",
  storage: "براؤزر میں محفوظ نہیں ہو سکا۔ دستیاب آواز بحالی کے لیے موجود ہے۔",
  busy: "اس براؤزر میں ایک ریکارڈنگ جاری ہے۔", starting: "شروع ہو رہی ہے", recording: "ریکارڈ ہو رہا ہے",
  paused: "رکی ہوئی", saving: "محفوظ ہو رہا ہے", idle: "تیار", damaged: "کچھ آواز غائب یا خراب ہے۔ صرف تصدیق شدہ حصے چلیں گے۔",
  interrupted: "ریکارڈنگ میں خلل آیا۔ محفوظ آواز کا جائزہ لیں۔", saved: "اس آلے پر محفوظ ہے۔",
  metadata: "آواز مقامی طور پر محفوظ ہے۔ تفصیلات درج نہیں ہو سکیں۔ خدمت دستیاب ہونے پر دوبارہ کوشش کریں۔",
  export: "آواز ڈاؤن لوڈ کریں", retain: "بعد میں پروسیسنگ پر مکمل متن رکھیں", choose: "پروسیسنگ کے وقت فیصلہ کریں",
  yes: "رکھیں", no: "نہ رکھیں", elapsed: "محفوظ آواز", noAudio: "اس ریکارڈنگ میں چلانے کے قابل آواز نہیں۔",
  locked: "ریکارڈنگ تک رسائی بدل گئی ہے۔ سائن اِن کے بعد یہ لیکچر دوبارہ کھولیں۔",
  offline: "لیکچر تک رسائی کی تصدیق نہیں ہوئی۔ سہولت دستیاب ہونے پر دوبارہ کوشش کریں۔",
};
type Phase = "idle" | "starting" | "recording" | "paused" | "saving";

type Capture = {
  context: AudioContext; node: AudioWorkletNode; stream: MediaStream; row: LocalRecording;
  queued: Promise<void>; pending: number; closing: boolean; failed: boolean; release: () => void;
  ackStop?: () => void;
};

function captureLock() {
  return new Promise<(() => void) | null>((resolve, reject) => {
    if (!navigator.locks) return resolve(null);
    void navigator.locks.request("companion-microphone", { ifAvailable: true }, lock => {
      if (!lock) return resolve(null);
      return new Promise<void>(release => resolve(release));
    }).catch(reject);
  });
}

async function recordingAccess(path: string, owner: string) {
  try {
    const response = await fetch(path, { cache: "no-store", signal: AbortSignal.timeout(15000) });
    if (response.ok) return (await response.json()).account === owner ? "allowed" : "denied";
    if ([401, 403, 404].includes(response.status)) return "denied";
  } catch {
    // Preserve local data when the service cannot be reached.
  }
  return "unavailable";
}

export function Recorder({ target, locale, lectureTitle, sessionChange }: {
  target: RecordingTarget; locale: "en" | "ur"; lectureTitle: string; sessionChange: string;
}) {
  const copy = locale === "ur" ? urdu : english;
  const [db, setDb] = useState<IDBDatabase>();
  const [rows, setRows] = useState<LocalRecording[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [title, setTitle] = useState(lectureTitle);
  const [consent, setConsent] = useState(false);
  const [duration, setDuration] = useState(0);
  const [notice, setNotice] = useState<keyof typeof english>();
  const [review, setReview] = useState<LocalRecording>();
  const [url, setUrl] = useState<string>();
  const [locked, setLocked] = useState(false);
  const invalidated = useRef(false);
  const section = useRef<HTMLElement>(null);
  const objectUrl = useRef<string | undefined>(undefined);
  const player = useRef<HTMLAudioElement>(null);
  const mounted = useRef(false);
  const operation = useRef(false);
  const capture = useRef<Capture | null>(null);
  const authorization = useRef(target);
  const accessPath = "/workspaces/" + target.workspace + "/courses/" + target.course +
    "/lectures/" + target.lecture + "/recording-access";

  const revokeAudio = useCallback(() => {
    player.current?.pause();
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    objectUrl.current = undefined;
  }, []);

  const lock = useCallback(() => {
      if (invalidated.current) return;
      invalidated.current = true;
      revokeAudio();
      const session = capture.current;
      if (session && !session.closing) {
        session.closing = true;
        session.stream.getTracks().forEach(track => track.stop());
        void session.context.close().catch(() => {});
        void session.queued.finally(session.release);
      }
      setLocked(true);
      setRows([]);
      setReview(undefined);
      setUrl(undefined);
  }, [revokeAudio]);

  useEffect(() => {
    const check = () => { if (browserSessionChanged(sessionChange)) lock(); };
    const hide = () => {
      if (section.current) section.current.style.visibility = "hidden";
      lock();
    };
    const restore = (event: PageTransitionEvent) => { if (event.persisted) window.location.reload(); };
    const timer = window.setInterval(check, 500);
    window.addEventListener("focus", check);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("pagehide", hide);
    window.addEventListener("pageshow", restore);
    check();
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", check);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("pagehide", hide);
      window.removeEventListener("pageshow", restore);
    };
  }, [sessionChange, lock, revokeAudio]);

  useEffect(() => {
    let active = true;
    let opened: IDBDatabase | undefined;
    mounted.current = true;
    const context = authorization.current;
    async function initialize() {
      const access = await recordingAccess(accessPath, context.account);
      if (!active || invalidated.current) return;
      if (access === "denied" || browserSessionChanged(sessionChange)) { lock(); return; }
      if (access === "unavailable") {
        setNotice("offline");
        return;
      }
      const client = await recordingStore();
      opened = client;
      if (!active) { client.close(); return; }
      setDb(client);
      const rows = await history(client, context);
      if (active && !invalidated.current) setRows(rows);
    }
    void initialize().catch(() => { if (active) setNotice("storage"); });
    return () => {
      active = false;
      mounted.current = false;
      const session = capture.current;
      if (session) {
        session.closing = true;
        session.stream.getTracks().forEach(track => track.stop());
        void session.context.close().catch(() => {});
        void session.queued.finally(() => { session.release(); opened?.close(); });
      } else {
        opened?.close();
      }
    };
  }, [accessPath, sessionChange, lock]);

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  async function verifyAccess() {
    if (invalidated.current) return false;
    const access = browserSessionChanged(sessionChange) ? "denied" : await recordingAccess(accessPath, target.account);
    if (access === "denied" || browserSessionChanged(sessionChange)) lock();
    else if (access === "unavailable") setNotice("offline");
    return access === "allowed" && !invalidated.current;
  }

  async function open(row: LocalRecording) {
    if (!db) return;
    setUrl(undefined);
    setReview(row);
    setTitle(row.title);
    const available = await playback(db, target, row);
    if (!mounted.current || invalidated.current || browserSessionChanged(sessionChange)) return;
    setDuration(available.frames / row.sample_rate);
    setNotice(available.damaged ? "damaged" : row.status === "capturing" || row.status === "interrupted" ? "interrupted" : undefined);
    if (available.audio) {
      objectUrl.current = URL.createObjectURL(available.audio);
      setUrl(objectUrl.current);
    }
  }

  async function finish(session: Capture, interrupted: boolean) {
    if (!db || session.closing) return;
    session.closing = true;
    setPhase("saving");
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const acknowledged = new Promise<boolean>(resolve => {
        session.ackStop = () => resolve(true);
        timer = setTimeout(() => resolve(false), 1200);
      });
      session.node.port.postMessage("stopped");
      const flushed = await acknowledged;
      session.stream.getTracks().forEach(track => track.stop());
      await session.queued;
      const recovered = interrupted || !flushed || session.failed;
      const row = { ...session.row, status: recovered ? "interrupted" as const : "review" as const, recovered };
      if (mounted.current && !invalidated.current) {
        await writeRecording(db, row);
        setRows(await history(db, target));
        await open(row);
        if (session.failed) setNotice("storage");
      }
    } catch {
      if (mounted.current) setNotice("storage");
    } finally {
      clearTimeout(timer);
      session.stream.getTracks().forEach(track => track.stop());
      await session.context.close().catch(() => {});
      session.release();
      capture.current = null;
      if (mounted.current) setPhase("idle");
    }
  }

  async function start() {
    if (!db || operation.current || capture.current || !consent || !title.trim()) return;
    operation.current = true;
    setPhase("starting"); setNotice(undefined); setReview(undefined); setUrl(undefined); setDuration(0);
    let release: (() => void) | null = null;
    let stream: MediaStream | undefined;
    let context: AudioContext | undefined;
    let error: keyof typeof english = "storage";
    try {
      if (!await verifyAccess() || !mounted.current) return;
      if (!navigator.locks) { setNotice("missing"); return; }
      release = await captureLock();
      if (!release) { setNotice("busy"); return; }
      const id = crypto.randomUUID();
      error = "missing";
      stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1 }, video: false });
      if (!mounted.current || invalidated.current) return;
      context = new AudioContext();
      await context.audioWorklet.addModule("/pcm-recorder.js");
      await context.resume();
      if (!mounted.current || invalidated.current) return;
      const node = new AudioWorkletNode(context, "pcm-recorder");
      const stamp = new Date().toISOString();
      const row: LocalRecording = {
        ...target, id, title: title.trim(), started_at: stamp, ended_at: stamp,
        sample_rate: context.sampleRate, status: "capturing", frames: 0, segments: 0,
        retain_transcript: null, registered: false, recovered: false,
      };
      error = "storage";
      await writeRecording(db, row, true);
      if (!mounted.current || invalidated.current) return;
      const session: Capture = { row, context, stream, node, release, queued: Promise.resolve(),
        pending: 0, closing: false, failed: false };
      capture.current = session;
      node.port.onmessage = ({ data }) => {
        if (data.mode === "stopped") session.ackStop?.();
        if (data.mode === "recording" && !session.closing) setPhase("recording");
        if (data.mode === "paused" && !session.closing) setPhase("paused");
        if (!(data.buffer instanceof ArrayBuffer) || session.failed) return;
        if (session.pending >= 8) {
          session.failed = true;
          void finish(session, true);
          return;
        }
        session.pending++;
        session.queued = session.queued.then(async () => {
          session.row = await appendAudio(db, session.row, data.buffer);
          if (mounted.current) setDuration(session.row.frames / session.row.sample_rate);
        }).catch(() => {
          session.failed = true;
          void finish(session, true);
        }).finally(() => { session.pending--; });
      };
      node.onprocessorerror = () => { void finish(session, true); };
      for (const track of stream.getAudioTracks()) {
        track.addEventListener("ended", () => { void finish(session, true); });
        track.addEventListener("mute", () => { void finish(session, true); });
      }
      context.addEventListener("statechange", () => {
        if (session.context.state !== "running") void finish(session, true);
      });
      context.createMediaStreamSource(stream).connect(node).connect(context.destination);
      node.port.postMessage("recording");
      release = null; stream = undefined; context = undefined;
    } catch {
      if (mounted.current) setNotice(error);
    } finally {
      stream?.getTracks().forEach(track => track.stop());
      await context?.close().catch(() => {});
      release?.();
      if (!capture.current && mounted.current) setPhase("idle");
      operation.current = false;
    }
  }

  async function reviewRow(row: LocalRecording) {
    if (operation.current || phase !== "idle") return;
    operation.current = true;
    const release = await captureLock().catch(() => null);
    try {
      if (!release) { setNotice("busy"); return; }
      if (!await verifyAccess() || !mounted.current) return;
      await open(row);
    } catch {
      setNotice("storage");
    } finally {
      release?.();
      operation.current = false;
    }
  }

  async function save() {
    if (!review || !db || operation.current || !url || !title.trim()) return;
    operation.current = true;
    setPhase("saving");
    const saved = { ...review, title: title.trim(), status: "saved" as const,
      recovered: review.recovered || review.status === "capturing" || review.status === "interrupted" };
    try {
      if (invalidated.current || browserSessionChanged(sessionChange)) { lock(); return; }
      await writeRecording(db, saved);
      setReview(saved);
      const { id, started_at, ended_at, sample_rate, retain_transcript } = saved;
      const registered = await registerRecording(target.account, target.workspace, target.course, target.lecture, {
        id, title: saved.title, started_at, ended_at, sample_rate, retain_transcript,
        duration_ms: Math.max(1, Math.round(duration * 1000)), status: saved.recovered ? "recovered" : "saved",
      }).catch(() => false);
      if (registered) await writeRecording(db, { ...saved, registered });
      setReview({ ...saved, registered });
      setRows(await history(db, target));
      setNotice(registered ? "saved" : "metadata");
    } catch {
      setNotice("storage");
    } finally {
      operation.current = false;
      setPhase("idle");
    }
  }

  async function discard() {
    if (!review || !db || operation.current || !window.confirm(copy.confirm)) return;
    operation.current = true;
    try {
      if (!await verifyAccess() || !mounted.current) return;
      await removeRecording(db, target, review);
      setRows(await history(db, target));
      setReview(undefined); setUrl(undefined); setNotice(undefined); setDuration(0); setTitle(lectureTitle);
    } catch {
      setNotice("storage");
    } finally {
      operation.current = false;
    }
  }

  const lockedReview = review?.status === "saved";
  return <section id="recordings" ref={section} className="account-card grid min-w-0 gap-4" aria-labelledby="recording-heading">
    <h2 id="recording-heading" className="text-xl font-semibold">{copy.heading}</h2>
    {locked ? <p role="status">{copy.locked}</p> : <>
    <p className="text-sm text-muted">{copy.help}</p>
    <p role="status" aria-live="polite">{copy[phase]}{notice ? " · " + copy[notice] : ""}</p>
    {!db && notice === "offline" && <button className="account-secondary" onClick={() => window.location.reload()}>
      {locale === "ur" ? "دوبارہ کوشش کریں" : "Try again"}
    </button>}
    <p>{copy.elapsed} <output>{Math.floor(duration / 60)}:{String(Math.floor(duration % 60)).padStart(2, "0")}</output></p>
    <label className="account-label">{copy.title}
      <input dir="auto" className="account-input" maxLength={120} value={title}
        disabled={phase !== "idle" || lockedReview} onChange={event => setTitle(event.target.value)} />
    </label>
    {phase === "recording" || phase === "paused" ? <div className="flex flex-wrap gap-3">
      <button className="account-secondary" onClick={() => capture.current?.node.port.postMessage(phase === "recording" ? "paused" : "recording")}>
        {phase === "recording" ? copy.pause : copy.resume}
      </button>
      <button className="account-button" onClick={() => { if (capture.current) void finish(capture.current, false); }}>{copy.stop}</button>
    </div> : null}
    {phase === "idle" && !review && <>
      <label className="flex items-center gap-2"><input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} />{copy.consent}</label>
      <button className="account-button" disabled={!db || !consent || !title.trim()} onClick={() => void start()}>{copy.start}</button>
    </>}
    {review && <div className="grid gap-3">
      <h3 className="font-semibold">{copy.review}</h3>
      {url ? <><audio ref={player} className="max-w-full" controls src={url} aria-label={copy.review} />
        <a className="text-brand underline" href={url} download={review.title + ".wav"}>{copy.export}</a></> : <p>{copy.noAudio}</p>}
      {!lockedReview && <label className="account-label">{copy.retain}
        <select className="account-input" value={String(review.retain_transcript)} onChange={event => setReview({
          ...review, retain_transcript: event.target.value === "null" ? null : event.target.value === "true",
        })}><option value="null">{copy.choose}</option><option value="true">{copy.yes}</option><option value="false">{copy.no}</option></select>
      </label>}
      <div className="flex flex-wrap gap-3">
        {(!lockedReview || !review.registered) && <button className="account-button" disabled={phase !== "idle" || !url || !title.trim()} onClick={() => void save()}>{copy.save}</button>}
        {!lockedReview && <button className="account-secondary" disabled={phase !== "idle"} onClick={() => void discard()}>{copy.discard}</button>}
        <button className="account-secondary" disabled={phase !== "idle"} onClick={() => { setReview(undefined); setUrl(undefined); setTitle(lectureTitle); setDuration(0); setNotice(undefined); }}>{copy.close}</button>
      </div>
    </div>}
    <h3 className="font-semibold">{copy.history}</h3>
    {rows.length === 0 ? <p className="text-sm text-muted">{copy.empty}</p> : <ul className="grid gap-2">
      {rows.map(row => <li key={row.id} className="flex flex-wrap items-center justify-between gap-2">
        <bdi>{row.title}</bdi>
        <button className="account-secondary" disabled={phase !== "idle"} onClick={() => void reviewRow(row)}>{row.status === "capturing" ? copy.recover : copy.open}</button>
      </li>)}
    </ul>}
    </>}
  </section>;
}
