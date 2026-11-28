/**
 * BIOLOGIJA 6 — 13 interaktivnih 60fps Canvas simulacija (za svaku lekciju 1-1 .. 5-2)
 */
window.FormulaAnimations = (function () {
  var _anims = {};

  function setupCanvas(canvas, w, h) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function pill(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
  }

  function txt(ctx, s, x, y, opts) {
    opts = opts || {};
    ctx.font = (opts.bold ? '800 ' : '600 ') + (opts.size || 13) + 'px Nunito, sans-serif';
    ctx.fillStyle = opts.color || '#0f2922';
    ctx.textAlign = opts.align || 'left';
    ctx.textBaseline = opts.base || 'middle';
    ctx.fillText(s, x, y);
  }

  function arrow(ctx, x1, y1, x2, y2, color, lw) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw || 3;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    var a = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 9 * Math.cos(a - 0.45), y2 - 9 * Math.sin(a - 0.45));
    ctx.lineTo(x2 - 9 * Math.cos(a + 0.45), y2 - 9 * Math.sin(a + 0.45));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // ==================== 1-1: VIRTUELNI MIKROSKOP ====================
  _anims['1-1'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Визуелни оглед: Светлосни микроскоп (У = окулар × објектив)</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-sp="onion">🧅 Лук</button>' +
      '<button class="fa-tab" data-sp="cork">🪵 Плута (Хук)</button>' +
      '<button class="fa-tab" data-sp="pond">💧 Бара</button></div></div>' +
      '<div class="fa-controls">' +
        '<label>Окулар: <strong id="v-ok">10×</strong><input id="s-ok" type="range" min="0" max="3" value="1" step="1"></label>' +
        '<label>Објектив: <strong id="v-ob">40×</strong><input id="s-ob" type="range" min="0" max="3" value="2" step="1"></label>' +
        '<label>Изоштравање (завртањ): <strong id="v-foc">100%</strong><input id="s-foc" type="range" min="0" max="100" value="95"></label>' +
      '</div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';

    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 290);
    var oks = [5, 10, 15, 20], obs = [4, 10, 40, 100];
    var sp = 'onion', raf = 0, t = 0;

    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); sp = b.dataset.sp;
      });
    });

    function draw() {
      t += 0.03;
      var ok = oks[Number(host.querySelector('#s-ok').value)];
      var ob = obs[Number(host.querySelector('#s-ob').value)];
      var foc = Number(host.querySelector('#s-foc').value);
      var mag = ok * ob;
      host.querySelector('#v-ok').textContent = ok + '×';
      host.querySelector('#v-ob').textContent = ob + '×';
      host.querySelector('#v-foc').textContent = foc + '%';
      host.querySelector('#fa-hud').innerHTML =
        '<span class="fa-chip">У = окулар (' + ok + '×) × објектив (' + ob + '×) = <strong>' + mag + '×</strong></span>' +
        '<span class="fa-chip">Оштрина: ' + (foc > 82 ? 'Идеално оштро ✓' : 'Окрени мали/велики завртањ!') + '</span>';

      ctx.clearRect(0, 0, 760, 290);
      var g = ctx.createLinearGradient(0, 0, 760, 290);
      g.addColorStop(0, '#ecfdf5'); g.addColorStop(1, '#f0f9ff');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 760, 290);

      // Left schematic microscope
      pill(ctx, 30, 240, 170, 22, 6, '#334155');
      pill(ctx, 132, 85, 22, 160, 8, '#475569');
      pill(ctx, 68, 175, 108, 12, 4, '#0f172a');
      pill(ctx, 98, 42, 26, 75, 6, '#059669');
      // Light beam
      ctx.fillStyle = 'rgba(253,224,71,0.45)';
      ctx.beginPath(); ctx.moveTo(111, 238); ctx.lineTo(98, 187); ctx.lineTo(124, 187); ctx.closePath(); ctx.fill();
      // Focusing knob pulsing
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.arc(143, 195, 11, 0, Math.PI * 2); ctx.fill();
      txt(ctx, 'Окулар ' + ok + '×', 140, 48, { bold: true, color: '#065f46', size: 12 });
      txt(ctx, 'Објектив ' + ob + '×', 140, 124, { bold: true, color: '#047857', size: 12 });
      txt(ctx, 'Светлост', 42, 215, { bold: true, color: '#b45309', size: 11 });

      // Right ocular circular field
      var cx = 520, cy = 145, R = 118;
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = sp === 'cork' ? '#fef3c7' : sp === 'pond' ? '#e0f2fe' : '#f3e8ff';
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      var blurPx = Math.max(0, (100 - foc) * 0.14);
      if (blurPx > 0.5) ctx.filter = 'blur(' + blurPx.toFixed(1) + 'px)';
      var scale = 0.5 + Math.log10(mag) * 0.55;

      if (sp === 'onion') {
        var cw = 52 * scale, ch = 26 * scale;
        for (var r = -5; r <= 5; r++) {
          for (var col = -5; col <= 5; col++) {
            var bx = cx + col * cw + (r % 2 ? cw / 2 : 0), by = cy + r * ch;
            ctx.strokeStyle = '#7e22ce'; ctx.lineWidth = 2;
            ctx.strokeRect(bx, by, cw, ch);
            ctx.fillStyle = '#581c87';
            ctx.beginPath(); ctx.arc(bx + cw * 0.35, by + ch * 0.5, 4 * scale, 0, Math.PI * 2); ctx.fill();
          }
        }
      } else if (sp === 'cork') {
        var s = 26 * scale;
        for (var ry = -6; ry <= 6; ry++) {
          for (var rx = -6; rx <= 6; rx++) {
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.4;
            ctx.strokeRect(cx + rx * s, cy + ry * s, s, s * 0.85);
          }
        }
      } else {
        for (var i = 0; i < 4; i++) {
          var px = cx + Math.sin(t + i * 2.1) * 55;
          var py = cy + Math.cos(t * 1.2 + i * 1.7) * 52;
          ctx.fillStyle = i % 2 ? '#10b981' : '#0284c7';
          ctx.beginPath(); ctx.ellipse(px, py, 16 * scale, 9 * scale, t + i, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.filter = 'none';
      ctx.restore();

      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      txt(ctx, 'Поглед кроз окулар: ' + mag + '×', cx, 276, { bold: true, align: 'center', size: 13 });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 1-2: INSPEKTOR CELIJA (4 TIPA) ====================
  _anims['1-2'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Упореди 4 типа ћелија (прокариот vs еукариоти)</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-ct="plant">🌿 Биљна</button>' +
      '<button class="fa-tab" data-ct="animal">🐾 Животињска</button>' +
      '<button class="fa-tab" data-ct="fungus">🍄 Гљивна</button>' +
      '<button class="fa-tab" data-ct="bact">🦠 Бактерија</button></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';

    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 290);
    var ct = 'plant', raf = 0, t = 0;
    var infoMap = {
      plant: 'Целулозни зид ✓ · Једро ✓ · Хлоропласти ✓ · Велика вакуола ✓ · Митохондрије ✓',
      animal: 'БЕЗ зида ✕ · БЕЗ хлоропласта ✕ · Једро ✓ · Митохондрије ✓ · Мембрана ✓',
      fungus: 'ХИТИНСКИ зид ✓ · БЕЗ хлоропласта ✕ · Једро ✓ · Митохондрије ✓',
      bact: 'ПРОКАРИОТ: БЕЗ једра ✕ · БЕЗ митохондрија ✕ · Слободна ДНК ✓ · Капсула и бич ✓'
    };

    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); ct = b.dataset.ct;
      });
    });

    function draw() {
      t += 0.04;
      host.querySelector('#fa-hud').innerHTML = '<span class="fa-chip">' + infoMap[ct] + '</span>';
      ctx.clearRect(0, 0, 760, 290);
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 760, 290);

      var cx = 250, cy = 145;
      if (ct === 'plant') {
        pill(ctx, cx - 150, cy - 105, 300, 210, 26, '#bbf7d0', '#15803d');
        pill(ctx, cx - 138, cy - 93, 276, 186, 20, '#ecfdf5', '#10b981');
        // Central vacuole
        pill(ctx, cx - 105, cy - 60, 145, 115, 38, '#bae6fd', '#0284c7');
        txt(ctx, 'Вакуола', cx - 32, cy - 4, { bold: true, align: 'center', color: '#0369a1' });
        // Nucleus
        ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.arc(cx + 80, cy - 40, 34, 0, Math.PI * 2); ctx.fill();
        txt(ctx, 'Једро (ДНК)', cx + 80, cy - 40, { bold: true, align: 'center', color: '#fff', size: 11 });
        // Chloroplasts
        for (var i = 0; i < 3; i++) {
          ctx.fillStyle = '#16a34a';
          ctx.beginPath(); ctx.ellipse(cx - 80 + i * 75, cy + 68 + Math.sin(t + i) * 3, 22, 11, 0, 0, Math.PI * 2); ctx.fill();
        }
        // Mitochondria
        ctx.fillStyle = '#f97316';
        ctx.beginPath(); ctx.ellipse(cx + 85, cy + 32, 24, 12, 0.4, 0, Math.PI * 2); ctx.fill();
      } else if (ct === 'animal') {
        ctx.fillStyle = '#ffe4e6'; ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 145 + Math.sin(t) * 3, 102 + Math.cos(t) * 3, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#7c3aed'; ctx.beginPath(); ctx.arc(cx - 10, cy - 10, 38, 0, Math.PI * 2); ctx.fill();
        txt(ctx, 'Једро', cx - 10, cy - 10, { bold: true, align: 'center', color: '#fff' });
        for (var m = 0; m < 3; m++) {
          ctx.fillStyle = '#ea580c';
          ctx.beginPath(); ctx.ellipse(cx + 75 - m * 70, cy + (m === 1 ? -70 : 58), 24, 12, m, 0, Math.PI * 2); ctx.fill();
        }
      } else if (ct === 'fungus') {
        pill(ctx, cx - 140, cy - 95, 280, 190, 45, '#fef3c7', '#b45309');
        pill(ctx, cx - 128, cy - 83, 256, 166, 36, '#fffbeb', '#d97706');
        ctx.fillStyle = '#7c3aed'; ctx.beginPath(); ctx.arc(cx - 40, cy - 10, 34, 0, Math.PI * 2); ctx.fill();
        txt(ctx, 'Једро', cx - 40, cy - 10, { bold: true, align: 'center', color: '#fff' });
        ctx.fillStyle = '#93c5fd'; ctx.beginPath(); ctx.arc(cx + 55, cy + 12, 30, 0, Math.PI * 2); ctx.fill();
        txt(ctx, 'Вакуола', cx + 55, cy + 12, { bold: true, align: 'center', size: 11 });
        ctx.fillStyle = '#ea580c'; ctx.beginPath(); ctx.ellipse(cx - 60, cy + 52, 22, 11, -0.3, 0, Math.PI * 2); ctx.fill();
      } else {
        // Bacteria + flagellum
        ctx.strokeStyle = '#0d9488'; ctx.lineWidth = 5;
        ctx.beginPath();
        for (var fx = 0; fx <= 85; fx += 5) {
          var py = cy + Math.sin(fx * 0.14 - t * 3) * 14;
          if (fx === 0) ctx.moveTo(cx + 135, py); else ctx.lineTo(cx + 135 + fx, py);
        }
        ctx.stroke();
        pill(ctx, cx - 140, cy - 62, 280, 124, 62, '#a7f3d0', '#047857');
        pill(ctx, cx - 126, cy - 48, 252, 96, 48, '#ecfdf5', '#10b981');
        // Tangled DNA loop
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3;
        ctx.beginPath();
        for (var a = 0; a < 18; a++) {
          var px = cx + Math.cos(a * 0.9) * 38, py2 = cy + Math.sin(a * 1.4) * 20;
          if (a === 0) ctx.moveTo(px, py2); else ctx.lineTo(px, py2);
        }
        ctx.stroke();
        txt(ctx, 'Слободна ДНК (нема једра!)', cx, cy + 32, { bold: true, align: 'center', color: '#b91c1c', size: 12 });
      }

      // Legend card right
      pill(ctx, 455, 32, 275, 226, 16, '#ffffff', '#cde9dc');
      txt(ctx, 'Легенда органела', 475, 58, { bold: true, size: 15, color: '#047857' });
      var rows = [
        ['🟣 Једро (ДНК)', ct !== 'bact' ? 'ПРИСУТНО' : 'НЕМА (прокариот!)'],
        ['🧱 Ћелијски зид', ct === 'plant' ? 'ЦЕЛУЛОЗА' : ct === 'fungus' ? 'ХИТИН' : ct === 'bact' ? 'ПРИСУТАН' : 'НЕМА'],
        ['🌿 Хлоропласти', ct === 'plant' ? 'ДА (фотосинтеза)' : 'НЕ'],
        ['⚡ Митохондрије', ct !== 'bact' ? 'ДА (енергија)' : 'НЕ']
      ];
      rows.forEach(function (r, idx) {
        txt(ctx, r[0], 475, 95 + idx * 38, { bold: true, size: 13 });
        txt(ctx, r[1], 612, 95 + idx * 38, { bold: true, size: 12, color: r[1].indexOf('НЕ') === 0 ? '#e11d48' : '#059669' });
      });

      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 1-3: MIKROSVET & KVASAC + DEOBA BAKTERIJA ====================
  _anims['1-3'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Протисти у капи воде & Оглед са квасцем + деоба</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-m="pond">🌊 Бара (амеба/еуглена)</button>' +
      '<button class="fa-tab" data-m="yeast">🎈 Квасац + Деоба 2ⁿ</button></div></div>' +
      '<div class="fa-controls" id="ctrl-13"><label>Број 20-минутних деоба бактерија: <strong id="v-n">3 (60 min)</strong>' +
      '<input id="s-n" type="range" min="0" max="6" value="3" step="1"></label></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';

    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 275);
    var mode = 'pond', raf = 0, t = 0;

    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); mode = b.dataset.m;
      });
    });

    function draw() {
      t += 0.04;
      var n = Number(host.querySelector('#s-n').value);
      var cnt = Math.pow(2, n);
      host.querySelector('#v-n').textContent = n + ' деоба (' + (n * 20) + ' min → ' + cnt + ' бакт.)';
      host.querySelector('#fa-hud').innerHTML = mode === 'pond'
        ? '<span class="fa-chip">Амеба: лажне ножице + контрактилна вакуола · Парамецијум: трепље · Еуглена: бич</span>'
        : '<span class="fa-chip">Квасац + шећер → CO₂ надува балон | N = 2^' + n + ' = <strong>' + cnt + '</strong> бактерија!</span>';

      ctx.clearRect(0, 0, 760, 275);
      ctx.fillStyle = mode === 'pond' ? '#e0f2fe' : '#fffbeb';
      ctx.fillRect(0, 0, 760, 275);

      if (mode === 'pond') {
        // Amoeba with pulsing contractile vacuole
        var ax = 165 + Math.sin(t * 0.7) * 28, ay = 140 + Math.cos(t * 0.5) * 20;
        ctx.fillStyle = 'rgba(167,139,250,0.55)'; ctx.strokeStyle = '#6d28d9'; ctx.lineWidth = 3;
        ctx.beginPath();
        for (var a = 0; a <= Math.PI * 2 + 0.2; a += 0.25) {
          var rad = 46 + Math.sin(a * 4 + t * 2) * 14;
          var px = ax + Math.cos(a) * rad, py = ay + Math.sin(a) * rad;
          if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        var vacR = 5 + Math.abs(Math.sin(t * 1.4)) * 12;
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(ax + 14, ay - 8, vacR, 0, Math.PI * 2); ctx.fill();
        txt(ctx, 'Амеба (контрактилна вакуола пумпа!)', ax, 240, { bold: true, align: 'center', size: 12, color: '#5b21b6' });

        // Euglena + flagellum
        var ex = 420 + Math.sin(t) * 25, ey = 95 + Math.cos(t * 1.3) * 18;
        ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.ellipse(ex, ey, 36, 13, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(ex + 22, ey - 3, 4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#047857'; ctx.lineWidth = 2.5; ctx.beginPath();
        ctx.moveTo(ex + 35, ey); ctx.quadraticCurveTo(ex + 56, ey + Math.sin(t * 4) * 14, ex + 74, ey); ctx.stroke();
        txt(ctx, 'Еуглена (бич + хлоропласти)', ex + 10, 145, { bold: true, align: 'center', size: 12, color: '#065f46' });

        // Volvox colony spinning
        var vx = 625, vy = 140;
        ctx.fillStyle = 'rgba(34,197,94,0.22)'; ctx.strokeStyle = '#15803d'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(vx, vy, 58, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        for (var k = 0; k < 14; k++) {
          var ang = k * (Math.PI * 2 / 14) + t * 0.4;
          ctx.fillStyle = '#16a34a'; ctx.beginPath();
          ctx.arc(vx + Math.cos(ang) * 44, vy + Math.sin(ang) * 44, 6, 0, Math.PI * 2); ctx.fill();
        }
        txt(ctx, 'Колонија Волвокс', vx, 224, { bold: true, align: 'center', size: 12, color: '#14532d' });
      } else {
        // Yeast flask + growing CO2 balloon
        pill(ctx, 85, 135, 110, 115, 22, '#fef3c7', '#b45309');
        pill(ctx, 122, 108, 36, 35, 6, '#e2e8f0', '#64748b');
        var bRad = 24 + n * 7 + Math.sin(t * 2) * 2;
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath(); ctx.ellipse(140, 105 - bRad, bRad * 0.85, bRad, 0, 0, Math.PI * 2); ctx.fill();
        txt(ctx, 'CO₂!', 140, 105 - bRad, { bold: true, align: 'center', color: '#fff', size: 14 });
        txt(ctx, 'Квасац + шећер', 140, 263, { bold: true, align: 'center', size: 12 });

        // Bacterial colonies
        pill(ctx, 290, 28, 435, 222, 18, '#ffffff', '#d97706');
        txt(ctx, 'Бактерије после ' + (n * 20) + ' min: ' + cnt + ' ком.', 507, 52, { bold: true, align: 'center', size: 14, color: '#b45309' });
        var cols = Math.ceil(Math.sqrt(cnt));
        for (var i = 0; i < Math.min(cnt, 64); i++) {
          var bx = 335 + (i % cols) * (350 / Math.max(cols, 1));
          var by = 82 + Math.floor(i / cols) * (150 / Math.max(cols, 1));
          ctx.fillStyle = '#059669';
          ctx.beginPath(); ctx.ellipse(bx, by, 10, 5, i * 0.5, 0, Math.PI * 2); ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 1-4: GLJIVE & MICELIJUM ====================
  _anims['1-4'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Подземна мрежа мицелијума и споре гљива</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-g="edible">🍄 Вргањ (јестив)</button>' +
      '<button class="fa-tab" data-g="toxic">☠️ Зелена пупавка / Лудара</button></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 275);
    var kind = 'edible', raf = 0, t = 0;
    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); kind = b.dataset.g;
      });
    });
    function draw() {
      t += 0.03;
      host.querySelector('#fa-hud').innerHTML = kind === 'edible'
        ? '<span class="fa-chip">Вргањ: цењена јестива сапротрофна/микоризна гљива · споре се шире ветром!</span>'
        : '<span class="fa-chip">ОПРЕЗ: Зелена пупавка има сукњицу + овој на дну дршке (смртоносна!), Лудара помодри на пресеку!</span>';
      ctx.clearRect(0, 0, 760, 275);
      ctx.fillStyle = '#f0fdf4'; ctx.fillRect(0, 0, 760, 175);
      ctx.fillStyle = '#451a03'; ctx.fillRect(0, 175, 760, 100);
      // Mycelium hyphae
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
      for (var i = 0; i < 12; i++) {
        ctx.beginPath(); ctx.moveTo(260, 175);
        ctx.quadraticCurveTo(180 + i * 30, 225, 70 + i * 56, 265); ctx.stroke();
      }
      txt(ctx, 'Право тело гљиве: МИЦЕЛИЈУМ (подземне хифе од хитина)', 380, 238, { bold: true, align: 'center', color: '#fde68a', size: 13 });
      // Mushroom fruiting body
      pill(ctx, 240, 102, 42, 76, 12, '#fef3c7', '#b45309');
      ctx.fillStyle = kind === 'edible' ? '#92400e' : '#84cc16';
      ctx.beginPath(); ctx.arc(261, 104, 72, Math.PI, 0); ctx.closePath(); ctx.fill();
      if (kind === 'toxic') {
        pill(ctx, 232, 134, 58, 12, 4, '#ecfccb', '#4d7c0f');
        txt(ctx, 'Прстен (сукњица) + луковица', 110, 140, { bold: true, color: '#dc2626', size: 12 });
      }
      // Drifting spores
      for (var s = 0; s < 14; s++) {
        var sx = 225 + (s * 24 + t * 38) % 340;
        var sy = 112 + ((s * 17 + t * 22) % 58);
        ctx.fillStyle = '#ca8a04'; ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, Math.PI * 2); ctx.fill();
      }
      txt(ctx, 'Спорангије испуштају споре →', 440, 128, { bold: true, color: '#92400e' });
      txt(ctx, 'Плодоносно тело (дршка + шешир)', 261, 20, { bold: true, align: 'center', color: '#065f46' });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 2-1: FOTOSINTEZA vs DISANJE ====================
  _anims['2-1'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Фабрика у листу: Фотосинтеза (дан) vs Дисање (24/7)</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-l="day">☀️ Дан (Сунце)</button>' +
      '<button class="fa-tab" data-l="night">🌙 Ноћ (без светлости)</button></div></div>' +
      '<div class="fa-controls"><label>Јачина светлости: <strong id="v-sun">90%</strong>' +
      '<input id="s-sun" type="range" min="0" max="100" value="90"></label></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 275);
    var raf = 0, t = 0;
    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        host.querySelector('#s-sun').value = b.dataset.l === 'day' ? 90 : 0;
      });
    });
    function draw() {
      t += 0.04;
      var sun = Number(host.querySelector('#s-sun').value);
      host.querySelector('#v-sun').textContent = sun + '%';
      var isDay = sun > 20;
      host.querySelector('#fa-hud').innerHTML = isDay
        ? '<span class="fa-chip">☀️ Дању: Фотосинтеза доминира! Улази CO₂ + вода → излази шећер + <strong>O₂</strong> (и даље тихо дише!)</span>'
        : '<span class="fa-chip">🌙 Ноћу: Фотосинтеза СТАЈЕ, али <strong>ћелијско дисање ради нон-стоп</strong> (узима O₂, испушта CO₂)!</span>';

      ctx.clearRect(0, 0, 760, 275);
      ctx.fillStyle = isDay ? '#f0fdf4' : '#0f172a';
      ctx.fillRect(0, 0, 760, 275);

      // Sun or Moon
      ctx.fillStyle = isDay ? '#facc15' : '#e2e8f0';
      ctx.beginPath(); ctx.arc(95, 68, 34, 0, Math.PI * 2); ctx.fill();
      txt(ctx, isDay ? 'Сунце' : 'Месец', 95, 118, { bold: true, align: 'center', color: isDay ? '#b45309' : '#cbd5e1' });

      // Big leaf
      ctx.fillStyle = isDay ? '#16a34a' : '#166534';
      ctx.beginPath(); ctx.ellipse(390, 145, 155, 76, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#bbf7d0'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(240, 145); ctx.lineTo(540, 145); ctx.stroke();
      txt(ctx, 'ЗЕЛЕНИ ЛИСТ (хлоропласти + стоме)', 390, 145, { bold: true, align: 'center', color: '#fff', size: 14 });

      if (isDay) {
        arrow(ctx, 180, 95, 290, 120, '#0ea5e9', 3);
        txt(ctx, 'CO₂ + Вода (кроз стоме и корен)', 195, 76, { bold: true, color: '#0369a1', size: 12 });
        arrow(ctx, 495, 120, 625, 86, '#10b981', 4);
        txt(ctx, 'Кисеоник O₂ + Шећер!', 615, 65, { bold: true, align: 'center', color: '#047857', size: 13 });
      } else {
        arrow(ctx, 200, 110, 300, 130, '#38bdf8', 3);
        txt(ctx, 'Узима O₂ (дисање)', 195, 92, { bold: true, color: '#7dd3fc', size: 12 });
        arrow(ctx, 495, 135, 625, 105, '#fb7185', 3);
        txt(ctx, 'Испушта CO₂!', 620, 86, { bold: true, align: 'center', color: '#fda4af', size: 13 });
      }
      txt(ctx, 'Биљка ДИШЕ 24 часа дневно · ФОТОСИНТЕЗУ ради само на светлости!', 380, 252, { bold: true, align: 'center', color: isDay ? '#065f46' : '#e2e8f0', size: 13 });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 2-2: SRCE (4 SUPLJINE) I KRVOTOK ====================
  _anims['2-2'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Живи рад срца и еволуција крвотока (2 → 3 → 4 коморе)</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-h="4">❤️ Човек / Птица (4)</button>' +
      '<button class="fa-tab" data-h="3">🐸 Водоземац (3)</button>' +
      '<button class="fa-tab" data-h="2">🐟 Риба (2)</button></div></div>' +
      '<div class="fa-controls"><label>Пулс: <strong id="v-bpm">72 / min</strong>' +
      '<input id="s-bpm" type="range" min="50" max="140" value="72"></label></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 275);
    var ch = 4, raf = 0, t = 0;
    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); ch = Number(b.dataset.h);
      });
    });
    function draw() {
      var bpm = Number(host.querySelector('#s-bpm').value);
      t += 0.025 * (bpm / 60);
      host.querySelector('#v-bpm').textContent = bpm + ' / min';
      host.querySelector('#fa-hud').innerHTML = ch === 4
        ? '<span class="fa-chip">4 шупљине: ДЕСНА страна пумпа CO₂ ка плућима, ЛЕВА пумпа O₂ кроз аорту по телу!</span>'
        : ch === 3 ? '<span class="fa-chip">3 шупљине: делимично мешање крви у једној комори (хладнокрвне животиње).</span>'
        : '<span class="fa-chip">2 шупљине: једноструки крвоток кроз шкрге.</span>';

      ctx.clearRect(0, 0, 760, 275);
      ctx.fillStyle = '#fff1f2'; ctx.fillRect(0, 0, 760, 275);
      var beat = 1 + 0.07 * Math.sin(t * Math.PI * 2);

      // Lungs & Body boxes
      pill(ctx, 40, 68, 150, 120, 18, '#e0f2fe', '#0284c7');
      txt(ctx, '🫁 ПЛУЋА / ШКРГЕ', 115, 118, { bold: true, align: 'center', color: '#0369a1' });
      txt(ctx, 'Додају O₂', 115, 144, { align: 'center', color: '#0284c7' });

      pill(ctx, 570, 68, 155, 120, 18, '#fef3c7', '#d97706');
      txt(ctx, '💪 ЋЕЛИЈЕ ТЕЛА', 647, 118, { bold: true, align: 'center', color: '#92400e' });
      txt(ctx, 'Троше O₂', 647, 144, { align: 'center', color: '#b45309' });

      // Heart center
      ctx.save(); ctx.translate(380, 138); ctx.scale(beat, beat);
      if (ch === 4) {
        pill(ctx, -78, -72, 76, 144, 16, '#60a5fa', '#1d4ed8');
        pill(ctx, 2, -72, 76, 144, 16, '#f43f5e', '#be123c');
        txt(ctx, 'Десна\n(CO₂)', -40, 0, { bold: true, align: 'center', color: '#fff', size: 12 });
        txt(ctx, 'Лева\n(O₂)', 40, 0, { bold: true, align: 'center', color: '#fff', size: 12 });
      } else if (ch === 3) {
        pill(ctx, -72, -68, 144, 136, 18, '#a855f7', '#6b21a8');
        txt(ctx, '3 шупљине', 0, 0, { bold: true, align: 'center', color: '#fff' });
      } else {
        pill(ctx, -64, -60, 128, 120, 18, '#3b82f6', '#1e40af');
        txt(ctx, '2 шупљине', 0, 0, { bold: true, align: 'center', color: '#fff' });
      }
      ctx.restore();

      arrow(ctx, 295, 112, 196, 112, '#2563eb', 4);
      txt(ctx, 'Плућна артерија (ОД срца!)', 244, 48, { bold: true, align: 'center', color: '#1d4ed8', size: 11 });
      arrow(ctx, 466, 162, 566, 162, '#e11d48', 4);
      txt(ctx, 'Аорта (ОД срца ка телу!)', 515, 224, { bold: true, align: 'center', color: '#be123c', size: 11 });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 2-3: BUBREZI, KLOAKA, REPRODUKCIJA ====================
  _anims['2-3'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Филтрација у бубрезима & Бесполно размножавање</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-v="kidney">💧 Бубрези (филтер)</button>' +
      '<button class="fa-tab" data-v="regen">⭐ Регенерација и Кљунар</button></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 260);
    var v = 'kidney', raf = 0, t = 0;
    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); v = b.dataset.v;
      });
    });
    function draw() {
      t += 0.04;
      host.querySelector('#fa-hud').innerHTML = v === 'kidney'
        ? '<span class="fa-chip">Бубрези (филтер крви) → Мокраћоводи → Мокраћна бешика → Мокраћна цев</span>'
        : '<span class="fa-chip">Морска звезда се обнавља РЕГЕНЕРАЦИЈОМ · Кљунар је сисар (млеко + длака) који леже јаја!</span>';
      ctx.clearRect(0, 0, 760, 260);
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 760, 260);
      if (v === 'kidney') {
        var boxes = [['1. Бубрези', '#dc2626', 'Филтер крви'], ['2. Мокраћоводи', '#d97706', 'Спуштају капи'], ['3. Бешика', '#eab308', 'Чува мокраћу'], ['4. Мокраћна цев', '#059669', 'Излаз']];
        boxes.forEach(function (bx, i) {
          var x = 42 + i * 180;
          pill(ctx, x, 75, 148, 95, 16, '#fff', bx[1]);
          txt(ctx, bx[0], x + 74, 108, { bold: true, align: 'center', color: bx[1] });
          txt(ctx, bx[2], x + 74, 136, { align: 'center', size: 12 });
          if (i < 3) arrow(ctx, x + 150, 122, x + 178, 122, '#0284c7', 3);
        });
        var dropX = 110 + ((t * 95) % 540);
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(dropX, 122, 7, 0, Math.PI * 2); ctx.fill();
      } else {
        txt(ctx, '⭐ Регенерација морске звезде + 🦆 Прасисар Кљунар', 380, 52, { bold: true, align: 'center', size: 16, color: '#047857' });
        for (var a = 0; a < 5; a++) {
          var ang = a * Math.PI * 2 / 5 - Math.PI / 2;
          var len = a === 4 ? 18 + Math.abs(Math.sin(t)) * 34 : 52;
          ctx.strokeStyle = '#f97316'; ctx.lineWidth = 14; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(230, 150); ctx.lineTo(230 + Math.cos(ang) * len, 150 + Math.sin(ang) * len); ctx.stroke();
        }
        txt(ctx, 'Краци се обнављају регенерацијом!', 230, 228, { bold: true, align: 'center', size: 12 });
        pill(ctx, 430, 88, 285, 120, 18, '#ecfdf5', '#059669');
        txt(ctx, '🦆 КЉУНАР (Аустралија)', 572, 118, { bold: true, align: 'center', color: '#047857' });
        txt(ctx, '✓ Има крзно и млеко (СИСАР!)', 572, 146, { align: 'center', size: 12 });
        txt(ctx, '✓ Леже јаја и лови електрорецепцијом!', 572, 172, { align: 'center', size: 12 });
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 3-1: SPRATOVNOST SUME (DAN/NOC) ====================
  _anims['3-1'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Просторна спратовност и дневна/ноћна ритмика шуме</h3><div class="fa-controls">' +
      '<label>Доба дана: <strong id="v-dn">Дан ☀️</strong><input id="s-dn" type="range" min="0" max="100" value="20"></label></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 275), raf = 0;
    function draw() {
      var dn = Number(host.querySelector('#s-dn').value);
      var night = dn > 55;
      host.querySelector('#v-dn').textContent = night ? 'Ноћ 🌙 (сова, слепи миш, јеж)' : 'Дан ☀️ (орао, пчела, срна)';
      host.querySelector('#fa-hud').innerHTML = '<span class="fa-chip">Екосистем = Биотоп + Биоценоза · 5 спратова шуме од маховине до крошњи!</span>';
      ctx.clearRect(0, 0, 760, 275);
      ctx.fillStyle = night ? '#0f172a' : '#e0f2fe'; ctx.fillRect(0, 0, 760, 275);
      var layers = [
        { y: 12, h: 48, col: '#166534', lbl: '5. Високо дрвеће (крошње): ' + (night ? '🦉 Сова' : '🦅 Орао') },
        { y: 64, h: 46, col: '#15803d', lbl: '4. Ниже дрвеће: детлић, веверица' },
        { y: 114, h: 44, col: '#22c55e', lbl: '3. Жбунови: глог, лешник, славуј' },
        { y: 162, h: 46, col: '#84cc16', lbl: '2. Зељасте биљке: ' + (night ? '🦔 Јеж' : '🐝 Пчела и цвет') },
        { y: 212, h: 52, col: '#78350f', lbl: '1. Приземни спрат и земља: маховина, гљиве, кртица' }
      ];
      layers.forEach(function (L) {
        pill(ctx, 40, L.y, 680, L.h, 10, L.col);
        txt(ctx, L.lbl, 62, L.y + L.h / 2, { bold: true, color: '#fff', size: 13 });
      });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 3-2: TROFICKA PIRAMIDA 10% ====================
  _anims['3-2'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Трофичка пирамида (правило 10% биомасе!)</h3><div class="fa-controls">' +
      '<label>Биомаса биљака: <strong id="v-bio">2000 kg</strong><input id="s-bio" type="range" min="1000" max="10000" step="1000" value="2000"></label></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 265), raf = 0;
    function draw() {
      var b = Number(host.querySelector('#s-bio').value);
      host.querySelector('#v-bio').textContent = b + ' kg';
      host.querySelector('#fa-hud').innerHTML = '<span class="fa-chip">Трава: ' + b + ' kg → Скакавци: ' + (b / 10) + ' kg → Жабе: ' + (b / 100) + ' kg → Роде: ' + (b / 1000) + ' kg</span>';
      ctx.clearRect(0, 0, 760, 265);
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 760, 265);
      var rows = [
        { w: 180, col: '#e11d48', t: 'III ред (Сова/Рода): ' + (b / 1000) + ' kg' },
        { w: 300, col: '#f97316', t: 'II ред (Жаба/Змија): ' + (b / 100) + ' kg' },
        { w: 430, col: '#eab308', t: 'I ред (Биљоједи): ' + (b / 10) + ' kg' },
        { w: 580, col: '#16a34a', t: 'Произвођачи (Зелене биљке): ' + b + ' kg' }
      ];
      rows.forEach(function (r, idx) {
        var y = 26 + idx * 54;
        pill(ctx, 380 - r.w / 2, y, r.w, 46, 10, r.col);
        txt(ctx, r.t, 380, y + 23, { bold: true, align: 'center', color: '#fff', size: 13 });
      });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 4-1: DNK I HROMOZOMI n + n = 2n ====================
  _anims['4-1'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Полне ћелије (½ ДНК) + Оплођење → Зигот (пуна ДНК)</h3><div class="fa-controls">' +
      '<label>Број хромозома врсте (2n): <strong id="v-2n">46 (Човек)</strong><input id="s-2n" type="range" min="16" max="78" step="2" value="46"></label></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 250), raf = 0, t = 0;
    function draw() {
      t += 0.04;
      var full = Number(host.querySelector('#s-2n').value);
      var half = full / 2;
      var label = full === 46 ? 'Човек' : full === 38 ? 'Мачка' : full === 78 ? 'Пас' : 'Биљка/Животиња';
      host.querySelector('#v-2n').textContent = full + ' (' + label + ')';
      host.querySelector('#fa-hud').innerHTML = '<span class="fa-chip">Отац n = ' + half + ' + Мајка n = ' + half + ' → Зигот 2n = <strong>' + full + '</strong></span>';
      ctx.clearRect(0, 0, 760, 250);
      ctx.fillStyle = '#f5f3ff'; ctx.fillRect(0, 0, 760, 250);
      ctx.fillStyle = '#3b82f6'; ctx.beginPath(); ctx.arc(140, 125, 48, 0, Math.PI * 2); ctx.fill();
      txt(ctx, 'Сперматозоид\nn = ' + half, 140, 125, { bold: true, align: 'center', color: '#fff', size: 12 });
      txt(ctx, '+', 245, 125, { bold: true, align: 'center', size: 28, color: '#6d28d9' });
      ctx.fillStyle = '#ec4899'; ctx.beginPath(); ctx.arc(350, 125, 52, 0, Math.PI * 2); ctx.fill();
      txt(ctx, 'Јајна ћелија\nn = ' + half, 350, 125, { bold: true, align: 'center', color: '#fff', size: 12 });
      arrow(ctx, 418, 125, 490, 125, '#6d28d9', 4);
      ctx.fillStyle = '#7c3aed'; ctx.beginPath(); ctx.arc(600, 125, 66 + Math.sin(t) * 3, 0, Math.PI * 2); ctx.fill();
      txt(ctx, 'ЗИГОТ (2n = ' + full + ')', 600, 125, { bold: true, align: 'center', color: '#fff', size: 14 });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 4-2: DARVINOVA PRIRODNA SELEKCIJA ====================
  _anims['4-2'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Дарвинов оглед: Лептир брезов грб и кора дрвета</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-b="clean">🌳 Чиста бреза (светла кора)</button>' +
      '<button class="fa-tab" data-b="soot">🏭 Чађава бреза (тамна кора)</button></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 260);
    var env = 'clean', raf = 0, t = 0;
    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); env = b.dataset.b;
      });
    });
    function draw() {
      t += 0.04;
      host.querySelector('#fa-hud').innerHTML = env === 'clean'
        ? '<span class="fa-chip">На светлој кори светли лептири су НЕВИДЉИВИ птицама → број им расте!</span>'
        : '<span class="fa-chip">На чађавој кори тамни лептири су СКРИВЕНИ → преживљавају и множе се!</span>';
      ctx.clearRect(0, 0, 760, 260);
      ctx.fillStyle = env === 'clean' ? '#e2e8f0' : '#334155';
      ctx.fillRect(0, 0, 760, 260);
      var lightCount = env === 'clean' ? 9 : 2;
      var darkCount = env === 'clean' ? 2 : 9;
      for (var i = 0; i < lightCount; i++) {
        var x = 80 + ((i * 87) % 610), y = 55 + ((i * 53) % 150) + Math.sin(t + i) * 4;
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(x - 10, y, 12, 8, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(x + 10, y, 12, 8, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      for (var j = 0; j < darkCount; j++) {
        var x2 = 110 + ((j * 95) % 580), y2 = 60 + ((j * 61) % 140) + Math.cos(t + j) * 4;
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(x2 - 10, y2, 12, 8, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(x2 + 10, y2, 12, 8, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      pill(ctx, 20, 12, 320, 34, 10, 'rgba(255,255,255,0.92)');
      txt(ctx, 'Светли: ' + lightCount + ' · Тамни: ' + darkCount, 180, 29, { bold: true, align: 'center', color: '#0f172a' });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 5-1: ENDOSIMBIOZA & VREMEPLOV ZEMLJE ====================
  _anims['5-1'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Времеплов Земље & Ендосимбиоза (~2 млрд год.)</h3><div class="fa-controls">' +
      '<label>Епоха: <strong id="v-ep">4. Ендосимбиоза (~2 млрд)</strong><input id="s-ep" type="range" min="1" max="5" step="1" value="4"></label></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 260), raf = 0, t = 0;
    var epochs = [
      { name: '1. Настанак Земље (4,5 млрд)', desc: 'Усијана планета се хлади и ствара прве океане.' },
      { name: '2. Праокеан (>4 млрд)', desc: 'Опарин–Халдејн и Милер–Јури: настају прве протоћелије.' },
      { name: '3. Цијанобактерије (3,8 млрд)', desc: 'Строматолити пуне атмосферу КИСЕОНИКОМ и праве ОЗОН!' },
      { name: '4. Ендосимбиоза (~2 млрд)', desc: 'Велика ћелија гута бактерије → оне постају МИТОХОНДРИЈЕ и ХЛОРОПЛАСТИ!' },
      { name: '5. Дрво живота (Данас)', desc: 'Из LUCA се гранају 3 домена: Бактерије, Архее и Еукариоти.' }
    ];
    function draw() {
      t += 0.04;
      var ep = Number(host.querySelector('#s-ep').value) - 1;
      host.querySelector('#v-ep').textContent = epochs[ep].name;
      host.querySelector('#fa-hud').innerHTML = '<span class="fa-chip">' + epochs[ep].desc + '</span>';
      ctx.clearRect(0, 0, 760, 260);
      ctx.fillStyle = ep === 0 ? '#7c2d12' : ep === 1 ? '#0c4a6e' : ep === 2 ? '#065f46' : '#f0fdf4';
      ctx.fillRect(0, 0, 760, 260);

      if (ep === 3) {
        ctx.fillStyle = '#ddd6fe'; ctx.strokeStyle = '#6d28d9'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(380, 130, 175, 95, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#7c3aed'; ctx.beginPath(); ctx.arc(310, 125, 36, 0, Math.PI * 2); ctx.fill();
        txt(ctx, 'Једро', 310, 125, { bold: true, align: 'center', color: '#fff' });
        ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.ellipse(445, 98 + Math.sin(t) * 6, 36, 17, 0.2, 0, Math.PI * 2); ctx.fill();
        txt(ctx, 'Митохондрија (ДНК!)', 445, 70, { bold: true, align: 'center', color: '#9a3412', size: 12 });
        ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.ellipse(438, 165 - Math.sin(t) * 6, 38, 18, -0.2, 0, Math.PI * 2); ctx.fill();
        txt(ctx, 'Хлоропласт (ДНК!)', 438, 198, { bold: true, align: 'center', color: '#14532d', size: 12 });
      } else {
        pill(ctx, 110, 70, 540, 118, 22, 'rgba(255,255,255,0.92)');
        txt(ctx, epochs[ep].name, 380, 108, { bold: true, align: 'center', size: 18, color: '#047857' });
        txt(ctx, epochs[ep].desc, 380, 146, { bold: true, align: 'center', size: 13, color: '#0f172a' });
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 5-2: ANTIBIOGRAM & TERAPIJA ====================
  _anims['5-2'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Симулација антибиотика: Правилна терапија vs Вирус</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-t="full">💊 Бактерије · Свих 7 дана</button>' +
      '<button class="fa-tab" data-t="short">⚠️ Прекинуто на 2. дан</button>' +
      '<button class="fa-tab" data-t="virus">🤧 Вирус + Антибиотик</button></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 260);
    var mode = 'full', raf = 0, t = 0;
    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); mode = b.dataset.t; t = 0;
      });
    });
    function draw() {
      t = (t + 0.015) % 10;
      host.querySelector('#fa-hud').innerHTML = mode === 'full'
        ? '<span class="fa-chip">Свих 7 дана лека уништава и најотпорније бактерије → Потпуно оздрављење ✓</span>'
        : mode === 'short' ? '<span class="fa-chip">ОПАСНО: Најотпорније бактерије преживе 2. дан и стварају РЕЗИСТЕНЦИЈУ!</span>'
        : '<span class="fa-chip">Антибиотик уопште НЕ делује на вирусе — они настављају да се множе!</span>';
      ctx.clearRect(0, 0, 760, 260);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 760, 260);
      var alive = mode === 'full' ? Math.max(0, Math.round(18 - t * 2.5)) : mode === 'short' ? (t < 3 ? 6 : 18) : 16;
      pill(ctx, 180, 26, 400, 208, 104, '#f8fafc', '#0284c7');
      for (var i = 0; i < alive; i++) {
        var bx = 250 + ((i * 63) % 260), by = 70 + ((i * 41) % 120);
        ctx.fillStyle = mode === 'virus' ? '#7c3aed' : (mode === 'short' && t >= 3 ? '#dc2626' : '#059669');
        ctx.beginPath(); ctx.arc(bx, by, 8, 0, Math.PI * 2); ctx.fill();
      }
      txt(ctx, alive === 0 ? '✓ Бактерије уклоњене!' : 'Микроба у телу: ' + alive, 380, 245, { bold: true, align: 'center', size: 13 });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 1-0: GRADJA TELA I 7 SISTEMA ORGANA (Klett 1-3) ====================
  _anims['1-0'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Мала фабрика тела: Свих 7 система органа (Клет 1–3)</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-m="sys">🧭 7 система органа</button>' +
      '<button class="fa-tab" data-m="sym">⚖️ Симетрија тела</button></div></div>' +
      '<div class="fa-controls">' +
        '<label>Изабери систем (1–7): <strong id="v-s">1. Покровни</strong><input id="s-idx" type="range" min="1" max="7" value="1" step="1"></label>' +
      '</div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var cv = host.querySelector('#fa-canvas'), ctx = setupCanvas(cv, 760, 260), raf;
    var mode = 'sys', sysIdx = 1;
    var systems = [
      { n: '1. Покровни (кожа)', role: 'Штити тело, прима додир и знојењем хлади', col: '#0d9488' },
      { n: '2. Скелетно-мишићни', role: 'Кости дају ослонац, а мишићи покрећу тело', col: '#d97706' },
      { n: '3. Систем за варење', role: 'Уситни и свари храну до шећера и витамина', col: '#16a34a' },
      { n: '4. Систем за дисање', role: 'Уноси кисеоник (O₂) у алвеоле, избацује CO₂', col: '#0284c7' },
      { n: '5. Циркулаторни (крвоток)', role: 'Срце и крвни судови превозе храну и O₂ свуда', col: '#e11d48' },
      { n: '6. За излучивање', role: 'Бубрези чисте крв од отпада и вишка соли/воде', col: '#0891b2' },
      { n: '7. Нервни, чула и жлезде', role: 'Прима дражи и координише рад свих система!', col: '#7c3aed' }
    ];
    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); mode = b.dataset.m;
      });
    });
    host.querySelector('#s-idx').addEventListener('input', function (e) { sysIdx = Number(e.target.value); });
    function draw(now) {
      var cur = systems[sysIdx - 1];
      host.querySelector('#v-s').textContent = cur.n;
      host.querySelector('#fa-hud').innerHTML = mode === 'sys'
        ? '<span class="fa-chip">' + cur.n + ': ' + cur.role + '</span>'
        : '<span class="fa-chip">Двобочна симетрија (риба/човек) vs Зракаста симетрија (медуза/морска звезда)</span>';
      ctx.clearRect(0, 0, 760, 260); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 760, 260);
      if (mode === 'sys') {
        var pulse = 1 + 0.04 * Math.sin(now * 0.006);
        pill(ctx, 40, 28, 680, 52, 16, '#f0fdfa', '#0d9488');
        txt(ctx, 'Ћелија → Ткиво → Орган → Систем органа → Цео Организам', 380, 54, { bold: true, align: 'center', size: 15, color: '#0f766e' });
        for (var i = 0; i < 7; i++) {
          var x = 44 + i * 97, act = (i === sysIdx - 1);
          pill(ctx, x, 96, 88, 56, 12, act ? cur.col : '#f1f5f9', act ? '#0f172a' : '#cbd5e1');
          txt(ctx, String(i + 1), x + 44, 114, { bold: true, align: 'center', size: 16, color: act ? '#fff' : '#334155' });
          txt(ctx, 'Систем', x + 44, 136, { align: 'center', size: 11, color: act ? '#fff' : '#64748b' });
        }
        pill(ctx, 80, 174, 600, 62, 18, cur.col);
        txt(ctx, cur.n.toUpperCase() + '  •  ' + cur.role, 380, 205, { bold: true, align: 'center', size: 14 * Math.min(1.03, pulse), color: '#fff' });
      } else {
        pill(ctx, 40, 32, 325, 196, 20, '#f0f9ff', '#0284c7');
        txt(ctx, 'ДВОБОЧНА СИМЕТРИЈА', 202, 62, { bold: true, align: 'center', size: 15, color: '#0369a1' });
        ctx.strokeStyle = '#dc2626'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(202, 82); ctx.lineTo(202, 188); ctx.stroke(); ctx.setLineDash([]);
        txt(ctx, '🐠 Лева = Десна половина', 202, 204, { bold: true, align: 'center', size: 13 });
        pill(ctx, 395, 32, 325, 196, 20, '#fffbeb', '#d97706');
        txt(ctx, 'ЗРАКАСТА СИМЕТРИЈА', 557, 62, { bold: true, align: 'center', size: 15, color: '#b45309' });
        for (var a = 0; a < 5; a++) {
          var ang = a * (Math.PI * 2 / 5) + now * 0.0005;
          arrow(ctx, 557, 134, 557 + Math.cos(ang) * 44, 134 + Math.sin(ang) * 44, '#d97706', 3);
        }
        txt(ctx, '🪼 Медуза · Морска звезда', 557, 204, { bold: true, align: 'center', size: 13 });
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 4-3: KLASIFIKACIJA I DRVO ZIVOTA (Klett 28-29) ====================
  _anims['4-3'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Систематика Карла Линеа: 7 категорија (Клет 29)</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-t="wolf">🐺 Сиви вук (Canis lupus)</button>' +
      '<button class="fa-tab" data-t="rose">🌱 Маслачак / Биљка</button></div></div>' +
      '<div class="fa-controls">' +
        '<label>Дубина хијерархије (1–7): <strong id="v-tax">7</strong><input id="s-tax" type="range" min="1" max="7" value="7" step="1"></label>' +
      '</div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var cv = host.querySelector('#fa-canvas'), ctx = setupCanvas(cv, 760, 260), raf;
    var depth = 7, sp = 'wolf';
    var ranks = [
      { k: '1. Царство', wolf: 'Животиње', rose: 'Биљке', c: '#0d9488' },
      { k: '2. Тип / Раздео', wolf: 'Хордати', rose: 'Скривеносеменице', c: '#0284c7' },
      { k: '3. Класа', wolf: 'Сисари', rose: 'Дикотиледоне биљке', c: '#4f46e5' },
      { k: '4. Ред', wolf: 'Звери', rose: 'Главочике', c: '#7c3aed' },
      { k: '5. Породица', wolf: 'Пси (Canidae)', rose: 'Главочике', c: '#c026d3' },
      { k: '6. Род', wolf: 'Canis (пас/вук)', rose: 'Taraxacum', c: '#e11d48' },
      { k: '7. Врста', wolf: 'Canis lupus', rose: 'Taraxacum officinale', c: '#d97706' }
    ];
    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); sp = b.dataset.t;
      });
    });
    host.querySelector('#s-tax').addEventListener('input', function (e) { depth = Number(e.target.value); });
    function draw() {
      host.querySelector('#v-tax').textContent = depth + ' / 7';
      host.querySelector('#fa-hud').innerHTML = '<span class="fa-chip">Од Царства (најшире) ка Врсти (плодно потомство) · Бинарна имена: Род + врста</span>';
      ctx.clearRect(0, 0, 760, 260); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 760, 260);
      for (var i = 0; i < depth; i++) {
        var r = ranks[i], w = 640 - i * 56, x = 380 - w / 2, y = 14 + i * 33;
        pill(ctx, x, y, w, 28, 8, r.c);
        txt(ctx, r.k + ':  ' + r[sp], 380, y + 14, { bold: true, align: 'center', size: 12, color: '#fff' });
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 5-3: PRVA POMOC & KLIMA (Klett 31-33) ====================
  _anims['5-3'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Стручна прва помоћ & Заштита здравља (Клет 31–33)</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-sc="sun">☀️ Сунчаница</button>' +
      '<button class="fa-tab" data-sc="tick">🦟 Крпељ</button>' +
      '<button class="fa-tab" data-sc="alk">🚫 Алкохол (мозак/јетра)</button></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var cv = host.querySelector('#fa-canvas'), ctx = setupCanvas(cv, 760, 260), raf;
    var sc = 'sun';
    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); sc = b.dataset.sc;
      });
    });
    function draw(now) {
      var data = {
        sun: { ok: ['1. Одмах преместити у хлад', '2. Скинути сувишну одећу', '3. Хладне облоге + вода (ако је при свести)', '4. По потреби звати ХИТНУ 194'], bad: 'НИКАД на директно сунце између 11 и 16 h!', col: '#d97706', title: 'Сунчаница / Топлотни удар (Клет 31–32)' },
        tick: { ok: ['1. Не дирати голим прстима', '2. Отићи у Дом здравља ради вађења', '3. Пратити кожу 30 дана (црвени прстен?)', '4. Носити дуге ногавице у трави'], bad: 'ЗАБРАЊЕНО мазање уљем, машћу или алкохолом!', col: '#059669', title: 'Убод крпеља и превенција Борелиозе' },
        alk: { ok: ['1. Изабрати спорт, друштво и хоби', '2. Вода и воће чувају тело младих', '3. Рећи јасно НЕ алкохолу', '4. Чувати бистре рефлексе и мозак'], bad: 'ОПАСНО: етанол оштећује мозак и изазива цирозу јетре!', col: '#e11d48', title: 'Штетност алкохолизма (Клет 33)' }
      }[sc];
      host.querySelector('#fa-hud').innerHTML = '<span class="fa-chip">' + data.title + ' · Хитна помоћ Србија: 194</span>';
      ctx.clearRect(0, 0, 760, 260); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 760, 260);
      pill(ctx, 36, 22, 688, 44, 14, data.col);
      txt(ctx, data.title, 380, 44, { bold: true, align: 'center', size: 15, color: '#fff' });
      for (var i = 0; i < data.ok.length; i++) {
        var pulse = 4 * Math.sin(now * 0.004 + i);
        pill(ctx, 48, 82 + i * 32, 410 + pulse, 26, 8, '#ecfdf5', '#10b981');
        txt(ctx, '✓ ' + data.ok[i], 62, 95 + i * 32, { bold: true, size: 12, color: '#065f46' });
      }
      pill(ctx, 480, 90, 240, 120, 18, '#fff1f2', '#e11d48');
      txt(ctx, '⚠️ ПАЗИ НА ЗАМКУ!', 600, 122, { bold: true, align: 'center', size: 13, color: '#9f1239' });
      txt(ctx, data.bad.slice(0, 30), 600, 152, { bold: true, align: 'center', size: 11, color: '#9f1239' });
      txt(ctx, data.bad.slice(30), 600, 174, { bold: true, align: 'center', size: 11, color: '#9f1239' });
      pill(ctx, 48, 218, 668, 28, 10, '#f0f9ff', '#0284c7');
      txt(ctx, '📞 БРОЈЕВИ ЗА ХИТНЕ СЛУЧАЈЕВЕ:   192 Полиција   ·   193 Ватрогасци   ·   194 Хитна помоћ', 380, 232, { bold: true, align: 'center', size: 12, color: '#0369a1' });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  return {
    registerAnimations: function (m) { Object.assign(_anims, m); },
    mountFormulaAnimation: function (host, key) {
      if (_anims[key]) return _anims[key](host);
      host.innerHTML = '<div style="padding:20px;text-align:center;">Интерактивна симулација</div>';
      return function () {};
    }
  };
})();
