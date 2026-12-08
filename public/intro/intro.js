/* ==========================================================================
   Geo&Land — intro animation
   A self-contained, framework-agnostic overlay for the existing homepage.

   - Only runs on "/" and only once per browser session.
   - Canvas 2D, no dependencies.
   - The final contour state is cloned from the real .hero-home__contour SVG,
     so the hand-off is pixel-aligned with the site's existing background.
   - All copy, timings, colours, object counts and contour counts live in the
     CONFIG block below.
   ========================================================================== */

(function () {
  'use strict';

  var CONFIG = {
    enabled: true,
    sessionKey: 'geoland:intro:v1',
    dprCap: 2,

    // Absolute times in milliseconds. Phases deliberately overlap.
    timeline: {
      land:     [0, 2400],       // solid survey model
      lines:    [2250, 3900],    // solid -> contour rings / mountain
      morph:    [3900, 5050],    // mountain -> real hero contour paths
      compose:  [4700, 5100],    // HUD out, paper background, exact lines in
      reveal:   5150,            // page reveal starts
      end:      5820             // overlay is removed from the DOM
    },

    // Runtime values are copied to CSS custom properties. This is the single
    // place to change the intro palette.
    colors: {
      ink:     '#16232a',
      ink2:    '#1b2c35',
      ink3:    '#243842',
      green:   '#075056',
      green2:  '#0a5f64',
      orange:  '#ff5b04',
      paper:   '#e4eef0',
      sage:    '#a8c1c6',
      muted:   '#9fb2b8'
    },

    land: {
      enabled: true,          // set false for the built-in lines-only fallback
      rotationDegrees: 220,
      unitRatio: 0.052,       // block scale relative to the smaller viewport edge
      unitMin: 17,
      unitMax: 58,
      terrainSegmentsX: 14,
      terrainSegmentsZ: 11,
      buildings: 5,
      trees: 8,
      vineyardRows: 9,
      drone: true,
      tripod: true
    },

    mountain: {
      rings: 20,
      segments: 160,
      radius: 0.355,          // base radius relative to min(viewport width, height)
      lift: 0.215,            // summit height in the same units
      primaryHeights: [0.12, 0.42, 0.90]
    },

    copy: {
      coords: ['N 42.6629°', 'E 21.1655°'],
      elevation: '642',
      elevationUnit: 'm',
      zone: 'Grid zone 34T',
      project: 'Cadastral block 034T–17',
      scale: 'Scale 1:2 000',
      meta: ['Field reconstruction / 01', 'Prishtina · Kosovo']
    }
  };

  var WORLD = {
    w: 11,
    d: 9,
    base: -1.55
  };

  // The lines-only fallback is also useful on very low-powered hardware: it
  // removes the terrain phase and starts the contour mountain immediately.
  if (CONFIG.land && CONFIG.land.enabled === false) {
    CONFIG.timeline.land = [0, 0];
    CONFIG.timeline.lines = [120, 2250];
    CONFIG.timeline.morph = [2250, 3670];
    CONFIG.timeline.compose = [3550, 3750];
    CONFIG.timeline.reveal = 3800;
    CONFIG.timeline.end = 4480;
  }

  var root = document.documentElement;
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  if (!CONFIG.enabled || !isHome() || (reduceQuery && reduceQuery.matches)) {
    root.classList.remove('gl-intro-pending');
    return;
  }

  if (hasPlayed()) {
    root.classList.remove('gl-intro-pending');
    return;
  }

  if (document.getElementById('geoland-intro')) return;

  var S = {
    // DOM / config
    overlay: null,
    canvas: null,
    ctx: null,
    hero: null,
    realContour: null,
    finalSvg: null,
    skipBtn: null,
    siteRoot: null,
    siteRootAria: null,
    sourcePaths: [],
    sourceStyles: [],
    clonePaths: [],
    targetCurves: [],
    primary: [],
    primarySet: {},
    mountain: [],
    surfaceContours: [],
    colorCache: {},

    // geometry
    W: 0,
    H: 0,
    DPR: 1,
    compact: false,
    unit: 40,
    cam: { unit: 40, ox: 0, oy: 0, yaw: 0, yawStart: 0 },
    paper: { r: 228, g: 238, b: 240 },
    ink: { r: 22, g: 35, b: 42 },
    ink2: { r: 27, g: 44, b: 53 },
    ink3: { r: 36, g: 56, b: 66 },
    sage: { r: 168, g: 193, b: 198 },
    green: { r: 7, g: 80, b: 86 },
    green2: { r: 10, g: 95, b: 100 },
    orange: { r: 255, g: 91, b: 4 },
    targetStroke: { r: 10, g: 95, b: 100 },
    contourOpacity: 0.22,

    // clock
    started: false,
    startTime: 0,
    pausedTotal: 0,
    pausedAt: 0,
    paused: false,
    raf: 0,
    phase: '',

    // lifecycle
    revealed: false,
    finished: false,
    listeners: [],
    observer: null,
    revealAnims: []
  };

  try {
    boot();
  } catch (error) {
    safeAbort(error);
  }

  /* ======================================================================
     Boot
     ====================================================================== */

  function boot() {
    var bootAt = window.__glIntroBootAt || 0;
    if (bootAt && Date.now() - bootAt > 8000) {
      root.classList.remove('gl-intro-pending');
      return;
    }

    S.hero = document.getElementById('hero') || document.querySelector('.hero-home');
    S.realContour = S.hero ? S.hero.querySelector('.hero-home__contour') : null;
    S.siteRoot = document.getElementById('root');

    if (!S.hero || !S.realContour || !S.realContour.querySelector('path')) {
      root.classList.remove('gl-intro-pending');
      return;
    }

    // Read the real final state before we hide anything.
    S.sourcePaths = Array.prototype.slice.call(S.realContour.querySelectorAll('path'));
    S.sourceStyles = S.sourcePaths.map(function (path) {
      var cs = window.getComputedStyle(path);
      return {
        fill: cs.fill,
        stroke: cs.stroke,
        strokeWidth: cs.strokeWidth,
        strokeLinecap: cs.strokeLinecap,
        strokeLinejoin: cs.strokeLinejoin,
        opacity: cs.opacity
      };
    });
    S.contourOpacity = parseFloat(window.getComputedStyle(S.realContour).opacity);
    if (!isFinite(S.contourOpacity)) S.contourOpacity = 0.22;

    var bodyColor = parseColor(window.getComputedStyle(document.body).backgroundColor, CONFIG.colors.paper);
    S.paper = bodyColor;
    S.ink = parseColor(CONFIG.colors.ink, '#16232a');
    S.ink2 = parseColor(CONFIG.colors.ink2, '#1b2c35');
    S.ink3 = parseColor(CONFIG.colors.ink3, '#243842');
    S.green = parseColor(CONFIG.colors.green, '#075056');
    S.sage = parseColor(CONFIG.colors.sage, '#a8c1c6');
    S.green2 = parseColor(CONFIG.colors.green2, '#0a5f64');
    S.orange = parseColor(CONFIG.colors.orange, '#ff5b04');
    S.targetStroke = parseColor(S.sourceStyles[0].stroke, CONFIG.colors.green2);

    buildOverlay();
    buildMountain();
    if (!S.compact) buildSurfaceContours();
    cloneContours();

    root.style.setProperty('--gl-contour-opacity', String(S.contourOpacity));
    root.classList.remove('gl-intro-pending');
    root.classList.add('gl-intro-running');

    if (S.siteRoot) {
      S.siteRootAria = S.siteRoot.getAttribute('aria-hidden');
      S.siteRoot.inert = true;
      S.siteRoot.setAttribute('aria-hidden', 'true');
    }

    // Make sure a restored scroll position cannot desynchronise the final
    // contour hand-off. The overlay is fixed and full-viewport.
    try { window.scrollTo(0, 0); } catch (e) { /* noop */ }

    resizeCanvas();
    measure();

    // Mark the session at the start so a mid-intro refresh doesn't replay it.
    try { sessionStorage.setItem(CONFIG.sessionKey, '1'); } catch (e) { /* noop */ }

    bindEvents();
    schedule();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (!S.finished) {
          resizeCanvas();
          measure();
        }
      }).catch(function () { /* noop */ });
    }
  }

  /* ======================================================================
     Overlay markup
     ====================================================================== */

  function buildOverlay() {
    var copy = CONFIG.copy;
    var meta = copy.meta || [];
    var overlay = document.createElement('div');

    overlay.id = 'geoland-intro';
    overlay.className = 'gl-intro';
    overlay.setAttribute('role', 'region');
    overlay.setAttribute('aria-label', 'Geo&Land introduction');

    overlay.innerHTML = [
      '<div class="gl-intro__visual" aria-hidden="true">',
      '  <div class="gl-intro__bg"></div>',
      '  <div class="gl-intro__paper"></div>',
      '  <canvas class="gl-intro__canvas"></canvas>',
      '  <svg class="gl-intro__final" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"></svg>',
      '  <div class="gl-intro__frame"></div>',
      '  <div class="gl-intro__hud">',
      '    <div class="gl-intro__brand">',
      '      <span class="gl-intro__mark" aria-hidden="true">',
      '        <svg viewBox="0 0 30 33" fill="none">',
      '          <path d="M15 1.5 28 8.25v16.5L15 31.5 2 24.75V8.25L15 1.5Z" stroke="currentColor" stroke-width="1.5"/>',
      '          <circle cx="15" cy="16.5" r="6.2" stroke="var(--gl-sage)" stroke-width="1.2"/>',
      '          <path d="M15 10.8c2.3 1.6 2.3 9.8 0 11.4M15 10.8c-2.3 1.6-2.3 9.8 0 11.4M9.3 15h11.4" stroke="var(--gl-sage)" stroke-width="1.2"/>',
      '          <circle cx="22.6" cy="8.6" r="2.2" fill="var(--gl-orange)"/>',
      '        </svg>',
      '      </span>',
      '      <span class="gl-intro__word">GEO&amp;<em>LAND</em></span>',
      '    </div>',
      '    <div class="gl-intro__meta">',
      '      <span>' + esc(meta[0] || 'Field reconstruction / 01') + '</span>',
      '      <span>' + esc(copy.zone) + ' · ' + esc(meta[1] || 'Prishtina · Kosovo') + '</span>',
      '    </div>',
      '    <p class="gl-intro__coords">',
      '      <span>' + esc(copy.coords[0]) + '</span>',
      '      <span>' + esc(copy.coords[1]) + '</span>',
      '      <span class="gl-intro__coord-meta">',
      '        <span>' + esc(copy.zone) + '</span>',
      '        <span class="gl-intro__mini-elev"><i></i>Elev. ' + esc(copy.elevation) + ' ' + esc(copy.elevationUnit) + '</span>',
      '      </span>',
      '    </p>',
      '    <div class="gl-intro__elev">',
      '      <span class="gl-intro__elev-label">Elev.</span>',
      '      <span class="gl-intro__elev-value">' + esc(copy.elevation) + '<small>' + esc(copy.elevationUnit) + '</small></span>',
      '      <span class="gl-intro__elev-scale"></span>',
      '    </div>',
      '    <div class="gl-intro__footer">',
      '      <span>' + esc(copy.project) + '</span>',
      '      <span>' + esc(copy.scale) + '</span>',
      '      <span>ISO 9001:2008</span>',
      '    </div>',
      '  </div>',
      '  <div class="gl-intro__grain"></div>',
      '  <div class="gl-intro__vignette"></div>',
      '</div>',
      '<button class="gl-intro__skip" type="button" aria-label="Skip intro and show the page">',
      '  <span>Skip intro</span>',
      '  <span class="gl-intro__skip-key" aria-hidden="true">Esc</span>',
      '</button>'
    ].join('');

    document.body.appendChild(overlay);

    S.overlay = overlay;
    S.canvas = overlay.querySelector('.gl-intro__canvas');
    S.ctx = S.canvas.getContext('2d');
    S.finalSvg = overlay.querySelector('.gl-intro__final');
    S.skipBtn = overlay.querySelector('.gl-intro__skip');

    // Config is the single source of truth for the runtime palette.
    Object.keys(CONFIG.colors).forEach(function (name) {
      overlay.style.setProperty('--gl-' + name.replace(/([A-Z])/g, '-$1').toLowerCase(), CONFIG.colors[name]);
    });
    // Keys with digits need explicit aliases to match the stylesheet.
    overlay.style.setProperty('--gl-ink-2', CONFIG.colors.ink2);
    overlay.style.setProperty('--gl-ink-3', CONFIG.colors.ink3);
    overlay.style.setProperty('--gl-green-2', CONFIG.colors.green2);
    overlay.style.setProperty('--gl-ink', CONFIG.colors.ink);
    overlay.style.setProperty('--gl-paper', css(S.paper));
  }

  function cloneContours() {
    var sourceSvg = S.realContour;
    S.finalSvg.setAttribute('viewBox', sourceSvg.getAttribute('viewBox') || '0 0 1440 900');
    S.finalSvg.setAttribute('preserveAspectRatio', sourceSvg.getAttribute('preserveAspectRatio') || 'xMidYMid slice');
    S.finalSvg.innerHTML = '';

    S.clonePaths = S.sourcePaths.map(function (sourcePath, i) {
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      var style = S.sourceStyles[i];
      path.setAttribute('d', sourcePath.getAttribute('d') || '');
      path.style.fill = style.fill;
      path.style.stroke = style.stroke;
      path.style.strokeWidth = style.strokeWidth;
      path.style.strokeLinecap = style.strokeLinecap;
      path.style.strokeLinejoin = style.strokeLinejoin;
      if (style.opacity && style.opacity !== '1') path.style.opacity = style.opacity;
      S.finalSvg.appendChild(path);
      return path;
    });
  }

  function buildMountain() {
    S.compact = Math.min(window.innerWidth, window.innerHeight) < 620;
    var count = Math.max(8, S.compact ? Math.round(CONFIG.mountain.rings * 0.7) : CONFIG.mountain.rings);
    var segments = Math.max(60, S.compact ? Math.min(CONFIG.mountain.segments, 96) : CONFIG.mountain.segments);
    var rings = [];

    for (var i = 0; i < count; i++) {
      var h = (i + 1) / count;
      var radius = Math.pow(1 - h, 0.72) * (1 + 0.012 * Math.sin(i * 2.3));
      var points = [];

      for (var j = 0; j < segments; j++) {
        var angle = (j / (segments - 1)) * Math.PI * 2;
        // One shared, gently irregular base shape keeps every contour nested.
        // Varying the wobble per ring would make the contours cross, which
        // reads as noise rather than a survey model.
        var wobble =
          1 +
          0.062 * Math.sin(angle * 3 + 0.65) +
          0.030 * Math.sin(angle * 5 - 1.25) +
          0.018 * Math.sin(angle * 2 + 1.3);

        // Vertical squash = isometric-ish view of a horizontal contour.
        // The vertical lift is applied at draw time so it can flatten.
        points.push({
          x: Math.cos(angle) * radius * wobble,
          y: Math.sin(angle) * radius * wobble * 0.60
        });
      }

      rings.push({ h: h, points: points });
    }

    S.mountain = rings;

    // Pick the three rings that become the three existing hero lines.
    var heights = CONFIG.mountain.primaryHeights;
    S.primary = [];
    S.primarySet = {};
    for (var p = 0; p < heights.length; p++) {
      var index = Math.max(0, Math.min(count - 1, Math.round(heights[p] * count) - 1));
      S.primary.push({ ring: index, target: p, shift: 0 });
      S.primarySet[index] = true;
    }
  }

  function buildSurfaceContours() {
    if (!CONFIG.land.enabled) return;
    var W = 11;
    var D = 9;
    var NX = 26;
    var NZ = 21;
    var levels = [0.16, 0.32, 0.48, 0.64, 0.82];
    var x0 = -W / 2;
    var z0 = -D / 2;
    var dx = W / NX;
    var dz = D / NZ;
    var grid = [];
    var levelsOut = levels.map(function () { return []; });

    for (var ix = 0; ix <= NX; ix++) {
      grid[ix] = [];
      for (var iz = 0; iz <= NZ; iz++) {
        grid[ix][iz] = terrainHeight(x0 + ix * dx, z0 + iz * dz);
      }
    }

    levels.forEach(function (level, levelIndex) {
      for (var ix2 = 0; ix2 < NX; ix2++) {
        for (var iz2 = 0; iz2 < NZ; iz2++) {
          var xA = x0 + ix2 * dx;
          var zA = z0 + iz2 * dz;
          var corners = [
            [xA, zA, grid[ix2][iz2]],
            [xA + dx, zA, grid[ix2 + 1][iz2]],
            [xA + dx, zA + dz, grid[ix2 + 1][iz2 + 1]],
            [xA, zA + dz, grid[ix2][iz2 + 1]]
          ];
          var hits = [];
          var edges = [[0, 1], [1, 2], [2, 3], [3, 0]];

          edges.forEach(function (edge) {
            var a = corners[edge[0]];
            var b = corners[edge[1]];
            if ((a[2] - level) * (b[2] - level) <= 0 && a[2] !== b[2]) {
              var t = (level - a[2]) / (b[2] - a[2]);
              if (t > 0 && t < 1) {
                hits.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
              }
            }
          });

          if (hits.length === 2) {
            levelsOut[levelIndex].push([hits[0][0], hits[0][1], hits[1][0], hits[1][1]]);
          } else if (hits.length === 4) {
            levelsOut[levelIndex].push([hits[0][0], hits[0][1], hits[1][0], hits[1][1]]);
            levelsOut[levelIndex].push([hits[2][0], hits[2][1], hits[3][0], hits[3][1]]);
          }
        }
      }
    });

    S.surfaceContours = levels.map(function (level, i) {
      return { level: level, segments: levelsOut[i] };
    });
  }

  /* ======================================================================
     Canvas size, final contour measurement
     ====================================================================== */

  function resizeCanvas() {
    if (!S.canvas) return;
    var w = Math.max(1, window.innerWidth);
    var h = Math.max(1, window.innerHeight);
    var compact = Math.min(w, h) < 620;
    var dprCap = compact ? Math.min(CONFIG.dprCap, 1.5) : CONFIG.dprCap;
    var dpr = Math.min(dprCap, window.devicePixelRatio || 1);

    S.W = w;
    S.H = h;
    S.DPR = dpr;
    S.compact = compact;
    S.unit = clamp(Math.min(w, h) * CONFIG.land.unitRatio, CONFIG.land.unitMin, CONFIG.land.unitMax);

    S.canvas.width = Math.round(w * dpr);
    S.canvas.height = Math.round(h * dpr);
    S.canvas.style.width = w + 'px';
    S.canvas.style.height = h + 'px';
    S.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    S.ctx.lineCap = 'round';
    S.ctx.lineJoin = 'round';
  }

  function measure() {
    if (!S.hero || !S.finalSvg || !S.clonePaths.length) return;

    var rect = S.hero.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;

    S.finalSvg.style.left = rect.left + 'px';
    S.finalSvg.style.top = rect.top + 'px';
    S.finalSvg.style.width = rect.width + 'px';
    S.finalSvg.style.height = rect.height + 'px';

    var ctm = S.clonePaths[0].getScreenCTM();
    if (!ctm) return;

    var segments = S.mountain[0] ? S.mountain[0].points.length : Math.max(60, CONFIG.mountain.segments);
    S.targetCurves = S.clonePaths.map(function (path, i) {
      var length = path.getTotalLength();
      var pts = [];
      for (var j = 0; j < segments; j++) {
        var at = segments === 1 ? 0 : (length * j) / (segments - 1);
        var point = path.getPointAtLength(at);
        pts.push([
          ctm.a * point.x + ctm.c * point.y + ctm.e,
          ctm.b * point.x + ctm.d * point.y + ctm.f
        ]);
      }
      var style = S.sourceStyles[i] || {};
      var width = (parseFloat(style.strokeWidth) || 1) * Math.hypot(ctm.a, ctm.b);
      return {
        points: pts,
        width: width,
        color: parseColor(style.stroke, CONFIG.colors.green2)
      };
    });

    // The source contour may have fewer than three paths in future revisions.
    S.primary = S.primary.slice(0, S.targetCurves.length);
    S.primarySet = {};
    S.primary.forEach(function (pair) {
      S.primarySet[pair.ring] = true;
      pair.shift = findClosestShift(pair.ring, S.targetCurves[pair.target].points);
    });
  }

  function findClosestShift(ringIndex, targetPoints) {
    var ring = S.mountain[ringIndex];
    if (!ring || !targetPoints.length) return 0;
    var start = mountainScreenPoints(ring, 1, 1, 0, 0);
    var target = targetPoints[0];
    var best = 0;
    var bestDistance = Infinity;

    for (var i = 0; i < start.length; i++) {
      var dx = start[i][0] - target[0];
      var dy = start[i][1] - target[1];
      var distance = dx * dx + dy * dy;
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    }
    return best;
  }

  /* ======================================================================
     Events + lifecycle
     ====================================================================== */

  function bindEvents() {
    var overlay = S.overlay;
    var skipBtn = S.skipBtn;

    on(window, 'resize', function () {
      resizeCanvas();
      measure();
    }, { passive: true });

    if (window.ResizeObserver) {
      S.observer = new ResizeObserver(function () {
        resizeCanvas();
        measure();
      });
      S.observer.observe(S.hero);
    }

    on(window, 'keydown', onKeyDown, true);
    on(overlay, 'click', function () {
      skip();
    });

    on(document, 'visibilitychange', onVisibilityChange);
    on(window, 'wheel', blockScroll, { passive: false });
    on(window, 'touchmove', blockScroll, { passive: false });
    on(window, 'scroll', function () {
      if (!S.finished && !S.revealed) {
        try { window.scrollTo(0, 0); } catch (e) { /* noop */ }
      }
    }, { passive: true });

    if (reduceQuery && reduceQuery.addEventListener) {
      var onChange = function (event) {
        if (event.matches) beginReveal(true);
      };
      reduceQuery.addEventListener('change', onChange);
      S.listeners.push(function () {
        reduceQuery.removeEventListener('change', onChange);
      });
    }
  }

  function on(eventTarget, type, handler, options) {
    eventTarget.addEventListener(type, handler, options);
    S.listeners.push(function () {
      eventTarget.removeEventListener(type, handler, options);
    });
  }

  function onKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      skip();
      return;
    }

    if (CONFIG.timeline && S.revealed) return;

    var scrollKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', ' '];
    if (scrollKeys.indexOf(event.key) !== -1) {
      if (!S.skipBtn || !S.skipBtn.contains(event.target)) event.preventDefault();
    }
  }

  function blockScroll(event) {
    if (event.cancelable) event.preventDefault();
  }

  function onVisibilityChange() {
    if (S.finished) return;

    if (document.hidden) {
      if (!S.paused) {
        S.paused = true;
        S.pausedAt = performance.now();
        if (S.raf) cancelAnimationFrame(S.raf);
        S.raf = 0;
      }
    } else if (S.paused) {
      S.pausedTotal += performance.now() - S.pausedAt;
      S.paused = false;
      schedule();
    }
  }

  function schedule() {
    if (S.finished || S.revealed || S.paused) return;
    if (!S.raf) S.raf = requestAnimationFrame(tick);
  }

  function tick(now) {
    S.raf = 0;
    if (S.finished || S.revealed || S.paused) return;

    if (!S.started) {
      S.started = true;
      S.startTime = now;
    }

    var t = now - S.startTime - S.pausedTotal;

    try {
      updatePhase(t);
      drawFrame(t);
    } catch (error) {
      if (window.console && console.warn) console.warn('[Geo&Land intro] render', error);
      beginReveal(true);
      return;
    }

    if (t >= CONFIG.timeline.reveal) {
      beginReveal(false);
      return;
    }

    S.raf = requestAnimationFrame(tick);
  }

  function updatePhase(t) {
    var next = t < CONFIG.timeline.lines[0] ? 'land' : (t < CONFIG.timeline.compose[0] ? 'lines' : 'compose');
    if (next === S.phase) return;
    S.phase = next;
    S.overlay.classList.toggle('is-lines', next === 'lines' || next === 'compose');
    S.overlay.classList.toggle('is-composing', next === 'compose');
  }

  function beginReveal(skipped) {
    if (S.revealed) return;
    S.revealed = true;

    if (S.raf) {
      cancelAnimationFrame(S.raf);
      S.raf = 0;
    }

    if (!skipped) {
      measure();
      drawFrame(CONFIG.timeline.reveal);
      S.finalSvg.style.opacity = String(S.contourOpacity);
      S.overlay.classList.add('is-composing');
    } else {
      S.overlay.classList.add('is-skipping');
    }

    S.overlay.classList.add('is-leaving');
    S.overlay.inert = true;
    if (S.skipBtn) {
      S.skipBtn.tabIndex = -1;
      S.skipBtn.setAttribute('aria-hidden', 'true');
    }

    root.classList.add('gl-intro-reveal');

    if (S.siteRoot) {
      S.siteRoot.inert = false;
      if (S.siteRootAria === null) S.siteRoot.removeAttribute('aria-hidden');
      else S.siteRoot.setAttribute('aria-hidden', S.siteRootAria);
    }

    if (!skipped) revealHero();

    focusPage();
    // Keep the invisible, inert overlay around long enough for the real
    // contour opacity transition to finish; this avoids a brightness pop.
    var revealDuration = Math.max(240, CONFIG.timeline.end - CONFIG.timeline.reveal);
    window.setTimeout(cleanup, skipped ? Math.min(revealDuration, 560) : revealDuration);
  }

  function skip() {
    if (S.finished || S.revealed) return;
    beginReveal(true);
  }

  function revealHero() {
    if (!window.Element || !Element.prototype.animate) return;

    // Deliberately short stagger; the intro layer is already fading while
    // these run, so the page is never blank for more than a beat.
    var picks = [
      { el: document.querySelector('.site-nav .brand'), delay: 0 },
      { el: document.querySelector('.site-nav__links'), delay: 35 },
      { el: document.querySelector('.site-nav__cta'), delay: 70 },
      { el: document.querySelector('.lang-switch'), delay: 85 },
      { el: document.querySelector('.theme-toggle'), delay: 100 },
      { el: document.querySelector('.nav-toggle'), delay: 105 },
      { el: document.querySelector('.hero-home__kicker'), delay: 70 },
      { el: document.querySelector('.hero-home h1'), delay: 105 },
      { el: document.querySelector('.hero-home__lead'), delay: 175 },
      { el: document.querySelector('.hero-home__actions'), delay: 235 },
      { el: document.querySelector('.hero-home__coords'), delay: 295 },
      { el: document.querySelector('.hero-figure'), delay: 145 }
    ];

    picks.forEach(function (pick) {
      if (!pick.el) return;
      try {
        var anim = pick.el.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 18px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' }
          ],
          {
            duration: 560,
            delay: pick.delay,
            easing: 'cubic-bezier(.16, 1, .3, 1)',
            fill: 'both'
          }
        );
        S.revealAnims.push(anim);
      } catch (e) { /* noop */ }
    });
  }

  function focusPage() {
    var target = (S.hero && S.hero.querySelector('h1')) || document.querySelector('main h1') || document.getElementById('main');
    if (!target) return;

    try {
      target.setAttribute('tabindex', '-1');
      target.classList.add('gl-intro-focus');
      target.focus({ preventScroll: true });
      target.addEventListener('blur', function () {
        target.removeAttribute('tabindex');
        target.classList.remove('gl-intro-focus');
      }, { once: true });
    } catch (e) {
      try { target.focus(); } catch (ignored) { /* noop */ }
    }
  }

  function cleanup() {
    if (S.finished) return;
    S.finished = true;

    if (S.raf) cancelAnimationFrame(S.raf);
    S.raf = 0;

    S.listeners.forEach(function (off) {
      try { off(); } catch (e) { /* noop */ }
    });
    S.listeners = [];

    if (S.observer) {
      try { S.observer.disconnect(); } catch (e) { /* noop */ }
      S.observer = null;
    }

    if (S.overlay && S.overlay.parentNode) S.overlay.parentNode.removeChild(S.overlay);
    S.overlay = null;
    S.canvas = null;
    S.ctx = null;

    root.classList.remove('gl-intro-running', 'gl-intro-reveal', 'gl-intro-pending');
    root.classList.add('gl-intro-done');
    root.style.removeProperty('--gl-contour-opacity');

    if (S.siteRoot) {
      S.siteRoot.inert = false;
      if (S.siteRootAria === null) S.siteRoot.removeAttribute('aria-hidden');
      else S.siteRoot.setAttribute('aria-hidden', S.siteRootAria);
    }

    S.targetCurves = [];
    S.clonePaths = [];
  }

  function safeAbort(error) {
    try {
      if (window.console && console.warn) console.warn('[Geo&Land intro]', error);
      if (S.overlay && S.overlay.parentNode) S.overlay.parentNode.removeChild(S.overlay);
      root.classList.remove('gl-intro-pending', 'gl-intro-running', 'gl-intro-reveal');
      root.classList.add('gl-intro-done');
      if (S.siteRoot) {
        S.siteRoot.inert = false;
        if (S.siteRootAria === null) S.siteRoot.removeAttribute('aria-hidden');
        else S.siteRoot.setAttribute('aria-hidden', S.siteRootAria);
      }
    } catch (ignored) { /* noop */ }
  }

  /* ======================================================================
     Frame / scene
     ====================================================================== */

  function drawFrame(t) {
    var ctx = S.ctx;
    if (!ctx) return;

    var T = CONFIG.timeline;
    var linesP = clamp((t - T.lines[0]) / (T.lines[1] - T.lines[0]), 0, 1);
    var morphP = clamp((t - T.morph[0]) / (T.morph[1] - T.morph[0]), 0, 1);
    var morphEase = easeInOutCubic(morphP);
    var composeP = smoothstep(T.compose[0], T.compose[1], t);
    var landP = clamp(t / T.land[1], 0, 1);
    var landEase = easeOutCubic(landP);
    var heightScale = smoothstep(0.03, 0.52, landP);
    var landFade = 1 - smoothstep(T.land[1] - 90, T.land[1] + 720, t);
    var lineFade = 1 - smoothstep(T.lines[1] - 420, T.lines[1] + 160, t);
    var lightStart = T.morph[0] + (T.morph[1] - T.morph[0]) * 0.18;

    S.overlay.classList.toggle('is-lines', t >= T.lines[0]);
    S.overlay.classList.toggle('is-light', t >= lightStart);
    S.overlay.classList.toggle('is-composing', t >= T.compose[0]);

    ctx.setTransform(S.DPR, 0, 0, S.DPR, 0, 0);
    ctx.clearRect(0, 0, S.W, S.H);

    if (CONFIG.land.enabled && landFade > 0.001) {
      drawLand(t, {
        landP: landP,
        landEase: landEase,
        heightScale: heightScale,
        vanish: landFade,
        lineFade: lineFade
      });
    }

    if (t >= T.lines[0] - 90) {
      drawMountain(t, {
        linesP: linesP,
        morphP: morphP,
        morphEase: morphEase,
        composeP: composeP
      });
    }

    if (S.finalSvg) {
      S.finalSvg.style.opacity = (S.contourOpacity * composeP).toFixed(3);
    }
  }

  /* ======================================================================
     Phase 1 — the land block
     ====================================================================== */

  function terrainHeight(x, z) {
    var edgeX = smoothstep(0, 1.05, WORLD.w / 2 - Math.abs(x));
    var edgeZ = smoothstep(0, 0.95, WORLD.d / 2 - Math.abs(z));
    var h1 = 0.95 * Math.exp(-(
      Math.pow((x + 2.65) / 3.15, 2) +
      Math.pow((z - 0.35) / 2.7, 2)
    ));
    var h2 = 0.46 * Math.exp(-(
      Math.pow((x - 3.35) / 3.0, 2) +
      Math.pow((z + 1.95) / 2.15, 2)
    ));
    return (h1 + h2) * edgeX * edgeZ;
  }

  function drawLand(t, state) {
    var ctx = S.ctx;
    var landP = state.landP;
    var unit = S.unit * (0.86 + 0.14 * state.landEase);
    var yawStart = -0.45;
    var yaw = yawStart + (CONFIG.land.rotationDegrees * Math.PI / 180) * easeInOutCubic(landP);
    var rise = 1 - easeOutCubic(clamp(t / 1700, 0, 1));

    S.cam = {
      unit: unit,
      ox: S.W / 2,
      oy: S.H * 0.48 + rise * 46,
      yaw: yaw,
      yawStart: yawStart
    };

    S.currentHeightScale = state.heightScale;

    ctx.save();
    ctx.globalAlpha = state.vanish;

    drawDropShadow(ctx, unit);
    drawDatum(ctx, unit);
    drawBlockSides(ctx, state);
    drawTerrainTop(ctx, state);
    drawSurfaceContours(ctx, state);
    drawParcelGrid(ctx, state);
    drawVineyard(ctx, state, t);
    drawSiteObjects(ctx, state, t);
    drawTripod(ctx, state, t);
    drawDrone(ctx, state, t);
    drawGroundMarkers(ctx, state);

    ctx.restore();
  }

  function project(x, y, z) {
    var cam = S.cam;
    var cos = Math.cos(cam.yaw);
    var sin = Math.sin(cam.yaw);
    var rx = x * cos + z * sin;
    var rz = -x * sin + z * cos;
    var isoX = 0.8660254;
    var isoY = 0.5;
    return {
      x: cam.ox + (rx - rz) * isoX * cam.unit,
      y: cam.oy + (rx + rz) * isoY * cam.unit - y * cam.unit,
      depth: rx + rz
    };
  }

  function drawDropShadow(ctx, unit) {
    var bottom = project(0, WORLD.base, 0);
    var radius = unit * 5.6;
    if (!S.shadowSprite) {
      S.shadowSprite = document.createElement('canvas');
      S.shadowSprite.width = 256;
      S.shadowSprite.height = 128;
      var sctx = S.shadowSprite.getContext('2d');
      var gradient = sctx.createRadialGradient(128, 64, 0, 128, 64, 124);
      gradient.addColorStop(0, 'rgba(4, 10, 13, 0.55)');
      gradient.addColorStop(0.55, 'rgba(4, 10, 13, 0.24)');
      gradient.addColorStop(1, 'rgba(4, 10, 13, 0)');
      sctx.fillStyle = gradient;
      sctx.fillRect(0, 0, 256, 128);
    }
    ctx.drawImage(S.shadowSprite, bottom.x - radius, bottom.y - radius * 0.18, radius * 2, radius * 0.82);
  }

  function drawDatum(ctx, unit) {
    var bottom = project(0, WORLD.base, 0);
    var y2 = bottom.y + Math.max(44, unit * 1.6);

    ctx.save();
    ctx.strokeStyle = rgba(S.sage, 0.22);
    ctx.lineWidth = 0.7;
    ctx.setLineDash([2, 5]);
    ctx.beginPath();
    ctx.moveTo(bottom.x, bottom.y + 8);
    ctx.lineTo(bottom.x, y2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.moveTo(bottom.x - 7, y2);
    ctx.lineTo(bottom.x + 7, y2);
    ctx.stroke();

    if (S.unit > 25) {
      ctx.fillStyle = rgba(S.sage, 0.5);
      ctx.font = '500 8px "IBM Plex Mono", Consolas, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('DATUM ±0.00', bottom.x + 12, y2 + 3);
    }
    ctx.restore();
  }

  function drawBlockSides(ctx, state) {
    var hw = WORLD.w / 2;
    var hd = WORLD.d / 2;
    var faces = [
      { corners: [[-hw, 0, hd], [hw, 0, hd], [hw, WORLD.base, hd], [-hw, WORLD.base, hd]], tone: 1 },
      { corners: [[hw, 0, -hd], [hw, 0, hd], [hw, WORLD.base, hd], [hw, WORLD.base, -hd]], tone: 0.72 },
      { corners: [[hw, 0, -hd], [-hw, 0, -hd], [-hw, WORLD.base, -hd], [hw, WORLD.base, -hd]], tone: 0.45 },
      { corners: [[-hw, 0, -hd], [-hw, 0, hd], [-hw, WORLD.base, hd], [-hw, WORLD.base, -hd]], tone: 0.6 }
    ];

    var projected = faces.map(function (face) {
      var pts = face.corners.map(function (c) { return project(c[0], c[1], c[2]); });
      var depth = pts.reduce(function (sum, p) { return sum + p.depth; }, 0) / pts.length;
      return { pts: pts, tone: face.tone, depth: depth, corners: face.corners };
    }).sort(function (a, b) { return a.depth - b.depth; });

    var front = projected[projected.length - 1];

    projected.forEach(function (face) {
      var fill = mixColor(S.ink, S.ink2, 0.38 + face.tone * 0.5);
      ctx.beginPath();
      face.pts.forEach(function (p, i) {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.closePath();
      ctx.fillStyle = css(fill);
      ctx.fill();
      ctx.strokeStyle = rgba(S.sage, 0.18);
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Strata / core-sample tick lines on the vertical faces.
      ctx.save();
      ctx.strokeStyle = rgba(S.sage, 0.075);
      ctx.lineWidth = 0.6;
      for (var line = 1; line < 6; line++) {
        var a = lerpPoint3(face.corners[0], face.corners[1], line / 6);
        var pTop = project(a[0], a[1], a[2]);
        var pBottom = project(a[0], WORLD.base, a[2]);
        ctx.beginPath();
        ctx.moveTo(pTop.x, pTop.y);
        ctx.lineTo(pBottom.x, pBottom.y);
        ctx.stroke();
      }
      [-0.42, -0.92, -1.3].forEach(function (y) {
        var left = project(face.corners[0][0], y, face.corners[0][2]);
        var right = project(face.corners[1][0], y, face.corners[1][2]);
        ctx.beginPath();
        ctx.moveTo(left.x, left.y);
        ctx.lineTo(right.x, right.y);
        ctx.stroke();
      });
      ctx.restore();
    });

    // Orange datum edge along the front-most bottom edge.
    if (front) {
      var p0 = project(front.corners[3][0], front.corners[3][1], front.corners[3][2]);
      var p1 = project(front.corners[2][0], front.corners[2][1], front.corners[2][2]);
      ctx.save();
      ctx.strokeStyle = rgba(S.orange, 0.75);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();

      for (var k = 1; k < 7; k++) {
        var t = k / 7;
        var tx = lerp(p0.x, p1.x, t);
        var ty = lerp(p0.y, p1.y, t);
        ctx.beginPath();
        ctx.moveTo(tx - 1.5, ty);
        ctx.lineTo(tx + 1.5, ty + 2.5);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Top edge.
    var topCorners = [
      project(-hw, 0, hd),
      project(hw, 0, hd),
      project(hw, 0, -hd),
      project(-hw, 0, -hd)
    ];
    ctx.beginPath();
    topCorners.forEach(function (p, i) {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.strokeStyle = rgba(S.sage, 0.36);
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function drawTerrainTop(ctx, state) {
    var NX = S.compact ? 8 : CONFIG.land.terrainSegmentsX;
    var NZ = S.compact ? 6 : CONFIG.land.terrainSegmentsZ;
    var hw = WORLD.w / 2;
    var hd = WORLD.d / 2;
    var dx = WORLD.w / NX;
    var dz = WORLD.d / NZ;

    for (var ix = 0; ix < NX; ix++) {
      for (var iz = 0; iz < NZ; iz++) {
        var x0 = -hw + ix * dx;
        var z0 = -hd + iz * dz;
        var h00 = terrainHeight(x0, z0) * state.heightScale;
        var h10 = terrainHeight(x0 + dx, z0) * state.heightScale;
        var h11 = terrainHeight(x0 + dx, z0 + dz) * state.heightScale;
        var h01 = terrainHeight(x0, z0 + dz) * state.heightScale;

        var nx = -(h10 - h00) / dx;
        var nz = -(h01 - h00) / dz;
        var nLength = Math.sqrt(nx * nx + 1 + nz * nz);
        var luminance = 0.58 + 0.42 * clamp((nx * -0.38 + nz * 0.28 + 0.86) / nLength, 0, 1);

        var p1 = project(x0, h00, z0);
        var p2 = project(x0 + dx, h10, z0);
        var p3 = project(x0 + dx, h11, z0 + dz);
        var p4 = project(x0, h01, z0 + dz);

        var fill = mixColor(S.ink2, S.ink3, luminance);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.lineTo(p4.x, p4.y);
        ctx.closePath();
        ctx.fillStyle = css(fill);
        ctx.fill();
        if (!S.compact) {
          ctx.strokeStyle = css(fill);
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Elevation mesh — sparse survey grid.
    var meshStep = S.compact ? 3 : 2;
    ctx.save();
    ctx.strokeStyle = rgba(S.sage, 0.14);
    ctx.lineWidth = 0.7;
    for (var gx = 0; gx <= NX; gx += meshStep) {
      ctx.beginPath();
      for (var gz = 0; gz <= NZ; gz++) {
        var x = -hw + gx * dx;
        var z = -hd + gz * dz;
        var p = project(x, terrainHeight(x, z) * state.heightScale + 0.004, z);
        if (gz === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    for (var gz2 = 0; gz2 <= NZ; gz2 += meshStep) {
      ctx.beginPath();
      for (var gx2 = 0; gx2 <= NX; gx2++) {
        var x2 = -hw + gx2 * dx;
        var z2 = -hd + gz2 * dz;
        var p2 = project(x2, terrainHeight(x2, z2) * state.heightScale + 0.004, z2);
        if (gx2 === 0) ctx.moveTo(p2.x, p2.y);
        else ctx.lineTo(p2.x, p2.y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSurfaceContours(ctx, state) {
    if (S.compact || state.heightScale < 0.55) return;
    var alpha = smoothstep(0.55, 0.95, state.heightScale) * state.lineFade * 0.29;
    if (alpha <= 0.002) return;

    ctx.save();
    ctx.strokeStyle = rgba(S.sage, alpha);
    ctx.lineWidth = S.compact ? 0.65 : 0.75;

    S.surfaceContours.forEach(function (contour, index) {
      if (S.compact && index % 2 !== 0) return;
      ctx.globalAlpha = index % 2 === 0 ? 1 : 0.72;
      ctx.beginPath();
      contour.segments.forEach(function (segment) {
        var p1 = project(segment[0], contour.level * state.heightScale + 0.012, segment[1]);
        var p2 = project(segment[2], contour.level * state.heightScale + 0.012, segment[3]);
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
      });
      ctx.stroke();
    });

    ctx.restore();
  }

  function drawParcelGrid(ctx, state) {
    var areas = [
      { x0: -4.75, z0: -3.75, x1: -1.15, z1: -1.15, cols: 3, rows: 2, accent: 1 },
      { x0: 1.25, z0: 2.25, x1: 4.35, z1: 3.95, cols: 2, rows: 1, accent: -1 }
    ];

    ctx.save();
    areas.forEach(function (area) {
      for (var c = 0; c <= area.cols; c++) {
        var x = lerp(area.x0, area.x1, c / area.cols);
        drawGroundLine(ctx, x, area.z0, x, area.z1, 0.012, rgba(S.sage, 0.30), 0.7);
      }
      for (var r = 0; r <= area.rows; r++) {
        var z = lerp(area.z0, area.z1, r / area.rows);
        drawGroundLine(ctx, area.x0, z, area.x1, z, 0.012, rgba(S.sage, 0.30), 0.7);
      }

      // Survey pegs at parcel corners.
      for (var c2 = 0; c2 <= area.cols; c2++) {
        for (var r2 = 0; r2 <= area.rows; r2++) {
          var px = lerp(area.x0, area.x1, c2 / area.cols);
          var pz = lerp(area.z0, area.z1, r2 / area.rows);
          var base = project(px, terrainHeight(px, pz) * state.heightScale, pz);
          var top = project(px, terrainHeight(px, pz) * state.heightScale + 0.25, pz);
          ctx.strokeStyle = rgba(S.sage, 0.42);
          ctx.beginPath();
          ctx.moveTo(base.x, base.y);
          ctx.lineTo(top.x, top.y);
          ctx.stroke();
          ctx.fillStyle = rgba(S.orange, 0.7);
          ctx.beginPath();
          ctx.arc(top.x, top.y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (area.accent >= 0) {
        var cellW = (area.x1 - area.x0) / area.cols;
        var cellD = (area.z1 - area.z0) / area.rows;
        var ax0 = area.x0 + cellW * (area.accent % area.cols);
        var az0 = area.z0;
        drawGroundLine(ctx, ax0, az0, ax0 + cellW, az0, 0.018, rgba(S.orange, 0.7), 1, [3, 3]);
        drawGroundLine(ctx, ax0 + cellW, az0, ax0 + cellW, az0 + cellD, 0.018, rgba(S.orange, 0.7), 1, [3, 3]);
        drawGroundLine(ctx, ax0 + cellW, az0 + cellD, ax0, az0 + cellD, 0.018, rgba(S.orange, 0.7), 1, [3, 3]);
        drawGroundLine(ctx, ax0, az0 + cellD, ax0, az0, 0.018, rgba(S.orange, 0.7), 1, [3, 3]);
      }
    });
    ctx.restore();
  }

  function drawGroundLine(ctx, x1, z1, x2, z2, lift, stroke, width, dash) {
    var steps = 8;
    ctx.save();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var x = lerp(x1, x2, t);
      var z = lerp(z1, z2, t);
      var p = project(x, terrainHeight(x, z) * S.currentHeightScale + lift, z);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.restore();
  }

  // drawGroundLine uses this to follow the rising land without threading
  // heightScale through every call site.
  S.currentHeightScale = 1;

  function drawVineyard(ctx, state, t) {
    var rows = Math.max(0, S.compact ? Math.min(CONFIG.land.vineyardRows, 5) : CONFIG.land.vineyardRows);
    if (!rows) return;

    S.currentHeightScale = state.heightScale;

    var reveal = smoothstep(0.3, 0.85, state.landP);
    if (reveal <= 0) return;

    ctx.save();
    ctx.strokeStyle = rgba(S.green2, 0.9 * reveal);
    ctx.lineWidth = 1.15;

    for (var row = 0; row < rows; row++) {
      var z = -3.2 + row * 0.72;
      var x0 = 1.25;
      var x1 = 4.95;
      ctx.beginPath();
      var steps = 14;
      for (var i = 0; i <= steps; i++) {
        var x = lerp(x0, x1, i / steps);
        var p = project(x, terrainHeight(x, z) * state.heightScale + 0.055, z);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      // Posts + low vine blocks.
      ctx.strokeStyle = rgba(S.sage, 0.32 * reveal);
      ctx.lineWidth = 0.65;
      var postCount = S.compact ? 4 : 6;
      for (var post = 0; post <= postCount; post++) {
        var px = lerp(x0, x1, post / postCount);
        var ground = terrainHeight(px, z) * state.heightScale;
        var a = project(px, ground + 0.055, z);
        var b = project(px, ground + 0.27, z);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.strokeStyle = rgba(S.green2, 0.9 * reveal);
      ctx.lineWidth = 1.15;
    }
    ctx.restore();
  }

  function drawSiteObjects(ctx, state, t) {
    var objects = [];

    // Buildings — x, z, w, d, h, rotation.
    var buildingDefs = [
      { x: -2.55, z: 1.45, w: 1.75, d: 1.35, h: 1.05, rot: 0.10, accent: true },
      { x: -0.55, z: 2.25, w: 1.25, d: 1.18, h: 0.82, rot: -0.13, accent: false },
      { x: -1.35, z: -0.10, w: 1.20, d: 1.55, h: 1.48, rot: 0.20, accent: false },
      { x: 0.90, z: 0.45, w: 1.55, d: 1.02, h: 0.92, rot: -0.16, accent: false },
      { x: 0.10, z: -2.15, w: 1.18, d: 1.10, h: 0.72, rot: 0.34, accent: false }
    ];
    var buildingCount = Math.min(S.compact ? 4 : CONFIG.land.buildings, buildingDefs.length);

    for (var i = 0; i < buildingCount; i++) {
      var b = buildingDefs[i];
      var center = project(b.x, 0.6, b.z);
      objects.push({ depth: center.depth, draw: makeBuildingDrawer(b, i, state, t) });
    }

    var treeDefs = [
      { x: -4.35, z: -2.55, h: 1.7 },
      { x: -3.55, z: 3.45, h: 2.0 },
      { x: -2.95, z: -0.35, h: 1.35 },
      { x: -0.95, z: 3.6, h: 1.55 },
      { x: 1.55, z: 3.55, h: 1.45 },
      { x: 3.35, z: 2.05, h: 1.8 },
      { x: 4.35, z: 0.35, h: 1.5 },
      { x: 2.55, z: -3.45, h: 2.05 },
      { x: -0.25, z: -3.65, h: 1.6 }
    ];
    var treeCount = Math.min(S.compact ? 4 : CONFIG.land.trees, treeDefs.length);
    for (var j = 0; j < treeCount; j++) {
      var tree = treeDefs[j];
      var p = project(tree.x, 0.8, tree.z);
      objects.push({ depth: p.depth, draw: makeTreeDrawer(tree, j, state, t) });
    }

    objects.sort(function (a, b) { return a.depth - b.depth; });
    objects.forEach(function (object) { object.draw(ctx); });
  }

  function makeBuildingDrawer(b, index, state, t) {
    return function (ctx) {
      var build = smoothstep(0.22 + index * 0.055, 0.72 + index * 0.03, state.landP);
      if (build <= 0) return;

      var ground = terrainHeight(b.x, b.z) * state.heightScale;
      var height = b.h * easeOutCubic(build);
      var halfW = b.w / 2;
      var halfD = b.d / 2;
      var rot = b.rot;
      var cos = Math.cos(rot);
      var sin = Math.sin(rot);

      function local(lx, lz, y) {
        return [
          b.x + lx * cos - lz * sin,
          ground + y,
          b.z + lx * sin + lz * cos
        ];
      }

      var corners = [
        local(-halfW, -halfD, 0),
        local(halfW, -halfD, 0),
        local(halfW, halfD, 0),
        local(-halfW, halfD, 0)
      ];
      var top = corners.map(function (c) { return [c[0], c[1] + height, c[2]]; });
      var projectedBottom = corners.map(function (c) { return project(c[0], c[1], c[2]); });
      var projectedTop = top.map(function (c) { return project(c[0], c[1], c[2]); });
      var ridgeA = local(-halfW, 0, height + 0.24 * height);
      var ridgeB = local(halfW, 0, height + 0.24 * height);
      var ra = project(ridgeA[0], ridgeA[1], ridgeA[2]);
      var rb = project(ridgeB[0], ridgeB[1], ridgeB[2]);

      // Foundation shadow.
      ctx.fillStyle = 'rgba(5, 12, 15, 0.45)';
      ctx.beginPath();
      projectedBottom.forEach(function (p, i) {
        if (i === 0) ctx.moveTo(p.x, p.y + 1.5);
        else ctx.lineTo(p.x, p.y + 1.5);
      });
      ctx.closePath();
      ctx.fill();

      // Walls.
      var sides = [0, 1, 2, 3].map(function (i) {
        var a = i;
        var c = (i + 1) % 4;
        var depth = (projectedBottom[a].depth + projectedBottom[c].depth) / 2;
        return { a: a, c: c, depth: depth };
      }).sort(function (a, b2) { return a.depth - b2.depth; });

      sides.forEach(function (side, sideIndex) {
        var a = side.a;
        var c = side.c;
        var shade = 0.35 + sideIndex * 0.07;
        var fill = mixColor(S.ink2, S.ink3, shade);

        ctx.beginPath();
        ctx.moveTo(projectedBottom[a].x, projectedBottom[a].y);
        ctx.lineTo(projectedBottom[c].x, projectedBottom[c].y);
        ctx.lineTo(projectedTop[c].x, projectedTop[c].y);
        ctx.lineTo(projectedTop[a].x, projectedTop[a].y);
        ctx.closePath();
        ctx.fillStyle = css(fill);
        ctx.fill();
        ctx.strokeStyle = rgba(S.sage, 0.38);
        ctx.lineWidth = 0.65;
        ctx.stroke();
      });

      // Gable roof.
      var roofA = local(-halfW, -halfD, height);
      var roofB = local(halfW, -halfD, height);
      var roofC = local(halfW, halfD, height);
      var roofD = local(-halfW, halfD, height);
      var pA = project(roofA[0], roofA[1], roofA[2]);
      var pB = project(roofB[0], roofB[1], roofB[2]);
      var pC = project(roofC[0], roofC[1], roofC[2]);
      var pD = project(roofD[0], roofD[1], roofD[2]);

      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(ra.x, ra.y);
      ctx.lineTo(rb.x, rb.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.closePath();
      ctx.fillStyle = css(mixColor(S.ink3, S.sage, 0.10));
      ctx.fill();
      ctx.strokeStyle = rgba(S.sage, 0.46);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(pC.x, pC.y);
      ctx.lineTo(rb.x, rb.y);
      ctx.lineTo(ra.x, ra.y);
      ctx.lineTo(pD.x, pD.y);
      ctx.closePath();
      ctx.fillStyle = css(mixColor(S.ink2, S.ink3, 0.55));
      ctx.fill();
      ctx.strokeStyle = rgba(S.sage, 0.30);
      ctx.stroke();

      // Gable ends (triangles at each short end of the roof).
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pD.x, pD.y);
      ctx.lineTo(ra.x, ra.y);
      ctx.closePath();
      ctx.fillStyle = css(mixColor(S.ink2, S.ink3, 0.22));
      ctx.fill();
      ctx.strokeStyle = rgba(S.sage, 0.24);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(pB.x, pB.y);
      ctx.lineTo(pC.x, pC.y);
      ctx.lineTo(rb.x, rb.y);
      ctx.closePath();
      ctx.fillStyle = css(mixColor(S.ink3, S.sage, 0.05));
      ctx.fill();
      ctx.strokeStyle = rgba(S.sage, 0.24);
      ctx.stroke();

      // Orange eave accent on one building.
      if (b.accent) {
        ctx.strokeStyle = rgba(S.orange, 0.9);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pA.x, pA.y);
        ctx.lineTo(pB.x, pB.y);
        ctx.stroke();
      }

      // A single lit survey window line per building.
      var front = sides[sides.length - 1];
      var x1 = projectedTop[front.a].x;
      var y1 = projectedTop[front.a].y;
      var x2 = projectedTop[front.c].x;
      var y2 = projectedTop[front.c].y;
      ctx.strokeStyle = rgba(b.accent ? S.orange : S.paper, 0.52);
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(lerp(x1, x2, 0.24), lerp(y1, y2, 0.24) + height * 0.7);
      ctx.lineTo(lerp(x1, x2, 0.70), lerp(y1, y2, 0.70) + height * 0.7);
      ctx.stroke();

      // Radio mast on the tallest building.
      if (index === 2 && height > 0.8) {
        var mastBase = project(b.x, ground + height + 0.23, b.z);
        ctx.strokeStyle = rgba(S.sage, 0.6);
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(mastBase.x, mastBase.y);
        ctx.lineTo(mastBase.x, mastBase.y - S.unit * 0.55);
        ctx.stroke();
        ctx.fillStyle = rgba(S.orange, 0.6 + 0.4 * Math.sin(t * 0.006));
        ctx.beginPath();
        ctx.arc(mastBase.x, mastBase.y - S.unit * 0.55, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };
  }

  function makeTreeDrawer(tree, index, state, t) {
    return function (ctx) {
      var rise = smoothstep(0.26 + index * 0.025, 0.7 + index * 0.02, state.landP);
      if (rise <= 0) return;

      var ground = terrainHeight(tree.x, tree.z) * state.heightScale;
      var height = tree.h * easeOutCubic(rise);
      var trunkTop = project(tree.x, ground + height * 0.30, tree.z);
      var base = project(tree.x, ground, tree.z);

      ctx.strokeStyle = rgba(S.sage, 0.42);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(base.x, base.y);
      ctx.lineTo(trunkTop.x, trunkTop.y);
      ctx.stroke();

      // A faceted low-poly crown rather than a stack of cones: irregular
      // broadleaf volumes keep the diorama technical instead of cartoonish.
      var sides = S.compact ? 4 : 5;
      var rings = S.compact
        ? [
            { y: 0.24, r: 0.30 },
            { y: 0.46, r: 0.49 },
            { y: 0.70, r: 0.36 },
            { y: 0.88, r: 0.13 }
          ]
        : [
            { y: 0.24, r: 0.30 },
            { y: 0.42, r: 0.48 },
            { y: 0.60, r: 0.46 },
            { y: 0.76, r: 0.31 },
            { y: 0.88, r: 0.13 }
          ];
      var phase = (index % 5) * 0.42;
      var ringPoints = rings.map(function (ring) {
        var out = [];
        for (var i = 0; i < sides; i++) {
          var angle = (i / sides) * Math.PI * 2 + phase;
          out.push(project(
            tree.x + Math.cos(angle) * ring.r,
            ground + height * ring.y,
            tree.z + Math.sin(angle) * ring.r
          ));
        }
        return out;
      });
      var apex = project(tree.x, ground + height, tree.z);
      var faces = [];

      for (var layer = 0; layer < ringPoints.length - 1; layer++) {
        var lower = ringPoints[layer];
        var upper = ringPoints[layer + 1];
        for (var f = 0; f < sides; f++) {
          var a = lower[f];
          var b = lower[(f + 1) % sides];
          var c = upper[(f + 1) % sides];
          var d = upper[f];
          faces.push({
            points: [a, b, c, d],
            depth: (a.depth + b.depth + c.depth + d.depth) / 4,
            tone: 0.58 + layer * 0.035 + (f / sides) * 0.09
          });
        }
      }

      var top = ringPoints[ringPoints.length - 1];
      for (var cap = 0; cap < sides; cap++) {
        var p1 = top[cap];
        var p2 = top[(cap + 1) % sides];
        faces.push({
          points: [p1, p2, apex],
          depth: (p1.depth + p2.depth + apex.depth) / 3,
          tone: 0.76 + (cap / sides) * 0.08
        });
      }

      faces.sort(function (a, b) { return a.depth - b.depth; });

      faces.forEach(function (face) {
        ctx.beginPath();
        face.points.forEach(function (p, i) {
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
        ctx.fillStyle = css(mixColor(S.ink2, S.green, face.tone));
        ctx.fill();
        ctx.strokeStyle = rgba(S.sage, 0.22);
        ctx.lineWidth = 0.55;
        ctx.stroke();
      });
    };
  }

  function drawTripod(ctx, state, t) {
    if (!CONFIG.land.tripod) return;
    var build = smoothstep(0.38, 0.9, state.landP);
    if (build <= 0) return;

    var x = 3.85;
    var z = 3.75;
    var ground = terrainHeight(x, z) * state.heightScale;
    var apexY = ground + 1.5 * easeOutCubic(build);
    var apex = project(x, apexY, z);
    var feet = [];

    for (var i = 0; i < 3; i++) {
      var angle = (i / 3) * Math.PI * 2 + 0.5;
      var fx = x + Math.cos(angle) * 0.72;
      var fz = z + Math.sin(angle) * 0.72;
      feet.push({
        world: [fx, terrainHeight(fx, fz) * state.heightScale, fz],
        screen: project(fx, terrainHeight(fx, fz) * state.heightScale, fz)
      });
    }

    ctx.save();
    ctx.strokeStyle = rgba(S.paper, 0.78);
    ctx.lineWidth = 1.15;
    feet.forEach(function (foot) {
      ctx.beginPath();
      ctx.moveTo(apex.x, apex.y);
      ctx.lineTo(foot.screen.x, foot.screen.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(foot.screen.x - 3, foot.screen.y);
      ctx.lineTo(foot.screen.x + 3, foot.screen.y);
      ctx.stroke();
    });

    // Cross-braces.
    ctx.strokeStyle = rgba(S.sage, 0.3);
    ctx.lineWidth = 0.65;
    for (var f = 0; f < feet.length; f++) {
      var a = feet[f].screen;
      var b = feet[(f + 1) % feet.length].screen;
      ctx.beginPath();
      ctx.moveTo(lerp(apex.x, a.x, 0.52), lerp(apex.y, a.y, 0.52));
      ctx.lineTo(lerp(apex.x, b.x, 0.52), lerp(apex.y, b.y, 0.52));
      ctx.stroke();
    }

    // Instrument head.
    var head = Math.max(4, S.unit * 0.12);
    ctx.fillStyle = css(mixColor(S.ink2, S.ink3, 0.7));
    ctx.strokeStyle = rgba(S.paper, 0.9);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.rect(apex.x - head, apex.y - head * 0.8, head * 2, head * 1.4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = rgba(S.orange, 0.95);
    ctx.beginPath();
    ctx.arc(apex.x, apex.y, 2.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = rgba(S.orange, 0.9);
    ctx.beginPath();
    ctx.moveTo(apex.x, apex.y);
    ctx.lineTo(apex.x - S.unit * 0.58, apex.y + S.unit * 0.12);
    ctx.stroke();

    // Measurement ray to a target on the block.
    var targetWorld = [-2.0, terrainHeight(-2.0, -1.9) * state.heightScale, -1.9];
    var target = project(targetWorld[0], targetWorld[1] + 0.05, targetWorld[2]);
    ctx.setLineDash([3, 5]);
    ctx.strokeStyle = rgba(S.orange, 0.34);
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(apex.x, apex.y);
    ctx.lineTo(target.x, target.y);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = rgba(S.orange, 0.66);
    ctx.beginPath();
    ctx.moveTo(target.x - 5, target.y);
    ctx.lineTo(target.x + 5, target.y);
    ctx.moveTo(target.x, target.y - 5);
    ctx.lineTo(target.x, target.y + 5);
    ctx.stroke();

    ctx.restore();
  }

  function drawDrone(ctx, state, t) {
    if (!CONFIG.land.drone) return;
    var build = smoothstep(0.48, 0.92, state.landP);
    if (build <= 0) return;

    var angle = 1.9 + t * 0.00034;
    var radius = 5.7;
    var bob = Math.sin(t * 0.0022) * 0.18;
    var y = 4.1 + bob;
    var x = Math.cos(angle) * radius;
    var z = Math.sin(angle) * radius;

    // Dashed flight orbit.
    ctx.save();
    ctx.strokeStyle = rgba(S.sage, 0.12 * build);
    ctx.lineWidth = 0.65;
    ctx.setLineDash([3, 7]);
    ctx.beginPath();
    var orbitSteps = S.compact ? 32 : 48;
    for (var i = 0; i <= orbitSteps; i++) {
      var a = (i / orbitSteps) * Math.PI * 2;
      var p = project(Math.cos(a) * radius, y, Math.sin(a) * radius);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    var pos = project(x, y, z);
    var size = clamp(S.unit * 0.22, 5.5, 12);
    var rotorPhase = t * 0.045;

    ctx.translate(pos.x, pos.y);
    ctx.globalAlpha = state.vanish * build;
    ctx.strokeStyle = rgba(S.paper, 0.7);
    ctx.fillStyle = css(mixColor(S.ink2, S.ink3, 0.75));
    ctx.lineWidth = 1;

    // Arms and rotors.
    for (var r = 0; r < 4; r++) {
      var ax = Math.cos(r * Math.PI / 2 + Math.PI / 4) * size * 1.45;
      var ay = Math.sin(r * Math.PI / 2 + Math.PI / 4) * size * 0.8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(ax, ay);
      ctx.stroke();

      ctx.save();
      ctx.translate(ax, ay);
      ctx.strokeStyle = rgba(S.sage, 0.55);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.72, size * 0.28, rotorPhase + r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Body.
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.48);
    ctx.lineTo(size * 0.62, 0);
    ctx.lineTo(0, size * 0.5);
    ctx.lineTo(-size * 0.62, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Camera + status light.
    ctx.fillStyle = rgba(S.orange, 0.95);
    ctx.beginPath();
    ctx.arc(0, size * 0.14, 1.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawGroundMarkers(ctx, state) {
    if (S.unit < 24) return;
    var points = [
      { x: -3.8, z: -0.55, label: 'GCP 01' },
      { x: 2.7, z: 1.2, label: 'GCP 02' }
    ];

    ctx.save();
    ctx.font = '500 8px "IBM Plex Mono", Consolas, monospace';
    ctx.textAlign = 'left';
    points.forEach(function (point) {
      var y = terrainHeight(point.x, point.z) * state.heightScale;
      var p = project(point.x, y + 0.03, point.z);
      var top = project(point.x, y + 0.42, point.z);
      ctx.strokeStyle = rgba(S.orange, 0.72);
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(p.x - 4, p.y);
      ctx.lineTo(p.x + 4, p.y);
      ctx.moveTo(p.x, p.y - 4);
      ctx.lineTo(p.x, p.y + 4);
      ctx.stroke();
      ctx.strokeStyle = rgba(S.sage, 0.38);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(top.x, top.y);
      ctx.stroke();
      ctx.fillStyle = rgba(S.sage, 0.7);
      ctx.fillText(point.label, top.x + 4, top.y + 3);
    });
    ctx.restore();
  }

  /* ======================================================================
     Phase 2/3 — contour mountain + morph
     ====================================================================== */

  function mountainScreenPoints(ring, flat, grow, parallaxX, parallaxY) {
    var baseRadius = Math.min(S.W, S.H) * CONFIG.mountain.radius;
    var lift = Math.min(S.W, S.H) * CONFIG.mountain.lift;
    var cx = S.W / 2 + parallaxX;
    var cy = S.H * 0.475 + parallaxY;
    var points = [];

    for (var i = 0; i < ring.points.length; i++) {
      var point = ring.points[i];
      points.push([
        cx + point.x * baseRadius * grow + ring.h * parallaxX * 0.35,
        cy + point.y * baseRadius * grow - ring.h * lift * flat * grow + ring.h * parallaxY * 0.35
      ]);
    }
    return points;
  }

  function drawMountain(t, state) {
    var ctx = S.ctx;
    var mp = state.linesP;
    var me = state.morphEase;
    var morph = state.morphP;
    var baseRadius = Math.min(S.W, S.H) * CONFIG.mountain.radius;
    var lift = Math.min(S.W, S.H) * CONFIG.mountain.lift;
    var cx = S.W / 2 + Math.sin(t * 0.00045) * 2.5;
    var cy = S.H * 0.475 + Math.cos(t * 0.00038) * 1.5;

    // Reveal stagger, bottom rings first.
    var count = S.mountain.length;
    ctx.save();

    // Central lift axis.
    if (mp > 0.62 && me < 0.8) {
      var axisAlpha = smoothstep(0.62, 0.92, mp) * (1 - smoothstep(0.18, 0.55, me)) * 0.22;
      ctx.strokeStyle = rgba(S.sage, axisAlpha);
      ctx.lineWidth = 0.6;
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      ctx.moveTo(cx, cy - lift * 1.04);
      ctx.lineTo(cx, cy + baseRadius * 0.55);
      ctx.stroke();
      ctx.setLineDash([]);

      for (var tick = 1; tick <= 6; tick++) {
        var ty = cy - (tick / 6) * lift * 0.98;
        ctx.beginPath();
        ctx.moveTo(cx - 4, ty);
        ctx.lineTo(cx + 4, ty);
        ctx.stroke();
      }
    }

    S.mountain.forEach(function (ring, index) {
      var appear = smoothstep((index / count) * 0.48, (index / count) * 0.48 + 0.48, mp);
      if (appear <= 0.002) return;

      var grow = 0.82 + 0.18 * easeOutCubic(mp);
      var flat = 1;
      var alpha;
      var color;
      var width;
      var points;
      var isPrimary = S.primarySet[index];

      if (me > 0) flat = 1 - me;

      if (isPrimary && S.targetCurves.length) {
        var pair = null;
        for (var p = 0; p < S.primary.length; p++) {
          if (S.primary[p].ring === index) { pair = S.primary[p]; break; }
        }
        if (pair) {
          var target = S.targetCurves[pair.target];
          var start = mountainScreenPoints(ring, flat, grow, cx - S.W / 2, cy - S.H * 0.475);
          var shifted = [];
          var shift = pair.shift;

          for (var i = 0; i < start.length; i++) {
            var ti = target.points[i];
            var from = linePoint(start, i + shift);
            shifted.push([lerp(from[0], ti[0], me), lerp(from[1], ti[1], me)]);
          }

          points = shifted;
          var baseAlpha = appear * (0.22 + ring.h * 0.46);
          alpha = lerp(baseAlpha, Math.min(0.34, S.contourOpacity + 0.12), me) * (1 - state.composeP);
          color = mixColor(S.sage, target.color, smoothstep(0.55, 1, me));
          width = lerp(index % 5 === 0 ? 1.1 : 0.78, target.width, me);
        }
      }

      if (!points) {
        points = mountainScreenPoints(ring, flat, grow, cx - S.W / 2, cy - S.H * 0.475);
        alpha = appear * (0.16 + ring.h * 0.42);
        if (me > 0) alpha *= 1 - smoothstep(0.02, 0.32, me);
        color = mixColor(S.sage, S.targetStroke, smoothstep(0.55, 1, me) * 0.5);
        width = index % 5 === 0 ? 1.05 : 0.75;
      }

      if (alpha <= 0.002) return;

      ctx.globalAlpha = alpha;
      ctx.strokeStyle = rgba(color, 1);
      ctx.lineWidth = width;
      ctx.beginPath();
      for (var q = 0; q < points.length; q++) {
        if (q === 0) ctx.moveTo(points[q][0], points[q][1]);
        else ctx.lineTo(points[q][0], points[q][1]);
      }
      ctx.stroke();

      // Index contours are slightly brighter.
      if (index % 5 === 0 && me < 0.4) {
        ctx.globalAlpha = alpha * 0.35;
        ctx.lineWidth = width + 1.8;
        ctx.stroke();
      }
    });

    // Summit marker and elevation crosshair.
    if (mp > 0.78) {
      var summitAlpha = smoothstep(0.78, 0.98, mp) * (1 - smoothstep(0.0, 0.28, me)) * 0.9;
      if (summitAlpha > 0.002) {
        var sx = cx;
        var sy = cy - lift;
        ctx.globalAlpha = summitAlpha;
        ctx.strokeStyle = rgba(S.orange, 0.9);
        ctx.lineWidth = 0.9;

        ctx.beginPath();
        ctx.moveTo(sx - 9, sy);
        ctx.lineTo(sx + 9, sy);
        ctx.moveTo(sx, sy - 9);
        ctx.lineTo(sx, sy + 9);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sx, sy, 3.4, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = rgba(S.orange, 0.95);
        ctx.beginPath();
        ctx.arc(sx, sy, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function linePoint(points, index) {
    return points[((index % points.length) + points.length) % points.length];
  }

  /* ======================================================================
     Utilities
     ====================================================================== */

  function isHome() {
    var path = location.pathname.replace(/\/+$/, '') || '/';
    if (path !== '/' && path !== '/index.html') return false;
    if (location.hash && location.hash !== '#') return false;

    // Only the initial document load at "/" runs the intro. A client-side
    // route change to "/" should not flash the overlay over an already-painted page.
    try {
      var nav = window.performance && performance.getEntriesByType
        ? performance.getEntriesByType('navigation')[0]
        : null;
      if (nav && nav.name) {
        var initial = new URL(nav.name).pathname.replace(/\/+$/, '') || '/';
        if (initial !== '/' && initial !== '/index.html') return false;
      }
    } catch (e) { /* noop */ }

    return true;
  }

  function hasPlayed() {
    try {
      return sessionStorage.getItem(CONFIG.sessionKey) === '1';
    } catch (e) {
      return false;
    }
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(min, max, value) {
    if (min === max) return value < min ? 0 : 1;
    var t = clamp((value - min) / (max - min), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function easeOutCubic(t) {
    t = clamp(t, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutCubic(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function lerpPoint3(a, b, t) {
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  }

  function parseColor(input, fallback) {
    var safeFallback = parseColorOnly(fallback) || { r: 10, g: 95, b: 100 };
    var parsed = parseColorOnly(input);
    return parsed || safeFallback;
  }

  function parseColorOnly(input) {
    if (!input) return null;
    if (typeof input !== 'string') return null;

    var hex = input.trim();
    if (hex.charAt(0) === '#') {
      hex = hex.slice(1);
      if (hex.length === 3) {
        hex = hex.charAt(0) + hex.charAt(0) + hex.charAt(1) + hex.charAt(1) + hex.charAt(2) + hex.charAt(2);
      }
      if (hex.length === 6) {
        return {
          r: parseInt(hex.slice(0, 2), 16),
          g: parseInt(hex.slice(2, 4), 16),
          b: parseInt(hex.slice(4, 6), 16)
        };
      }
      return null;
    }

    var match = hex.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)$/i);
    if (!match) return null;
    if (match[4] !== undefined && parseFloat(match[4]) === 0) return null;
    return { r: Math.round(parseFloat(match[1])), g: Math.round(parseFloat(match[2])), b: Math.round(parseFloat(match[3])) };
  }

  function mixColor(a, b, t) {
    t = clamp(t, 0, 1);
    return {
      r: Math.round(lerp(a.r, b.r, t)),
      g: Math.round(lerp(a.g, b.g, t)),
      b: Math.round(lerp(a.b, b.b, t))
    };
  }

  function css(color) {
    if (!color) return 'rgb(0, 0, 0)';
    return 'rgb(' + color.r + ', ' + color.g + ', ' + color.b + ')';
  }

  function rgba(color, alpha) {
    return 'rgba(' + color.r + ', ' + color.g + ', ' + color.b + ', ' + clamp(alpha, 0, 1) + ')';
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();
