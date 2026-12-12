/* traffic.js — mesin lalu lintas: lampu, mobil NPC, aturan berhenti di garis stop */

var NP = [],
  LT = 0,
  SIGC = "",
  SG = { hold: 1, t: 0 },
  BLK = null;
function setSig(c) {
  SIGC = c;
  SG.t = 0;
  var a = document.getElementById("sig"),
    b = document.getElementById("sig2"),
    L = { lR: RED, lY: YEL, lG: GRN },
    k;
  if (a) a.setAttribute("fill", c);
  if (b) b.setAttribute("fill", c == RED ? GRN : RED);
  for (k in L) {
    var e = document.getElementById(k);
    if (e) e.setAttribute("opacity", L[k] == c ? 1 : 0.22);
  }
  [].forEach.call(document.querySelectorAll(".pp"), function (e) {
    e.setAttribute("fill", c == RED ? GRN : RED);
  });
}
function carG(id, c) {
  return (
    '<g id="' +
    id +
    '"><rect x="-9" y="-16" width="18" height="32" rx="5" fill="' +
    c +
    '"/><rect x="-6" y="-9" width="12" height="7" rx="2" fill="#cfe3f0"/><rect class="tl" x="-8" y="13" width="5" height="3" fill="#7a1f1f"/><rect class="tl" x="3" y="13" width="5" height="3" fill="#7a1f1f"/></g>'
  );
}
function npcInit(s) {
  var t = s.ty,
    el = document.getElementById("npc"),
    two = /uturn|solid|nouturn|noright/.test(t),
    cc = ["#9b59b6", "#16a085", "#e67e22"],
    h = "",
    i,
    n = t == "park" ? 2 : 3;
  NP = [];
  BLK = null;
  if (!el || /walk|amb/.test(t)) return;
  for (i = 0; i < n; i++) {
    NP.push({
      dir: two ? 1 : -1,
      x: t == "park" ? 245 : 190,
      y: two
        ? 10 + i * 95
        : t == "red"
          ? 121 + i * 36
          : t == "pel"
            ? 153 + i * 36
            : t == "box"
              ? 181 + i * 36
              : t == "yel"
                ? 255 + i * 60
                : 250 - i * 95,
      v: /red|box|pel/.test(t) ? 0 : 30,
    });
    h += carG("n" + i, cc[i]);
  }
  if (/red|yel|box/.test(t))
    for (i = 0; i < 2; i++) {
      NP.push({ cross: 1, x: 330 + i * 160, y: t == "box" ? 87 : 35 });
      h += carG("n" + (n + i), ["#2980b9", "#c0392b"][i]);
    }
  el.innerHTML = h;
  NP.forEach(function (q, k) {
    q.e = document.getElementById("n" + k);
    q.l = q.e.querySelectorAll(".tl");
  });
}
function inter(t) {
  var B = t == "box" ? [62, 112] : [10, 60];
  return NP.some(function (n) {
    return !n.cross && n.dir < 0 && n.y - 16 < B[1] && n.y + 16 > B[0];
  });
}
function xocc() {
  return NP.some(function (n) {
    return n.cross && n.x > 60 && n.x < 240;
  });
}
function stopAt(t, n) {
  var f = n.y + 16 * n.dir;
  if (/red|yel|box/.test(t) && n.dir < 0) {
    if (t == "box") return 165;
    if (SIGC == RED || xocc()) return 105;
    if (SIGC == YEL && f - 105 > 24) return 105;
    return null;
  }
  if (t == "noright" && n.dir > 0 && SIGC != GRN) return 84;
  if (t == "pel" && SIGC == RED && n.dir < 0) return 137;
  return null;
}
function tick(ts) {
  requestAnimationFrame(tick);
  if (RM || !NP.length) return;
  var dt = Math.min(0.05, (ts - LT) / 1000 || 0.016),
    t = S[st.i] ? S[st.i].ty : "",
    V = t == "speed" ? 24 : 55;
  LT = ts;
  if (!SG.hold && SIGC) {
    SG.t += dt;
    if (SG.t > (SIGC == GRN ? 9 : SIGC == YEL ? 2.2 : 6))
      setSig(SIGC == GRN ? YEL : SIGC == YEL ? RED : GRN);
  }
  NP.forEach(function (n) {
    var f,
      gap = 999,
      sa,
      vt,
      d,
      br;
    if (n.cross) {
      if (n.hold || (n.x > 300 && !(SIGC == RED && !inter(t)))) return;
      if (BLK && n.x > BLK.x && n.x - BLK.x < 46) return;
      n.x -= V * 0.9 * dt;
      if (n.x < -30) n.x = 330 + Math.random() * 60;
      n.e.setAttribute(
        "transform",
        "translate(" + n.x.toFixed(1) + "," + n.y + ") rotate(-90)",
      );
      return;
    }
    f = n.y + 16 * n.dir;
    NP.forEach(function (o) {
      var q = (o.y - n.y) * n.dir;
      if (o !== n && !o.cross && q > 0) gap = Math.min(gap, q - 36);
    });
    sa = stopAt(t, n);
    if (sa !== null) {
      d = n.dir < 0 ? f - sa : sa - f;
      if (d > -1) gap = Math.min(gap, Math.max(0, d - 2));
    }
    if (n.hold) gap = 0;
    vt = Math.max(0, Math.min(V, gap * 1.6));
    n.v += (vt - n.v) * Math.min(1, dt * (vt < n.v ? 8 : 3));
    n.y += n.dir * n.v * dt;
    if (n.dir < 0 && n.y < -30) n.y = 300 + Math.random() * 30;
    if (n.dir > 0 && n.y > 290) n.y = -30 - Math.random() * 30;
    n.e.setAttribute(
      "transform",
      "translate(" +
        n.x +
        "," +
        n.y.toFixed(1) +
        ")" +
        (n.dir > 0 ? " rotate(180)" : ""),
    );
    br = vt < n.v - 3 || n.v < 4 ? "#ff3b30" : "#7a1f1f";
    n.l[0].setAttribute("fill", br);
    n.l[1].setAttribute("fill", br);
  });
}
