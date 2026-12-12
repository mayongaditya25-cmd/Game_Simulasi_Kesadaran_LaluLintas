/* render.js — menggambar jalan, marka, rambu, lampu, dan kendaraan (SVG) */

function draw(s) {
  var t = s.ty,
    two = /uturn|solid|nouturn|noright/.test(t),
    o =
      '<svg viewBox="0 0 300 260" role="img" aria-label="' +
      s.t +
      '"><rect width="300" height="260" fill="var(--grass)"/>',
    i,
    B;
  function R(x, y, w, h, f, e) {
    o +=
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="' +
      h +
      '" fill="' +
      f +
      '"' +
      (e || "") +
      "/>";
  }
  function car(x, y, c) {
    R(x - 9, y - 16, 18, 32, c, ' rx="5"');
  }
  function zebra(y) {
    for (var k = 0; k < 8; k++)
      R(76 + k * 18, y, 10, 22, "#fff", ' opacity=".9"');
  }
  function line(y) {
    R(73, y, 154, 5, "#fff");
  }
  function sig(c, x, y, id) {
    R(x - 5, y - 22, 10, 44, "#222", ' rx="3"');
    o +=
      '<circle id="' +
      id +
      '" cx="' +
      x +
      '" cy="' +
      y +
      '" r="9" fill="' +
      c +
      '"/>';
  }
  if (t == "park") {
    R(170, 0, 100, 260, "var(--road)");
    R(170, 0, 3, 260, "#fff", ' opacity=".85"');
    R(267, 0, 3, 260, "#fff", ' opacity=".85"');
    for (i = 0; i < 9; i++) R(218, i * 30 + 6, 3, 16, "#fff", ' opacity=".6"');
    R(112, 190, 60, 28, "var(--road)");
    R(6, 16, 108, 204, "#6e7176", ' rx="4"');
    R(12, 22, 92, 1.5, "#fff");
    for (i = 0; i <= 6; i++) R(12 + i * 15, 22, 1.5, 42, "#fff");
    [0, 1, 3, 4, 5].forEach(function (k, j) {
      R(
        15 + k * 15,
        36,
        9,
        22,
        ["#c0392b", "#2980b9", "#8e44ad", "#16a085", "#e67e22"][j],
        ' rx="4"',
      );
    });
    o +=
      '<rect x="43" y="23" width="14" height="40" fill="none" stroke="#2e9e57" stroke-width="1.5" stroke-dasharray="3 2"/><text x="60" y="186" font-size="10" fill="#fff" text-anchor="middle">LAHAN PARKIR</text><text x="140" y="208" font-size="8" fill="#fff" text-anchor="middle">akses</text>';
    R(147, 118, 3, 30, "#666");
    o +=
      '<circle cx="148" cy="112" r="10" fill="#1565c0" stroke="#e53935" stroke-width="3"/><path d="M141 119L155 105" stroke="#e53935" stroke-width="3"/>';
    R(131, 160, 16, 16, "#1565c0", ' rx="2"');
    o +=
      '<text x="135" y="173" font-size="12" font-weight="700" fill="#fff">P</text>';
  } else {
    R(70, 0, 160, 260, "var(--road)");
    R(70, 0, 3, 260, "#fff", ' opacity=".85"');
    R(227, 0, 3, 260, "#fff", ' opacity=".85"');
    if (t == "solid" || t == "noright") R(148, 0, 4, 260, "#fff");
    else if (t == "uturn" || t == "nouturn") {
      R(146, 0, 3, 260, "#f2c200");
      R(151, 0, 3, 260, "#f2c200");
      if (t == "uturn") {
        R(146, 26, 8, 24, "var(--road)");
        o +=
          '<text x="236" y="42" font-size="11" fill="#fff">putar balik</text>';
      }
    } else
      for (i = 0; i < 9; i++)
        R(148, i * 30 + 6, 4, 16, "#fff", ' opacity=".6"');
    if (t == "solid") R(100, 95, 22, 48, "#8d8f93", ' rx="4"');
    if (/red|yel|box/.test(t)) {
      B = t == "box" ? [62, 112] : [10, 60];
      R(0, B[0], 300, 50, "var(--road)");
      for (i = 0; i < 10; i++)
        R(i * 30 + 6, B[0] + 24, 16, 2, "#fff", ' opacity=".5"');
      if (t == "box") {
        R(70, 62, 160, 50, "#f2c200", ' opacity=".55"');
        o +=
          '<path d="M70 62L230 112M230 62L70 112" stroke="#f2c200" stroke-width="3"/>';
        zebra(130);
        line(160);
        car(112, 30, "#2f6f9f");
        car(188, 30, "#7a5c9e");
        sig(s.sig, 250, 150, "sig");
        sig(RED, 48, 87, "sig2");
      } else {
        zebra(70);
        line(100);
        sig(s.sig, 250, 96, "sig");
        sig(s.sig == RED ? GRN : RED, 48, 35, "sig2");
      }
    }
    if (t == "pel") {
      zebra(100);
      line(132);
      R(244, 100, 12, 48, "#222", ' rx="3"');
      o +=
        '<circle id="lR" cx="250" cy="110" r="5" fill="#e53935"/><circle id="lY" cx="250" cy="124" r="5" fill="#f2c200" opacity=".22"/><circle id="lG" cx="250" cy="138" r="5" fill="#2e9e57" opacity=".22"/>';
      [
        [58, 111],
        [240, 84],
      ].forEach(function (q) {
        R(q[0] - 7, q[1] - 11, 14, 22, "#222", ' rx="3"');
        o +=
          '<circle class="pp" cx="' +
          q[0] +
          '" cy="' +
          (q[1] - 5) +
          '" r="3" fill="#2e9e57"/><rect class="pp" x="' +
          (q[0] - 2) +
          '" y="' +
          (q[1] - 1) +
          '" width="4" height="8" rx="1" fill="#2e9e57"/>';
      });
      o +=
        '<g id="peds" style="transition:transform 2.5s linear"><circle cx="112" cy="111" r="6" fill="#ffb74d"/><circle cx="135" cy="111" r="6" fill="#4fc3f7"/><circle cx="170" cy="111" r="6" fill="#f06292"/></g>';
    }
    if (t == "speed") {
      R(6, 60, 52, 84, "#c9b79c", ' rx="4"');
      R(26, 118, 12, 26, "#8d6e63");
      o += '<text x="11" y="82" font-size="10" fill="#333">SEKOLAH</text>';
      zebra(100);
      line(132);
      for (i = 0; i < 4; i++)
        R(73, 160 + i * 8, 154, 3, "#fff", ' opacity=".8"');
      o +=
        '<polyline points="226,128 216,134 226,140 216,146 226,152 216,158" stroke="#f2c200" stroke-width="2.5" fill="none"/><polyline points="74,128 84,134 74,140 84,146 74,152 84,158" stroke="#f2c200" stroke-width="2.5" fill="none"/><text transform="translate(150,212) scale(1,1.7)" font-size="15" font-weight="700" text-anchor="middle" fill="#fff" opacity=".85">PELAN</text>';
      R(256, 176, 3, 34, "#666");
      o +=
        '<polygon points="258,150 276,168 258,186 240,168" fill="#f2c200" stroke="#111" stroke-width="2"/><text x="258" y="171" font-size="8" font-weight="700" text-anchor="middle" fill="#111">SLOW</text><g id="kid" style="transform:translate(64px,110px);transition:transform 1.2s ease"><circle r="6" fill="#ffb74d"/></g><circle cx="258" cy="100" r="12" fill="#fff" stroke="#e53935" stroke-width="4"/><text x="258" y="105" font-size="12" font-weight="700" text-anchor="middle" fill="#111">30</text>';
    }
    if (t == "helm")
      o +=
        '<text x="82" y="24" font-size="11" fill="#fff">500 m ke gerbang USU</text>';
    if (t == "phone") {
      car(150, 56, "#2f6f9f");
      R(141, 70, 6, 3, "#ff3b30");
      R(153, 70, 6, 3, "#ff3b30");
      R(8, 10, 58, 26, "#25a244", ' rx="6"');
      o += '<text x="14" y="27" font-size="9" fill="#fff">Grup kelas</text>';
    }
    if (t == "nouturn")
      o +=
        '<g transform="translate(252,95)"><circle r="14" fill="#fff" stroke="#e53935" stroke-width="4"/><path d="M-6 7V-3A6 6 0 0 1 6 -3V4M2 1L6 6L10 1" stroke="#111" stroke-width="2.5" fill="none"/><path d="M-10 10L10 -10" stroke="#e53935" stroke-width="3"/></g>';
    if (t == "noright") {
      R(230, 92, 70, 40, "var(--road)");
      sig(s.sig, 262, 52, "sig");
      o +=
        '<g transform="translate(40,80)"><circle r="14" fill="#fff" stroke="#e53935" stroke-width="4"/><path d="M-7 0H5M0 -5L6 0L0 5" stroke="#111" stroke-width="2.5" fill="none"/><path d="M-9 9L9 -9" stroke="#e53935" stroke-width="3"/></g>';
    }
    if (t == "walk") {
      R(232, 0, 40, 260, "#b9b9b9");
      R(232, 0, 2, 260, "#888");
      o +=
        '<text x="236" y="210" font-size="9" fill="#333">trotoar</text><circle cx="250" cy="60" r="6" fill="#f06292"/>';
      car(112, 60, "#2f6f9f");
      car(112, 102, "#7a5c9e");
      car(188, 70, "#c0392b");
      car(188, 112, "#2e9e57");
      o +=
        '<g id="kid" style="transform:translate(250px,110px);transition:transform 1.2s ease"><circle r="6" fill="#4fc3f7"/></g>';
    }
    if (t == "amb") {
      car(112, 70, "#2f6f9f");
      car(188, 70, "#7a5c9e");
      car(112, 112, "#c0392b");
      car(188, 112, "#2e9e57");
      o +=
        '<g id="amb" style="transform:translate(150px,330px);transition:transform 2.4s ease-in-out"><rect x="-11" y="-22" width="22" height="44" rx="5" fill="#fff" stroke="#999"/><rect x="-2" y="-8" width="4" height="12" fill="#e53935"/><rect x="-6" y="-4" width="12" height="4" fill="#e53935"/><circle class="bl" cx="-6" cy="-18" r="3" fill="#e53935"/><circle class="bl" cx="6" cy="-18" r="3" fill="#1e88e5"/></g>';
    }
  }
  return (
    o +
    '<g id="npc"></g><g id="m" style="transform:translate(' +
    s.x +
    'px,235px);transition:transform 1.2s ease"><rect x="-6" y="-14" width="12" height="28" rx="6" fill="#f2c200" stroke="#17191c" stroke-width="2"/><circle id="hd" cy="-5" r="5" fill="' +
    (t == "helm" ? "#e0a97a" : "#fff") +
    '" stroke="#17191c" stroke-width="2"/><g id="hm" style="opacity:0;transform:translateY(-16px);transition:transform .6s ease-out,opacity .4s"><circle cy="-6" r="7" fill="#1e88e5" stroke="#17191c" stroke-width="2"/><rect x="-5" y="-8" width="10" height="3" rx="1" fill="#cfe3f0"/></g></g></svg>'
  );
}
