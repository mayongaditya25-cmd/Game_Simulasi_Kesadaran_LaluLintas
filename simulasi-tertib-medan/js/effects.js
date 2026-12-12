/* effects.js — efek visual: tabrakan, klakson, polisi menilang, jalur parkir */

function police(m, svg) {
  function add(q) {
    svg.insertAdjacentHTML("beforeend", q);
  }
  after(function () {
    add(
      '<g id="pol" style="transform:translate(150px,320px);transition:transform .9s ease-out"><rect x="-10" y="-17" width="20" height="34" rx="5" fill="#fff" stroke="#0d2a5c" stroke-width="2"/><rect x="-10" y="-3" width="20" height="6" fill="#0d2a5c"/><rect x="-8" y="-12" width="7" height="4" class="bl" fill="#e53935"/><rect x="1" y="-12" width="7" height="4" class="bl" fill="#1e88e5" style="animation-delay:.25s"/></g>',
    );
    setTimeout(function () {
      var q = document.getElementById("pol");
      if (q) q.style.transform = "translate(150px,112px)";
    }, 30);
    if (SND) {
      tone(700, 0.25, "sine");
      tone(900, 0.25, "sine", 0.25);
    }
  }, 600);
  after(function () {
    m.style.transition = "transform .8s ease-in-out";
    m.style.transform = "translate(214px,70px)";
    var q = document.getElementById("pol");
    if (q) q.style.transform = "translate(214px,122px)";
  }, 1700);
  after(function () {
    add(
      '<g transform="translate(194,66)"><g class="pop"><circle cy="-9" r="4" fill="#e0a97a"/><rect x="-5" y="-14" width="10" height="3" fill="#0d2a5c"/><rect x="-5" y="-5" width="10" height="14" rx="3" fill="#0d2a5c"/><rect x="5" y="-3" width="8" height="3" fill="#0d2a5c"/><circle cx="16" cy="-2" r="4" fill="#fff" stroke="#e53935" stroke-width="2"/></g></g>',
    );
  }, 2500);
  after(function () {
    add(
      '<g transform="translate(150,34)"><g class="pop"><rect x="-38" y="-17" width="76" height="34" rx="4" fill="#fff" stroke="#0d2a5c" stroke-width="2"/><text y="-4" font-size="9" font-weight="700" text-anchor="middle" fill="#0d2a5c">SURAT TILANG</text><text y="9" font-size="7.5" text-anchor="middle" fill="#444">Tidak memakai helm</text></g></g>',
    );
    if (SND) {
      tone(520, 0.12, "sine");
      tone(780, 0.2, "sine", 0.12);
    }
  }, 3000);
}
function walk(m, p, i) {
  if (i >= p.length) return;
  m.style.transition = "transform .75s ease-in-out";
  m.style.transform =
    "translate(" + p[i][0] + "px," + p[i][1] + "px) rotate(" + p[i][2] + "deg)";
  after(function () {
    walk(m, p, i + 1);
  }, 780);
}
function fx(c, s) {
  var svg = document.querySelector("svg"),
    m = document.getElementById("m"),
    t = s.ty,
    X = c.x,
    Y = c.y,
    tx = Math.max(50, Math.min(250, X)),
    ty = Math.max(26, Y - 28),
    i,
    a,
    h,
    best = null,
    bd = 1e9;
  if (!svg || c.ok || c.r < 12 || t == "helm") return;
  function add(q) {
    svg.insertAdjacentHTML("beforeend", q);
  }
  function holdAll(ms) {
    NP.forEach(function (n) {
      n.hold = 1;
    });
    if (ms)
      after(function () {
        NP.forEach(function (n) {
          n.hold = 0;
        });
      }, ms);
  }
  function hk(x, y) {
    add(
      '<text x="' +
        Math.max(40, Math.min(260, x)) +
        '" y="' +
        Math.max(24, y) +
        '" class="cm" fill="#f57c00">TIIIN!</text>',
    );
    honk();
  }
  function pcar(id, x, y, r, tr) {
    return (
      '<g id="' +
      id +
      '" style="transform:translate(' +
      x +
      "px," +
      y +
      "px) rotate(" +
      r +
      "deg);transition:transform " +
      tr +
      's ease-out"><rect x="-9" y="-16" width="18" height="32" rx="5" fill="#c0392b"/><rect x="-6" y="-9" width="12" height="7" rx="2" fill="#cfe3f0"/><rect x="-8" y="13" width="5" height="3" fill="#ff3b30"/><rect x="3" y="13" width="5" height="3" fill="#ff3b30"/></g>'
    );
  }
  if (!c.cr) {
    if (c.r >= 25)
      after(function () {
        svg.classList.add("shake");
      }, 750);
    if (t == "box") {
      BLK = { x: X, y: Y };
      after(function () {
        var q = NP.filter(function (n) {
          return n.cross;
        })[0];
        if (q) hk(q.x, q.y - 24);
      }, 3600);
      return;
    }
    NP.forEach(function (n) {
      var d = Math.hypot(n.x - X, n.y - Y);
      if (d < bd) {
        bd = d;
        best = n;
      }
    });
    if (best && bd < 150 && !c.pr) {
      after(function () {
        holdAll(2800);
      }, 650);
      after(function () {
        hk(best.x, best.y - 24);
      }, 1500);
    } else {
      var px = X > 230 ? 190 : c.pr ? 195 : X;
      after(function () {
        holdAll(2800);
        add(pcar("pt", px, 300, 0, 0.6));
        setTimeout(function () {
          var q = document.getElementById("pt");
          if (q)
            q.style.transform =
              "translate(" + px + "px," + (Y + 46) + "px) rotate(0deg)";
        }, 30);
      }, 500);
      after(function () {
        hk(px, Y + 18);
      }, 1300);
    }
    return;
  }
  add(
    '<path d="M' +
      s.x +
      " 235L" +
      X +
      " " +
      Y +
      '" pathLength="1" stroke="#111" stroke-opacity=".45" stroke-width="3" stroke-dasharray="1" fill="none" class="skid"/>',
  );
  var side = /red|yel|box/.test(t),
    px2 = side ? 300 : X,
    py = side ? Y : -30,
    ex = side ? X + 26 : X - (t == "noright" ? 22 : 0),
    ey = side ? Y : Y - 26,
    r0 = side ? -90 : 180,
    r1 = side ? -98 : 192;
  after(function () {
    add(pcar("pt", px2, py, r0, 0.45));
    setTimeout(function () {
      var q = document.getElementById("pt");
      if (q)
        q.style.transform =
          "translate(" + ex + "px," + ey + "px) rotate(" + r1 + "deg)";
    }, 30);
  }, 480);
  after(function () {
    NP.forEach(function (n) {
      n.hold = 1;
    });
    BLK = null;
    boom();
    h =
      '<rect width="300" height="260" fill="#e53935" class="flash"/><circle cx="' +
      X +
      '" cy="' +
      Y +
      '" r="6" fill="#fff" class="ring"/><g style="transform:translate(' +
      X +
      "px," +
      Y +
      'px)"><polygon class="pop" points="0,-22 6,-8 21,-10 10,0 18,14 3,9 -6,22 -9,8 -22,6 -12,-3 -18,-17 -4,-10" fill="#f2c200" stroke="#e53935" stroke-width="2"/></g>';
    for (i = 0; i < 10; i++) {
      a = i * 0.628;
      h +=
        '<circle cx="' +
        X +
        '" cy="' +
        Y +
        '" r="2.5" fill="' +
        (i % 2 ? "#f2c200" : "#ff7043") +
        '" class="sp" style="--dx:' +
        (Math.cos(a) * 48).toFixed(0) +
        "px;--dy:" +
        (Math.sin(a) * 48).toFixed(0) +
        'px"/>';
    }
    for (i = 0; i < 3; i++)
      h +=
        '<circle cx="' +
        (X + i * 8 - 8) +
        '" cy="' +
        Y +
        '" r="7" fill="#999" class="sm" style="animation-delay:' +
        (0.2 + i * 0.25) +
        's"/>';
    h +=
      '<text x="' +
      tx +
      '" y="' +
      ty +
      '" class="cm" fill="#e53935">BRAK!</text>';
    add(h);
    m.style.transition = "transform .6s cubic-bezier(.2,.7,.3,1)";
    m.style.transform =
      "translate(" +
      (X + (X > 150 ? -14 : 14)) +
      "px," +
      (Y + 16) +
      "px) rotate(300deg)";
    svg.classList.add("shake");
  }, 1000);
}
