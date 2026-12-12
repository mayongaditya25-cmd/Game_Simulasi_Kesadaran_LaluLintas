/* utils.js — fungsi bantu: timer, hitungan waktu, jam perjalanan */

var TM = [];
function after(f, ms) {
  TM.push(setTimeout(f, ms));
}
function mx(s) {
  return Math.max.apply(
    null,
    s.c.map(function (c) {
      return c.sv || 0;
    }),
  );
}
function clk(x) {
  var t = 27000 + x,
    h = Math.floor(t / 3600),
    m = Math.floor((t % 3600) / 60);
  return (h < 10 ? "0" : "") + h + "." + (m < 10 ? "0" : "") + m;
}
