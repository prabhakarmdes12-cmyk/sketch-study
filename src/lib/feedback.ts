/** Sound, vibration and the "saved" burst from Chiti UDS v3. One switch in the header turns all of it off. */
const KEY = "gw-feedback";
let ctx: AudioContext | null = null;

export function feedbackOn(): boolean {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

export function setFeedback(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    /* private browsing: the choice lasts until the page closes */
  }
}

function tone(freq: number, seconds: number, volume: number, delay = 0) {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const at = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    osc.connect(gain).connect(ctx.destination);
    osc.start(at);
    osc.stop(at + seconds);
  } catch {
    /* audio not available */
  }
}

const vibrate = (pattern: number[]) => {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(pattern);
};

/** 15ms at 800Hz, for primary actions. */
export function tick() {
  if (!feedbackOn()) return;
  tone(800, 0.015, 0.05);
  vibrate([10]);
}

/** Two low pulses. Always paired with a written message. */
export function errorPulse() {
  if (!feedbackOn()) return;
  tone(180, 0.09, 0.09);
  tone(150, 0.09, 0.09, 0.13);
}

/** Three rising notes and a short burst of stars, for work that has been saved. */
export function celebrate() {
  if (feedbackOn()) {
    [659, 784, 1047].forEach((f, i) => tone(f, 0.22, 0.06, i * 0.09));
    vibrate([20, 10, 20]);
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:70;overflow:hidden";
  document.body.append(host);
  const runs = Array.from({ length: 14 }, (_, i) => {
    const s = document.createElement("span");
    s.textContent = ["⭐", "✨", "🎉"][i % 3];
    s.style.cssText = "position:absolute;left:50%;top:55%;font-size:24px";
    host.append(s);
    const a = (i / 14) * Math.PI * 2;
    const d = 110 + (i % 4) * 34;
    return s.animate(
      [
        { transform: "translate(-50%,-50%) scale(.4)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 50}px)) scale(1)`, opacity: 0 },
      ],
      { duration: 900, easing: "cubic-bezier(0.16,1,0.3,1)" },
    ).finished;
  });
  void Promise.allSettled(runs).then(() => host.remove());
}
