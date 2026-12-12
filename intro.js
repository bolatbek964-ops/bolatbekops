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
    enter.addEventListener('click', done);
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

  /* Техно-трек в духе игры: гул, нарастание, удар на названии, затем ритм (≈130 BPM).
     sync = true  — под тайминг заставки; false — сразу ритм (включили позже). */
  function music(sync, vol) {
    stopMusic();
    var a = ac(), t0 = a.currentTime + .05, N = a.sampleRate * 2, nb = a.createBuffer(1, N, a.sampleRate), nd = nb.getChannelData(0), i;
    for (i = 0; i < N; i++) nd[i] = Math.random() * 2 - 1;
    var m = a.createGain(); m.gain.setValueAtTime(0, t0); m.gain.linearRampToValueAtTime(vol, t0 + 1.5); m.connect(a.destination);
    var b = a.createGain(), dl = a.createDelay(), fb = a.createGain(), wt = a.createGain();
    dl.delayTime.value = .37; fb.gain.value = .4; wt.gain.value = .35;
    b.connect(m); b.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wt); wt.connect(m);
    var src = [];

    var lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.connect(b);
    if (sync) { lp.frequency.setValueAtTime(160, t0); lp.frequency.linearRampToValueAtTime(800, t0 + 3.9); lp.frequency.linearRampToValueAtTime(350, t0 + 8); }
    else lp.frequency.setValueAtTime(380, t0);
    var dg = a.createGain(); dg.gain.value = .14; dg.connect(lp);
    [['sawtooth', 36.71, 0], ['sawtooth', 36.71, 8], ['sine', 73.42, 0], ['sawtooth', 55, -6]].forEach(function (x) {
      var o = a.createOscillator(); o.type = x[0]; o.frequency.value = x[1]; o.detune.value = x[2]; o.connect(dg); o.start(t0); src.push(o);
    });
    var pg = a.createGain(); pg.gain.setValueAtTime(0, t0); pg.gain.linearRampToValueAtTime(.06, t0 + (sync ? 5.5 : 2)); pg.connect(b);
    [146.83, 155.56, 220].forEach(function (f) {
      var o = a.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.connect(pg); o.start(t0); src.push(o);
    });

    function nz(t, d, v, f, ty) {
      var s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain();
      s.buffer = nb; fl.type = ty; fl.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      s.connect(fl); fl.connect(g); g.connect(b); s.start(t); s.stop(t + d + .05);
    }
    function kick(t, v) {
      var o = a.createOscillator(), g = a.createGain();
      o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(38, t + .3);
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .7);
      o.connect(g); g.connect(b); o.start(t); o.stop(t + .8); nz(t, .12, v * .5, 500, 'lowpass');
    }
    function tone(t, f, ty, v, d, c) {
      var o = a.createOscillator(), fl = a.createBiquadFilter(), g = a.createGain();
      o.type = ty; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = c;
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(fl); fl.connect(g); g.connect(b); o.start(t); o.stop(t + d + .05);
    }

    if (sync) {
      var s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain();   // «подъём» перед ударом
      s.buffer = nb; s.loop = true; fl.type = 'bandpass'; fl.Q.value = 2;
      fl.frequency.setValueAtTime(300, t0 + 1.3); fl.frequency.exponentialRampToValueAtTime(5000, t0 + 3.9);
      g.gain.setValueAtTime(0, t0 + 1.3); g.gain.linearRampToValueAtTime(.3, t0 + 3.88); g.gain.setValueAtTime(0, t0 + 3.9);
      s.connect(fl); fl.connect(g); g.connect(b); s.start(t0 + 1.3); s.stop(t0 + 3.95);
      [.25, .6].forEach(function (x) { kick(t0 + x, .45); });
      [1.3, 1.95, 2.6, 3.25].forEach(function (x, j) { kick(t0 + x, .5 + .15 * j); });
      kick(t0 + 3.9, 1.1); nz(t0 + 3.9, 2.2, .35, 3000, 'highpass');
    }

    var bt = .2308, bs = [55, 55, 65.41, 55, 55, 73.42, 55, 65.41], ar = [293.66, 349.23, 440, 349.23, 293.66, 349.23, 523.25, 440];
    var nx = sync ? t0 + 3.9 + bt * 2 : t0 + .4, k = sync ? 0 : 16;
    var iv = setInterval(function () {
      while (nx < a.currentTime + 1.2) {
        var p = k % 16;
        if (p % 2 === 0) kick(nx, .6); else nz(nx, .05, .12, 7000, 'highpass');
        if (p % 4 === 2) nz(nx, .12, .25, 1500, 'bandpass');
        tone(nx, bs[p % 8], 'sawtooth', .22, .2, 420);
        if (k >= 16 && p % 8 !== 3) tone(nx, ar[p % 8], 'sawtooth', .06, .2, 2600);
        nx += bt; k++;
      }
    }, 300);
    MU = { a: a, m: m, iv: iv, src: src };
  }
})();
