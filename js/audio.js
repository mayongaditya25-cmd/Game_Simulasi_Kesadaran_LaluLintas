/* audio.js — efek suara (WebAudio): nada benar/salah, klakson, benturan, bip pelican */

var SND = true,
  AC;
function tone(f, d, ty, t0) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    var o = AC.createOscillator(),
      g = AC.createGain(),
      s = AC.currentTime + (t0 || 0);
    o.type = ty;
    o.frequency.value = f;
    o.connect(g);
    g.connect(AC.destination);
    g.gain.setValueAtTime(0.07, s);
    g.gain.exponentialRampToValueAtTime(0.001, s + d);
    o.start(s);
    o.stop(s + d);
  } catch (e) {}
}
function sfx(ok) {
  if (!SND) return;
  if (ok) {
    tone(660, 0.15, "sine");
    tone(880, 0.25, "sine", 0.15);
  } else {
    tone(300, 0.3, "square");
    tone(220, 0.4, "square", 0.15);
  }
}
function togSnd() {
  SND = !SND;
  document.getElementById("snd").textContent = SND ? "🔊" : "🔇";
}
var BP = null;
function beepOn(on) {
  clearInterval(BP);
  BP = null;
  if (on)
    BP = setInterval(function () {
      if (SND && SIGC == RED && S[st.i] && S[st.i].ty == "pel")
        tone(1000, 0.1, "square");
    }, 450);
}
function honk() {
  if (!SND) return;
  tone(392, 0.4, "sawtooth");
  tone(494, 0.4, "sawtooth");
}
function boom() {
  if (!SND) return;
  tone(110, 0.5, "sawtooth");
  tone(65, 0.7, "square", 0.05);
}
