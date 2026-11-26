"use strict";

class PhoneAnswerRecorder {
  constructor(context, stream) {
    this.context = context;
    this.stream = stream;
    this.state = "inactive";
    this.mimeType = "application/x-quiz-pcm";
  }

  start() {
    this.source = this.context.createMediaStreamSource(this.stream);
    this.node = new AudioWorkletNode(this.context, "quiz-answer-recorder");
    this.node.port.onmessage = ({ data }) => {
      this.node.disconnect();
      this.node.port.close();
      this.ondataavailable({ data: new Blob([data], { type: this.mimeType }) });
      this.onstop();
    };
    this.node.onprocessorerror = () => {
      this.source.disconnect();
      this.node.disconnect();
      this.state = "inactive";
      this.onstop();
    };
    this.source.connect(this.node).connect(this.context.destination);
    this.state = "recording";
  }

  stop() {
    this.state = "inactive";
    this.source.disconnect();
    this.node.port.postMessage("finish");
  }
}

let voiceWorker;
let requestId = 0;
const pending = new Map();

function voiceRequest(type, data = {}, transfer = [], signal) {
  if (signal?.aborted) return Promise.reject(signal.reason);
  if (!voiceWorker) {
    voiceWorker = new Worker(new URL("./speech/worker.js", document.baseURI), { type: "module" });
    voiceWorker.onmessage = ({ data: reply }) => {
      pending.get(reply.id)?.(reply.error ? new Error(reply.error) : null, reply.answer);
    };
    voiceWorker.onerror = () => {
      for (const finish of pending.values()) finish(new Error("Speech recognition stopped."));
      voiceWorker.terminate();
      voiceWorker = null;
    };
  }

  return new Promise((resolve, reject) => {
    const id = ++requestId;
    function onAbort() { finish(signal.reason); }
    function finish(error, answer) {
      pending.delete(id);
      signal?.removeEventListener("abort", onAbort);
      if (error) reject(error);
      else resolve(answer);
    }
    pending.set(id, finish);
    signal?.addEventListener("abort", onAbort, { once: true });
    try {
      voiceWorker.postMessage({ id, type, ...data }, transfer);
    } catch (error) {
      finish(error);
    }
  });
}

async function preparePhoneMic(context) {
  await context.audioWorklet.addModule(new URL("./capture-worklet.js", document.baseURI));
  await voiceRequest("load", {}, [], AbortSignal.timeout(90000));
}

async function transcribeOnPhone(clip, sampleRate, signal) {
  const samples = await clip.arrayBuffer();
  return voiceRequest("transcribe", { samples, sampleRate }, [samples], signal);
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
    if (!navigator.connection?.saveData) {
      setTimeout(() => {
        navigator.serviceWorker.ready.then((registration) => registration.active?.postMessage("warm-audio")).catch(() => {});
      }, 2500);
    }
  });
}
