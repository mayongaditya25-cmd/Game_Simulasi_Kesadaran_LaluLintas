/* game.js — status permainan, papan skor, alur skenario, hasil akhir */

var st,
  app = document.getElementById("app");
function hud() {
  return (
    '<div class="hudw"><div class="route" aria-label="Rute perjalanan">' +
    S.map(function (s, i) {
      var r = st.h[i];
      return (
        '<i class="d ' +
        (r === 1 ? "ok" : r === 0 ? "bad" : i == st.i ? "now" : "") +
        '"></i>'
      );
    }).join("") +
    '</div><div class="hud"><span>Jam <b>' +
    clk(st.t) +
    "</b></span><span>Skor <b>" +
    st.sc +
    '</b></span><span>Risiko</span><div class="meter" aria-label="Risiko"><i style="width:' +
    Math.min(100, st.r) +
    '%"></i></div><button class="snd" id="snd" onclick="togSnd()" aria-label="Suara">' +
    (SND ? "🔊" : "🔇") +
    "</button></div></div>"
  );
}
function start() {
  st = { i: 0, sc: 0, r: 0, sv: 0, t: 0, h: [], law: [] };
  app.innerHTML =
    '<div class="card"><h2>Bisakah kamu sampai ke kampus dengan selamat?</h2><p>Kamu akan menghadapi 14 situasi di jalan. Pilih apa yang akan kamu lakukan. Setiap pilihan punya akibat bagi dirimu dan bagi orang lain, dan kamu akan melihat dasar hukumnya.</p><button class="go" id="go">Mulai berkendara</button></div>';
  document.getElementById("go").onclick = play;
}
function play() {
  var s = S[st.i];
  app.innerHTML =
    hud() +
    '<div class="card">' +
    draw(s) +
    '<h2 style="margin-top:12px">' +
    s.t +
    "</h2><p>" +
    s.q +
    '</p><div id="ch">' +
    s.c
      .map(function (c, k) {
        return '<button class="btn" data-k="' + k + '">' + c.l + "</button>";
      })
      .join("") +
    '</div></div><div id="fb"></div>';
  [].forEach.call(document.querySelectorAll(".btn"), function (b) {
    b.onclick = function () {
      pick(+b.dataset.k);
    };
  });
  TM.forEach(clearTimeout);
  TM = [];
  SIGC = s.sig || "";
  SG = { hold: 1, t: 0 };
  npcInit(s);
  beepOn(s.ty == "pel");
  var ab = document.getElementById("amb");
  if (ab)
    setTimeout(function () {
      ab.style.transform = "translate(150px,268px)";
    }, 60);
}
function pick(k) {
  var s = S[st.i],
    c = s.c[k],
    m = document.getElementById("m"),
    svg = document.querySelector("svg");
  [].forEach.call(document.querySelectorAll(".btn"), function (b) {
    b.disabled = true;
    b.style.opacity = b.dataset.k == k ? 1 : 0.45;
  });
  if (c.path) walk(m, c.path, 0);
  else
    m.style.transform =
      "translate(" +
      c.x +
      "px," +
      c.y +
      "px)" +
      (c.rt ? " rotate(" + c.rt + "deg)" : "");
  sfx(!!c.ok);
  if (svg) svg.style.borderColor = c.ok ? "var(--ok)" : "var(--bad)";
  if (c.sg) setSig(c.sg);
  if (c.hd) {
    var hh = document.getElementById("hd");
    if (hh) hh.setAttribute("fill", c.hd);
  }
  if (c.hm) {
    var he = document.getElementById("hm");
    if (he) {
      he.style.opacity = 1;
      he.style.transform = "translateY(0)";
    }
  }
  if (c.tl) police(m, svg);
  if (c.k) {
    var kd = document.getElementById("kid");
    if (kd) kd.style.transform = "translate(" + c.k[0] + "px," + c.k[1] + "px)";
  }
  if (c.am !== undefined) {
    var ab = document.getElementById("amb");
    if (ab) ab.style.transform = "translate(150px," + c.am + "px)";
  }
  SG.hold = 0;
  if (c.ok && { red: 3.5, yel: 1, box: 5, noright: 5 }[s.ty] !== undefined)
    SG.t = { red: 3.5, yel: 1, box: 5, noright: 5 }[s.ty];
  fx(c, s);
  if (c.ok && s.ty == "pel") {
    after(function () {
      var q = document.getElementById("peds");
      if (q) q.style.transform = "translate(150px,0)";
    }, 400);
    after(function () {
      setSig(GRN);
    }, 2900);
  }
  st.h[st.i] = c.ok ? 1 : 0;
  st.t += 60 + (c.ok ? mx(s) : 0);
  if (c.ok) st.sc += 10;
  else {
    st.r += c.r;
    st.sv += c.sv;
    if (c.law && st.law.indexOf(c.law) < 0) st.law.push(c.law);
  }
  setTimeout(
    function () {
      var f = document.getElementById("fb"),
        h;
      f.innerHTML =
        '<div class="card"><span class="tag ' +
        (c.ok ? "t-ok" : "t-bad") +
        '">' +
        (c.ok ? "Tepat" : "Melanggar") +
        "</span><dl><dt>Yang terjadi</dt><dd>" +
        c.w +
        "</dd><dt>Dampak</dt><dd>" +
        c.d +
        "</dd>" +
        (c.law ? "<dt>Dasar hukum</dt><dd>" + c.law + "</dd>" : "") +
        '</dl><button class="go" id="nx">' +
        (st.i < S.length - 1 ? "Lanjut berkendara" : "Lihat hasil") +
        "</button></div>";
      f.scrollIntoView({ behavior: "smooth", block: "nearest" });
      h = document.querySelector(".hudw");
      h.outerHTML = hud();
      document.getElementById("nx").onclick = function () {
        st.i++;
        st.i < S.length ? play() : end();
      };
    },
    c.path ? 3900 : c.tl ? 3800 : 1100,
  );
}
function end() {
  NP = [];
  beepOn(false);
  var max = 0,
    n = S.length * 10;
  S.forEach(function (s) {
    max += Math.max.apply(
      null,
      s.c.map(function (c) {
        return c.sv || 0;
      }),
    );
  });
  var p = st.sc / n,
    rk =
      p == 1
        ? "Teladan Jalanan"
        : p >= 0.6
          ? "Cukup Tertib"
          : p >= 0.3
            ? "Perlu Belajar Lagi"
            : "Berbahaya di Jalan";
  var msg =
    st.sc == n
      ? "Kamu memilih patuh di semua situasi. Kamu menjaga dirimu dan orang lain, dan waktu yang kamu korbankan sangat kecil."
      : "Kamu melanggar di " +
        (n - st.sc) / 10 +
        " dari " +
        S.length +
        " situasi. Lihat kembali dampak dan dasar hukumnya di bawah.";
  app.innerHTML =
    '<div class="card"><small>Hasil perjalananmu</small><div class="rank">' +
    rk +
    "</div><p>Skor <b>" +
    st.sc +
    "</b> dari " +
    n +
    ". Risiko yang kamu timbulkan: <b>" +
    Math.min(100, st.r) +
    "</b> dari 100.</p><p>" +
    msg +
    "</p></div>" +
    '<div class="card"><h2>Pukul berapa kamu tiba?</h2><p>Kamu tiba pukul <b>' +
    clk(st.t) +
    "</b>, dan kuliah dimulai pukul 08.00. Kalau patuh di semua situasi, kamu tetap tiba sekitar <b>" +
    clk(S.length * 60 + max) +
    "</b>. Kalau melanggar di semua situasi, kamu hanya tiba sekitar " +
    Math.round(max / 60) +
    " menit lebih awal.</p></div>" +
    '<div class="card"><h2>Seberapa banyak waktu yang bisa dihemat?</h2><p>Dari pelanggaranmu kamu menghemat sekitar <b>' +
    st.sv +
    " detik</b>. Kalau kamu melanggar di semua situasi, total penghematan maksimalnya hanya sekitar <b>" +
    max +
    " detik (±" +
    (max / 60).toFixed(1).replace(".", ",") +
    " menit)</b>, dengan risiko tabrakan, tilang, dan korban jiwa. Selisih waktunya kecil, sedangkan akibatnya bisa seumur hidup.</p></div>" +
    (st.law.length
      ? '<div class="card"><h2>Aturan yang kamu langgar</h2><ul>' +
        st.law
          .map(function (l) {
            return "<li>" + l + "</li>";
          })
          .join("") +
        "</ul></div>"
      : "") +
    '<button class="go" id="again">Main lagi</button>';
  document.getElementById("again").onclick = start;
}
