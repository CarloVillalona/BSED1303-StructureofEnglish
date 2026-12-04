// Seasonal artistry for BSED 1301: Christmas (Dec), New Year (Jan 1–19), Lunar New Year (Jan 20 – Feb 6, 2027).
// Turns itself off after the Lunar New Year. Preview any phase with ?season=christmas | newyear | lunar | off
(function () {
  'use strict';

  // Date in Manila (UTC+8), as YYYYMMDD
  function manilaYMD() {
    var d = new Date(Date.now() + 8 * 3600 * 1000);
    return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
  }
  function phase() {
    var q = (location.search.match(/[?&]season=(\w+)/) || [])[1];
    if (q) return q === 'off' ? null : q;
    var t = manilaYMD();
    if (t >= 20261201 && t <= 20261231) return 'christmas';
    if (t >= 20270101 && t <= 20270119) return 'newyear';
    if (t >= 20270120 && t <= 20270206) return 'lunar';
    return null;
  }
  var P = phase();
  if (!P || ['christmas', 'newyear', 'lunar'].indexOf(P) < 0) return;
  document.documentElement.classList.add('season', 'season-' + P);

  // ---------- 1. Greeting ribbon: the season in many languages (with IPA for two) ----------
  var GREET = {
    christmas: {
      label: 'Season’s greetings in our languages',
      items: [
        ['Maligayang Pasko', 'Filipino', '/maliˈɡajaŋ ˈpasko/'],
        ['Merry Christmas', 'English', '/ˈmɛri ˈkrɪsməs/'],
        ['Malipayong Pasko', 'Cebuano'],
        ['Naragsak a Paskua', 'Ilocano'],
        ['Malipayon nga Paskwa', 'Hiligaynon'],
        ['Masayang Pasku', 'Kapampangan'],
        ['Maogmang Pasko', 'Bikol'],
        ['Malipayon nga Pasko', 'Waray']
      ]
    },
    newyear: {
      label: 'A happy new year in our languages',
      items: [
        ['Manigong Bagong Taon', 'Filipino'],
        ['Happy New Year', 'English', '/ˌhæpi ˌnjuː ˈjɪə/'],
        ['Malipayong Bag-ong Tuig', 'Cebuano'],
        ['Naragsak a Baro a Tawen', 'Ilocano'],
        ['Malipayon nga Bag-ong Tuig', 'Hiligaynon'],
        ['Masaplalang Bayung Banwa', 'Kapampangan']
      ]
    },
    lunar: {
      label: 'Lunar New Year · Year of the Goat · 6 February 2027',
      items: [
        ['Kiong Hee Huat Tsai', 'Philippine Hokkien'],
        ['恭喜发财 · Gōngxǐ fācái', 'Mandarin'],
        ['新年快乐 · Xīnnián kuàilè', 'Mandarin'],
        ['Happy Lunar New Year', 'English'],
        ['Masaganang Bagong Taon', 'Filipino']
      ]
    }
  }[P];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var chip = GREET.items.map(function (g) {
    return '<span class="sg-item"><b lang="' + (g[1] === 'English' ? 'en' : 'und') + '">' + esc(g[0]) + '</b><i>' + esc(g[1]) + '</i>' + (g[2] ? '<code>' + esc(g[2]) + '</code>' : '') + '</span>';
  }).join('<span class="sg-dot" aria-hidden="true">✦</span>');
  var ribbon = document.createElement('div');
  ribbon.className = 'sg-ribbon';
  ribbon.setAttribute('role', 'note');
  ribbon.setAttribute('aria-label', GREET.label);
  ribbon.innerHTML = '<div class="sg-label">' + esc(GREET.label) + '</div>' +
    '<div class="sg-track"><div class="sg-run">' + chip + '<span class="sg-dot" aria-hidden="true">✦</span></div>' +
    '<div class="sg-run" aria-hidden="true">' + chip + '<span class="sg-dot">✦</span></div></div>';
  var hero = document.getElementById('top');
  if (hero) hero.insertAdjacentElement('afterend', ribbon);

  // ---------- 2. Intro artwork ----------
  // Christmas / New Year: a Christmas tree drawn as a syntax tree. Lunar: plum blossoms with red envelopes.
  function syntaxTree(ny) {
    var o = function (x, y, label, fill, cls) {
      return '<g class="st-node ' + (cls || '') + '"><circle cx="' + x + '" cy="' + y + '" r="17" fill="' + fill + '"/>' +
        '<text x="' + x + '" y="' + (y + 5) + '">' + label + '</text></g>';
    };
    var w = function (x, y, t) { return '<text class="st-word" x="' + x + '" y="' + y + '">' + t + '</text>'; };
    var line = function (x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>'; };
    var words = ny ? ['Hope', 'greets', 'the', 'year'] : ['Joy', 'fills', 'the', 'season'];
    return '<svg viewBox="-6 0 276 300" role="img" aria-label="A Christmas tree drawn as a syntax tree of the sentence ' + words.join(' ') + '">' +
      '<title>' + words.join(' ') + ': a syntax-tree Christmas tree</title>' +
      '<g class="st-branches">' +
      line(130, 52, 72, 110) + line(130, 52, 188, 110) +   // S -> NP VP
      line(72, 110, 72, 168) +                              // NP -> N
      line(188, 110, 150, 168) + line(188, 110, 226, 168) + // VP -> V NP
      line(226, 168, 196, 226) + line(226, 168, 246, 226) + // NP -> Det N
      line(72, 168, 72, 200) + line(150, 168, 150, 200) + line(196, 226, 196, 256) + line(246, 226, 246, 256) +
      '</g>' +
      '<path class="st-star" d="M130 6l7.6 15.4 17 2.5-12.3 12 2.9 16.9L130 44.8l-15.2 8 2.9-16.9-12.3-12 17-2.5z"/>' +
      '<text class="st-s" x="130" y="34">S</text>' +
      o(72, 110, 'NP', '#7a1426', 'b1') + o(188, 110, 'VP', '#2f6b3a', 'b2') +
      o(72, 168, 'N', '#d4a72c', 'b3') + o(150, 168, 'V', '#7a1426', 'b1') + o(226, 168, 'NP', '#2f6b3a', 'b2') +
      o(196, 226, 'Det', '#d4a72c', 'b3') + o(246, 226, 'N', '#7a1426', 'b1') +
      w(72, 218, words[0]) + w(150, 218, words[1]) + w(196, 274, words[2]) + w(246, 274, words[3]) +
      '<rect class="st-trunk" x="118" y="250" width="24" height="34" rx="3"/>' +
      '</svg>';
  }
  function plumBlossom() {
    var flower = function (x, y, s) {
      var p = '';
      for (var i = 0; i < 5; i++) {
        var a = (i * 72 - 90) * Math.PI / 180;
        p += '<circle cx="' + (x + Math.cos(a) * 7 * s).toFixed(1) + '" cy="' + (y + Math.sin(a) * 7 * s).toFixed(1) + '" r="' + (6 * s).toFixed(1) + '"/>';
      }
      return '<g class="pb-flower">' + p + '<circle class="pb-core" cx="' + x + '" cy="' + y + '" r="' + (3.2 * s).toFixed(1) + '"/></g>';
    };
    var envelope = function (x, y, ch, rom, d) {
      return '<g class="pb-env" style="animation-delay:' + d + 's"><line x1="' + x + '" y1="' + (y - 34) + '" x2="' + x + '" y2="' + y + '"/>' +
        '<rect x="' + (x - 22) + '" y="' + y + '" width="44" height="64" rx="4"/><path d="M' + (x - 22) + ' ' + (y + 4) + ' L' + x + ' ' + (y + 22) + ' L' + (x + 22) + ' ' + (y + 4) + '"/>' +
        '<text class="pb-ch" x="' + x + '" y="' + (y + 50) + '">' + ch + '</text><text class="pb-rom" x="' + x + '" y="' + (y + 82) + '">' + rom + '</text></g>';
    };
    return '<svg viewBox="0 0 260 300" role="img" aria-label="Plum blossoms with red envelopes for the Lunar New Year">' +
      '<title>Plum blossoms and red envelopes: fú (good fortune) and chūn (spring)</title>' +
      '<path class="pb-branch" d="M8 40 C70 30 110 60 150 48 S220 20 252 34 M95 50 C110 80 100 110 120 130 M190 36 C200 60 222 70 230 96"/>' +
      flower(40, 36, 1) + flower(128, 52, 1.15) + flower(176, 40, .9) + flower(232, 30, 1) + flower(112, 108, .85) + flower(226, 88, .9) + flower(70, 44, .7) +
      envelope(100, 150, '福', 'fú', 0) + envelope(196, 128, '春', 'chūn', 1.2) +
      '</svg>';
  }
  var intro = document.querySelector('.intro');
  if (intro) {
    var art = document.createElement('figure');
    art.className = 'sg-art';
    art.innerHTML = (P === 'lunar' ? plumBlossom() : syntaxTree(P === 'newyear')) +
      '<figcaption>' + (P === 'lunar'
        ? 'Characters with meaning: <b>福</b> <i>fú</i> “good fortune” and <b>春</b> <i>chūn</i> “spring”.'
        : 'Can you parse our ' + (P === 'newyear' ? 'New Year' : 'Christmas') + ' tree? It is a phrase-structure tree: S → NP VP.') + '</figcaption>';
    intro.classList.add('has-art');
    intro.insertBefore(art, intro.firstChild);
  }

  // ---------- 3. Falling confetti in the greeting ribbon area: gold stars (Christmas/New Year) or red petals (Lunar) ----------
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && intro) {
    var fx = document.createElement('div');
    fx.className = 'sg-fall';
    fx.setAttribute('aria-hidden', 'true');
    var glyphs = P === 'lunar' ? ['❀', '✿', '❀'] : ['✦', '✧', '⋆', '✦'];
    for (var i = 0; i < 16; i++) {
      var s = document.createElement('span');
      s.textContent = glyphs[i % glyphs.length];
      s.style.left = (3 + Math.random() * 94).toFixed(1) + '%';
      s.style.animationDuration = (9 + Math.random() * 9).toFixed(1) + 's';
      s.style.animationDelay = (-Math.random() * 18).toFixed(1) + 's';
      s.style.fontSize = (10 + Math.random() * 12).toFixed(0) + 'px';
      fx.appendChild(s);
    }
    intro.appendChild(fx);
  }
})();
