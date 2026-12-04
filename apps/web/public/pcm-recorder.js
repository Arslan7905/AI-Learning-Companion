/* global AudioWorkletProcessor, sampleRate, registerProcessor */

class PcmRecorder extends AudioWorkletProcessor {
  constructor() {
    super();
    this.mode = "paused";
    this.samples = new Int16Array(Math.floor(sampleRate));
    this.length = 0;
    this.port.onmessage = ({ data }) => {
      this.mode = data;
      if (data !== "recording") this.flush();
      this.port.postMessage({ mode: data });
    };
  }

  flush() {
    if (!this.length) return;
    const buffer = new ArrayBuffer(this.length * 2);
    const view = new DataView(buffer);
    for (let index = 0; index < this.length; index++) {
      view.setInt16(index * 2, this.samples[index], true);
    }
    this.port.postMessage({ buffer }, [buffer]);
    this.length = 0;
  }

  process(inputs) {
    if (this.mode === "stopped") return false;
    const input = inputs[0]?.[0];
    if (this.mode !== "recording" || !input) return true;
    for (const sample of input) {
      this.samples[this.length++] = Math.max(-32768, Math.min(32767, Math.round(sample * 32768)));
      if (this.length === this.samples.length) this.flush();
    }
    return true;
  }
}

registerProcessor("pcm-recorder", PcmRecorder);
