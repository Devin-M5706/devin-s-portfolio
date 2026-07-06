// Module-level audio singleton — survives tab switches and component unmounts.
// Fetched as a blob because Chrome's media loader can stall on dev-server URLs.
let audio = null;
const listeners = new Set();

function notify() {
  const playing = !!audio && !audio.paused;
  listeners.forEach((fn) => fn(playing));
}

export const jukebox = {
  isPlaying() {
    return !!audio && !audio.paused;
  },
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  /** Toggles playback. Resolves to the new playing state. Throws if the track is missing. */
  async toggle() {
    if (!audio) {
      const res = await fetch("/audio/clarity.mp3");
      if (!res.ok) throw new Error("track missing");
      audio = new Audio(URL.createObjectURL(await res.blob()));
      audio.loop = true;
      audio.volume = 0.45;
    }
    if (audio.paused) {
      await audio.play();
    } else {
      audio.pause();
    }
    notify();
    return !audio.paused;
  },
};
