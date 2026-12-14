/* ==========================================================
   intro.js — заставка «Смертельная битва»
   Анимация, звук (синтезируется в браузере), кнопка музыки,
   счётчики после заставки. Подключается в <head> без defer.
   ========================================================== */
(function () {
  'use strict';

  // true  — перед заставкой спрашиваем «со звуком / без звука»
  //         (браузеры не разрешают звук без клика пользователя)
  // false — заставка стартует сразу, звук включается кнопкой 🔇/🔊
  var GATE = true;

  var root = document.documentElement;
  var SEEN = 'mkIntroSeen', PREF = 'mkSound';
  var rm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var seen = false, pref = false;
  try { seen = !!sessionStorage.getItem(SEEN); pref = localStorage.getItem(PREF) === '1'; } catch (e) {}

  root.classList.add('mki-js');
  if (!seen) root.classList.add('mki-on', 'mki-lock', 'mki-gating');

  var ov, btn, enter, finished = false, snd = false, timers = [];
  var AC = null, MU = null;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  /* ---------------- запуск ---------------- */
  function init() {
    ov = document.getElementById('mki');
    btn = document.getElementById('mki-sound');
    if (btn) btn.addEventListener('click', toggleSound);
    document.addEventListener('visibilitychange', function () {
      if (!AC) return;
      if (document.hidden) AC.suspend(); else if (snd) AC.resume();
    });
    setBtn();

    if (seen || !ov) {                       // заставка уже была в этой сессии
      if (pref) {                            // но музыку просили — включим при первом касании
        var go = function () {
          document.removeEventListener('pointerdown', go);
          document.removeEventListener('keydown', go);
          if (!snd) soundOn(false);
        };
        document.addEventListener('pointerdown', go);
        document.addEventListener('keydown', go);
      }
      return;
    }

    var hero = document.querySelector('.mk-hero-bg');          // тот же фон, что и на сайте
    if (hero && hero.src) ov.querySelector('.mki-bg').style.backgroundImage = 'url("' + hero.src + '")';
    buildFx();
    enter = ov.querySelector('.mki-enter');
    enter.addEventListener('click', function () { done(); laugh(); });
    ov.querySelector('.mki-skip').addEventListener('click', done);
    ov.querySelectorAll('[data-mki-go]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = b.getAttribute('data-mki-go');
        if (m === 'skip') done(); else run(m === 'sound');
      });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !finished) done(); });

    if (rm || !GATE) run(false);
    else { var first = ov.querySelector('[data-mki-go="sound"]'); if (first) first.focus({ preventScroll: true }); }
  }

  function run(withSound) {
    if (finished || ov.classList.contains('run')) return;
    root.classList.remove('mki-gating');
    ov.classList.add('run');
    if (withSound && !rm) { soundOn(true); thunders(); }
    timers.push(setTimeout(function () { if (!finished) enter.focus({ preventScroll: true }); }, 5900));
  }

  function done() {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    ov.classList.add('out');
    ov.setAttribute('aria-hidden', 'true');
    root.classList.remove('mki-lock');
    try { sessionStorage.setItem(SEEN, '1'); } catch (e) {}
    document.body.classList.add('mki-reveal');
    setTimeout(function () { document.body.classList.remove('mki-reveal'); }, 2500);
    setTimeout(function () { root.classList.remove('mki-on'); }, 1000);
    if (MU) try { MU.m.gain.cancelScheduledValues(MU.a.currentTime); MU.m.gain.linearRampToValueAtTime(0.3, MU.a.currentTime + 1.5); } catch (e) {}
    countUp();
  }

  /* счётчики на главной считаются заново после заставки */
  function countUp() {
    if (rm) return;
    var els = [].slice.call(document.querySelectorAll('[data-works], #works-counter-number'));
    var target = els.map(function (e) { return parseInt(e.textContent, 10) || 0; });
    els.forEach(function (e) { e.textContent = '0'; });
    var t0 = performance.now() + 700;
    (function f(n) {
      var k = Math.min(Math.max((n - t0) / 1200, 0), 1);
      els.forEach(function (e, i) { e.textContent = String(Math.round(target[i] * k)); });
      if (k < 1) requestAnimationFrame(f);
    })(performance.now());
  }

  /* искры и молнии */
  function buildFx() {
    var ew = ov.querySelector('.mki-ew'), bw = ov.querySelector('.mki-bw'), h = '';
    for (var i = 0; i < 40; i++) {
      h += '<i class="mki-em" style="left:' + (Math.random() * 100) + '%;animation-duration:' + (3 + Math.random() * 4) + 's;animation-delay:' + (1.6 + Math.random() * 3) + 's"></i>';
    }
    ew.innerHTML = h;
    bw.innerHTML = [[.25, 28], [.6, 72], [1.3, 50], [2, 18], [2.9, 82]].map(function (d) {
      var x = d[1], y = 0, p = [[x, 0]], br = '';
      while (y < 100) {
        y += 6 + Math.random() * 8; x += (Math.random() - .5) * 14; p.push([x, Math.min(y, 100)]);
        if (Math.random() < .25) {
          var bx = x, by = y, q = [[bx, by]];
          for (var k = 0; k < 3; k++) { bx += (Math.random() - .3) * 10 * (Math.random() < .5 ? -1 : 1); by += 5 + Math.random() * 5; q.push([bx, by]); }
          br += '<polyline points="' + q.map(function (a) { return a.join(','); }).join(' ') + '"/>';
        }
      }
      var s = p.map(function (a) { return a.join(','); }).join(' ');
      return '<svg class="mki-bo" viewBox="0 0 100 100" preserveAspectRatio="none" style="animation-delay:' + d[0] + 's"><rect width="100" height="100" fill="#f5d28f" opacity=".16"/><g class="gw"><polyline points="' + s + '"/>' + br + '</g><g class="co"><polyline points="' + s + '"/>' + br + '</g></svg>';
    }).join('');
  }

  /* ---------------- звук ---------------- */
  function ac() {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  function setBtn() {
    if (!btn) return;
    btn.textContent = snd ? '🔊' : '🔇';
    btn.setAttribute('aria-pressed', snd ? 'true' : 'false');
    var label = snd ? 'Выключить музыку' : 'Включить музыку';
    btn.title = label; btn.setAttribute('aria-label', label);
  }
  function save(v) { try { localStorage.setItem(PREF, v ? '1' : '0'); } catch (e) {} }
  function soundOn(sync) {
    try { snd = true; music(sync, sync ? 0.6 : (finished || seen ? 0.3 : 0.45)); save(true); } catch (e) { snd = false; }
    setBtn();
  }
  function soundOff() {
    snd = false; save(false); stopMusic(); setBtn();
    timers.forEach(clearTimeout); timers = [];
  }
  function toggleSound() { if (snd) soundOff(); else soundOn(false); }

  function stopMusic() {
    if (!MU) return;
    var a = MU.a, m = MU.m, t = a.currentTime;
    clearInterval(MU.iv);
    try {
      m.gain.cancelScheduledValues(t); m.gain.setValueAtTime(m.gain.value, t); m.gain.linearRampToValueAtTime(0, t + .4);
      MU.src.forEach(function (o) { try { o.stop(t + .5); } catch (e) {} });
    } catch (e) {}
    MU = null;
  }

  function thunders() {
    [[.25, .6], [.6, .6], [1.3, 1], [2, 1], [2.9, 1]].forEach(function (d) {
      timers.push(setTimeout(function () { if (snd) thunder(d[1]); }, d[0] * 1000));
    });
  }
  function thunder(v) {
    try {
      var a = ac(), n = a.sampleRate * 1.2, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
      var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      s.buffer = b; f.type = 'lowpass'; f.frequency.value = 700; g.gain.value = v;
      s.connect(f); f.connect(g); g.connect(a.destination); s.start();
    } catch (e) {}
  }

  /* Эпичный оригинальный трек (100 BPM, ре фригийский): боевые барабаны, мужской «хор», медь, гонг.
     sync = true  — под тайминг заставки; false — сразу ритм. */
  function music(sync, vol) {
    stopMusic();
    var a = ac(), t0 = a.currentTime + .05, N = a.sampleRate * 2, nb = a.createBuffer(1, N, a.sampleRate), nd = nb.getChannelData(0), i;
    for (i = 0; i < N; i++) nd[i] = Math.random() * 2 - 1;
    var m = a.createGain(); m.gain.setValueAtTime(0, t0); m.gain.linearRampToValueAtTime(vol, t0 + 1.2);
    var comp = a.createDynamicsCompressor(); m.connect(comp); comp.connect(a.destination);
    var b = a.createGain(), rv = a.createConvolver(), wet = a.createGain();
    rv.buffer = hall(a, 2.6); wet.gain.value = .35;
    b.connect(m); b.connect(rv); rv.connect(wet); wet.connect(m);
    var src = [];

    /* низкий гул */
    var lp = a.createBiquadFilter(), dg = a.createGain();
    lp.type = 'lowpass'; lp.frequency.value = 260; dg.gain.value = .09; dg.connect(lp); lp.connect(b);
    [[36.71, -7], [36.71, 7], [55, 0]].forEach(function (x) {
      var o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.value = x[0]; o.detune.value = x[1];
      o.connect(dg); o.start(t0); src.push(o);
    });

    function env(g, t, v, att, d) {
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att);
      g.gain.setValueAtTime(v, t + Math.max(att, d * .7)); g.gain.linearRampToValueAtTime(0, t + d);
    }
    function nz(t, d, v, f, ty) {
      var s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain();
      s.buffer = nb; fl.type = ty; fl.frequency.value = f;
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      s.connect(fl); fl.connect(g); g.connect(b); s.start(t); s.stop(t + d + .05);
    }
    function drum(t, v, f) {                       // тайко
      var o = a.createOscillator(), g = a.createGain();
      o.frequency.setValueAtTime(f * 2, t); o.frequency.exponentialRampToValueAtTime(f * .7, t + .25);
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .8);
      o.connect(g); g.connect(b); o.start(t); o.stop(t + .85); nz(t, .18, v * .5, 700, 'lowpass');
    }
    function choir(t, f, d, v) {                   // «о-а»: пила через форманты
      var g = a.createGain(); env(g, t, v, .35, d); g.connect(b);
      [[600, 6], [1000, 8], [2500, 10]].forEach(function (fm) {
        var bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fm[0]; bp.Q.value = fm[1]; bp.connect(g);
        [-14, 0, 13].forEach(function (dt) {
          var o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt;
          o.connect(bp); o.start(t); o.stop(t + d + .05);
        });
      });
    }
    function brass(t, f, d, v) {
      var fl = a.createBiquadFilter(), g = a.createGain();
      fl.type = 'lowpass'; fl.frequency.setValueAtTime(300, t); fl.frequency.linearRampToValueAtTime(2200, t + .12);
      fl.frequency.linearRampToValueAtTime(900, t + d); env(g, t, v, .05, d); fl.connect(g); g.connect(b);
      [[f, -8], [f, 8], [f / 2, 0]].forEach(function (x) {
        var o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.value = x[0]; o.detune.value = x[1];
        o.connect(fl); o.start(t); o.stop(t + d + .05);
      });
    }

    var bt = .15;                                  // шестнадцатая
    if (sync) {
      [.25, .6, 1.3, 2].forEach(function (x, j) { drum(t0 + x, .5 + .1 * j, 55); });
      for (i = 0; i < 12; i++) drum(t0 + 2.6 + i * .11, .15 + i * .04, 80);
      drum(t0 + 3.9, 1, 45); nz(t0 + 3.9, 3, .3, 2500, 'highpass');
      choir(t0 + 3.9, 146.83, 2.6, .5); choir(t0 + 3.9, 220, 2.6, .35);
    }

    var chords = [146.83, 155.56, 130.81, 146.83];                    // D  Eb  C  D
    var mel = [[293.66, 0, 6], [311.13, 6, 2], [293.66, 8, 8], [349.23, 16, 6], [311.13, 22, 10],
               [261.63, 32, 6], [293.66, 38, 2], [311.13, 40, 8], [293.66, 48, 16]];
    var nx = sync ? t0 + 6.4 : t0 + .1, k = 0;
    function schedule() {
      while (nx < a.currentTime + 1.2) {
        var p = k % 16, q = k % 64, c = chords[Math.floor(q / 16)];
        if (p === 0 || p === 6 || p === 8) drum(nx, p ? .55 : .85, 50);
        if (p === 3 || p === 11 || p === 14) drum(nx, .3, 90);
        if (p % 2 === 0) nz(nx, .06, p % 4 ? .05 : .09, 5000, 'highpass');
        if (p % 2 === 0) brass(nx, p === 14 ? c * .53 : c / 2, .13, .09);   // остинато
        if (p === 0) { choir(nx, c, 2.45, .42); choir(nx, c * 1.5, 2.45, .25); }
        if (q === 0) nz(nx, 2.5, .14, 3000, 'highpass');
        mel.forEach(function (n) { if (n[1] === q) brass(nx, n[0], n[2] * bt, .14); });
        nx += bt; k++;
      }
    }
    schedule();
    var iv = setInterval(function () { if (nx < a.currentTime) nx = a.currentTime + .05; schedule(); }, 300);
    MU = { a: a, m: m, iv: iv, src: src };
  }

  /* эхо большого зала */
  function hall(a, sec) {
    var n = Math.floor(a.sampleRate * sec), b = a.createBuffer(2, n, a.sampleRate);
    for (var c = 0; c < 2; c++) {
      var d = b.getChannelData(c);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3) * .4;
    }
    return b;
  }

  /* ---------------- смех при входе ----------------
     Если рядом с index.html лежит laugh.mp3 — играет он, иначе синтезированный злодейский смех. */
  var laughFile = new Audio('laugh.mp3');
  laughFile.preload = 'auto';

  function laugh() {
    if (!snd) return;                             // выбрано «без звука»
    duck();
    var p = laughFile.play();
    if (p) p.catch(synthLaugh);
  }
  function duck() {                               // приглушаем музыку на время смеха
    if (!MU) return;
    var g = MU.m.gain, t = MU.a.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(.1, t + .15); g.setValueAtTime(.1, t + 2.6); g.linearRampToValueAtTime(.3, t + 3.6);
  }
  function synthLaugh() {
    var a = ac(), t = a.currentTime + .08, out = a.createGain(), rv = a.createConvolver(), wet = a.createGain();
    var comp = a.createDynamicsCompressor(), ws = a.createWaveShaper(), curve = new Float32Array(256);
    for (var i = 0; i < 256; i++) curve[i] = Math.tanh((i / 128 - 1) * 3);
    ws.curve = curve; out.gain.value = .8; rv.buffer = hall(a, 2); wet.gain.value = .5;
    out.connect(ws); ws.connect(comp); ws.connect(rv); rv.connect(wet); wet.connect(comp); comp.connect(a.destination);
    var N = a.sampleRate, nb = a.createBuffer(1, N, N), nd = nb.getChannelData(0);
    for (i = 0; i < N; i++) nd[i] = Math.random() * 2 - 1;
    var at = 0;
    [[125, .3], [118, .2], [110, .2], [104, .2], [97, .2], [90, .22], [82, .75]].forEach(function (h) {
      var s = t + at, d = h[1];
      [[650, 6, 1.6], [1050, 8, 1], [2400, 10, .5]].forEach(function (fm) {
        var bp = a.createBiquadFilter(), g = a.createGain();
        bp.type = 'bandpass'; bp.frequency.value = fm[0]; bp.Q.value = fm[1];
        g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(fm[2], s + .04);
        g.gain.exponentialRampToValueAtTime(.001, s + d * .9); bp.connect(g); g.connect(out);
        [1, .5].forEach(function (mul) {
          var o = a.createOscillator(); o.type = 'sawtooth';
          o.frequency.setValueAtTime(h[0] * mul * 1.15, s); o.frequency.exponentialRampToValueAtTime(h[0] * mul * .85, s + d);
          o.connect(bp); o.start(s); o.stop(s + d);
        });
        var br = a.createBufferSource(); br.buffer = nb; br.connect(bp); br.start(s); br.stop(s + .06);   // «х»
      });
      at += d + .02;
    });
  }
})();
