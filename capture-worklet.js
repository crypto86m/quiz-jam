class AnswerRecorder extends AudioWorkletProcessor {
  constructor() {
    super();
    this.samples = new Float32Array(Math.ceil(sampleRate * 9));
    this.length = 0;
    this.recording = true;
    this.port.onmessage = () => {
      this.recording = false;
      const audio = this.samples.slice(0, this.length);
      this.port.postMessage(audio.buffer, [audio.buffer]);
    };
  }

  process(inputs) {
    const input = inputs[0]?.[0];
    if (this.recording && input) {
      const count = Math.min(input.length, this.samples.length - this.length);
      this.samples.set(input.subarray(0, count), this.length);
      this.length += count;
    }
    return this.recording;
  }
}

registerProcessor("quiz-answer-recorder", AnswerRecorder);
