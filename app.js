/* Label It - object-labeling meme game. Plain JS, no dependencies. */
(function () {
  "use strict";

  var CONFIG = window.LABELIT_CONFIG || {};
  var TEMPLATES = window.LABELIT_TEMPLATES || [];
  var TOPICS = window.LABELIT_TOPICS || [];

  var MAX_LABELS = 8;
  var DEFAULT_SIZE = 0.055;   // font size as a fraction of image width
  var MAX_WIDTH = 0.4;        // label box max width as a fraction of image width
  var LINE_HEIGHT = 1.1;
  var PLAIN_PAD_X = 0.25;     // em
  var PLAIN_PAD_Y = 0.12;     // em
  var MEME_FONT = 'Anton, Impact, "Arial Black", sans-serif';
  var PLAIN_FONT = 'Arial, Helvetica, sans-serif';

  // ---------- storage helpers (never throw) ----------
  function store(key, val) { try { localStorage.setItem(key, val); } catch (e) { /* ignore */ } }
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  // ---------- DOM ----------
  function $(id) { return document.getElementById(id); }
  var stage = $("stage"), stageImg = $("stageImg"), layer = $("labelLayer");
  var labelList = $("labelList"), claimEl = $("claim"), shareMsg = $("shareMsg");

  // ---------- state ----------
  var state = {
    tIndex: 0,
    topic: null,
    style: load("labelit-style") === "plain" ? "plain" : "classic",
    selected: null,
    labelsByTemplate: {}
  };
  var nextId = 1;

  function cur() { return TEMPLATES[state.tIndex]; }
  function labels() { return state.labelsByTemplate[cur().id]; }

  function defaultLabels(t, withExamples) {
    return t.slots.map(function (s) {
      return { id: nextId++, text: withExamples ? s.example : "", x: s.x, y: s.y, size: s.size || DEFAULT_SIZE, w: s.w || MAX_WIDTH };
    });
  }

  function rand(n, avoid) {
    if (n <= 1) return 0;
    var r;
    do { r = Math.floor(Math.random() * n); } while (r === avoid);
    return r;
  }

  // ---------- template switching ----------
  function setTemplate(i) {
    state.tIndex = i;
    var t = cur();
    if (!state.labelsByTemplate[t.id]) state.labelsByTemplate[t.id] = defaultLabels(t, false);
    state.selected = null;
    stageImg.alt = t.name + " meme template. Labels are placed on top of it.";
    stageImg.src = t.file;
    $("templateName").textContent = t.name;
    $("corpusBadge").hidden = !t.corpus;
    claimEl.value = load("labelit-claim-" + t.id) || "";
    var thumbs = document.querySelectorAll(".thumb");
    for (var k = 0; k < thumbs.length; k++) {
      thumbs[k].setAttribute("aria-current", String(Number(thumbs[k].dataset.index) === i));
    }
    shareMsg.textContent = "";
    rebuildAll();
  }

  function setTopic() {
    var idx = rand(TOPICS.length, TOPICS.indexOf(state.topic));
    state.topic = TOPICS[idx];
    $("topicText").textContent = state.topic;
  }

  // ---------- rendering labels on the stage ----------
  function displayWidth() { return stageImg.clientWidth || stageImg.getBoundingClientRect().width || 0; }

  function labelText(l, n) { return l.text.trim() ? l.text : "Label " + n; }

  function styleLabelEl(el, l) {
    var w = displayWidth();
    var fs = Math.max(6, l.size * w);
    el.style.left = (l.x * 100) + "%";
    el.style.top = (l.y * 100) + "%";
    el.style.fontSize = fs + "px";
    el.style.maxWidth = ((l.w || MAX_WIDTH) * 100) + "%";
    if (state.style === "classic") {
      var o = Math.max(1, fs * 0.06);
      var s = [];
      for (var a = 0; a < 16; a++) {
        var ang = (a / 16) * Math.PI * 2;
        s.push((Math.cos(ang) * o).toFixed(2) + "px " + (Math.sin(ang) * o).toFixed(2) + "px 0 #000");
      }
      el.style.textShadow = s.join(",");
    } else {
      el.style.textShadow = "none";
    }
  }

  function rebuildStage() {
    layer.innerHTML = "";
    stage.classList.toggle("style-classic", state.style === "classic");
    stage.classList.toggle("style-plain", state.style === "plain");
    labels().forEach(function (l, i) {
      var el = document.createElement("div");
      el.className = "meme-label" + (l.text.trim() ? "" : " placeholder") + (state.selected === l.id ? " selected" : "");
      el.tabIndex = 0;
      el.dataset.id = l.id;
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", "Label " + (i + 1) + ": " + (l.text || "empty") + ". Drag, or use arrow keys to move.");
      el.textContent = labelText(l, i + 1);
      styleLabelEl(el, l);
      attachDrag(el, l);
      layer.appendChild(el);
    });
  }

  function labelEl(id) { return layer.querySelector('.meme-label[data-id="' + id + '"]'); }

  function restyleAll() {
    labels().forEach(function (l) { var el = labelEl(l.id); if (el) styleLabelEl(el, l); });
  }

  // ---------- side panel ----------
  function rebuildList() {
    labelList.innerHTML = "";
    var ls = labels();
    if (!ls.length) {
      var li0 = document.createElement("li");
      li0.innerHTML = '<p class="empty-note">No labels. Use "Add label".</p>';
      labelList.appendChild(li0);
    }
    ls.forEach(function (l, i) {
      var li = document.createElement("li");
      li.className = "label-row" + (state.selected === l.id ? " selected" : "");
      li.dataset.id = l.id;

      var num = document.createElement("span");
      num.className = "label-num";
      num.textContent = String(i + 1);
      num.setAttribute("aria-hidden", "true");

      var input = document.createElement("input");
      input.type = "text";
      input.value = l.text;
      input.maxLength = 80;
      input.placeholder = "Label " + (i + 1);
      var hint = cur().slots[i] ? " (" + cur().slots[i].hint + ")" : "";
      input.setAttribute("aria-label", "Text for label " + (i + 1) + hint);
      input.addEventListener("input", function () {
        l.text = input.value;
        var el = labelEl(l.id);
        if (el) {
          el.textContent = labelText(l, i + 1);
          el.classList.toggle("placeholder", !l.text.trim());
        }
      });
      input.addEventListener("focus", function () { select(l.id); });

      var rm = document.createElement("button");
      rm.type = "button";
      rm.className = "icon-btn";
      rm.innerHTML = "&times;";
      rm.setAttribute("aria-label", "Remove label " + (i + 1));
      rm.addEventListener("click", function () {
        var arr = labels();
        arr.splice(arr.indexOf(l), 1);
        if (state.selected === l.id) state.selected = null;
        rebuildAll();
      });

      var sizeWrap = document.createElement("label");
      sizeWrap.className = "size-wrap";
      sizeWrap.textContent = "Size";
      var range = document.createElement("input");
      range.type = "range";
      range.min = "0.025";
      range.max = "0.13";
      range.step = "0.005";
      range.value = String(l.size);
      range.setAttribute("aria-label", "Text size for label " + (i + 1));
      range.addEventListener("input", function () {
        l.size = parseFloat(range.value);
        var el = labelEl(l.id);
        if (el) styleLabelEl(el, l);
      });
      sizeWrap.appendChild(range);

      li.appendChild(num);
      li.appendChild(input);
      li.appendChild(rm);
      li.appendChild(document.createElement("span"));
      li.appendChild(sizeWrap);
      labelList.appendChild(li);
    });
    $("addLabel").disabled = ls.length >= MAX_LABELS;
  }

  function rebuildAll() { rebuildStage(); rebuildList(); }

  function select(id) {
    if (state.selected === id) return;
    state.selected = id;
    var els = layer.querySelectorAll(".meme-label");
    for (var i = 0; i < els.length; i++) els[i].classList.toggle("selected", Number(els[i].dataset.id) === id);
    var rows = labelList.querySelectorAll(".label-row");
    for (var j = 0; j < rows.length; j++) rows[j].classList.toggle("selected", Number(rows[j].dataset.id) === id);
  }

  // ---------- dragging (pointer events: mouse + touch + pen) ----------
  function clamp01(v) { return Math.min(1, Math.max(0, v)); }

  function attachDrag(el, l) {
    var drag = null;
    el.addEventListener("pointerdown", function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      select(l.id);
      el.focus({ preventScroll: true });
      var r = stageImg.getBoundingClientRect();
      drag = {
        pid: e.pointerId,
        offX: (e.clientX - r.left) / r.width - l.x,
        offY: (e.clientY - r.top) / r.height - l.y
      };
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      el.classList.add("dragging");
    });
    el.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.pid) return;
      e.preventDefault();
      var r = stageImg.getBoundingClientRect();
      if (!r.width || !r.height) return;
      l.x = clamp01((e.clientX - r.left) / r.width - drag.offX);
      l.y = clamp01((e.clientY - r.top) / r.height - drag.offY);
      el.style.left = (l.x * 100) + "%";
      el.style.top = (l.y * 100) + "%";
    });
    function end(e) {
      if (!drag || e.pointerId !== drag.pid) return;
      drag = null;
      el.classList.remove("dragging");
      try { el.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    }
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("focus", function () { select(l.id); });
    el.addEventListener("keydown", function (e) {
      var step = e.shiftKey ? 0.05 : 0.01;
      var moved = true;
      if (e.key === "ArrowLeft") l.x = clamp01(l.x - step);
      else if (e.key === "ArrowRight") l.x = clamp01(l.x + step);
      else if (e.key === "ArrowUp") l.y = clamp01(l.y - step);
      else if (e.key === "ArrowDown") l.y = clamp01(l.y + step);
      else if (e.key === "Enter") {
        var row = labelList.querySelector('.label-row[data-id="' + l.id + '"] input[type="text"]');
        if (row) row.focus();
        moved = false;
        e.preventDefault();
      } else moved = false;
      if (moved) {
        e.preventDefault();
        styleLabelEl(el, l);
      }
    });
  }

  // ---------- canvas export ----------
  function wrapLines(ctx, text, maxW) {
    var words = text.split(/\s+/).filter(Boolean);
    var lines = [], line = "";
    words.forEach(function (w) {
      var test = line ? line + " " + w : w;
      if (line && ctx.measureText(test).width > maxW) { lines.push(line); line = w; }
      else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      if (stageImg.complete && stageImg.naturalWidth && stageImg.getAttribute("src") === src) { resolve(stageImg); return; }
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error("Image failed to load")); };
      img.src = src;
    });
  }

  function renderBlob() {
    var t = cur();
    var fontReady = (state.style === "classic" && document.fonts && document.fonts.load)
      ? document.fonts.load('40px "Anton"').catch(function () {}) : Promise.resolve();
    return Promise.all([loadImage(t.file), fontReady]).then(function (res) {
      var img = res[0];
      var W = img.naturalWidth, H = img.naturalHeight;
      var canvas = document.createElement("canvas");
      canvas.width = W; canvas.height = H;
      var ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, W, H);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      labels().forEach(function (l) {
        if (!l.text.trim()) return;
        var fs = l.size * W;
        var classic = state.style === "classic";
        var text = classic ? l.text.toUpperCase() : l.text;
        ctx.font = classic ? fs + "px " + MEME_FONT : "bold " + fs + "px " + PLAIN_FONT;
        var padX = classic ? 0 : PLAIN_PAD_X * fs;
        var padY = classic ? 0 : PLAIN_PAD_Y * fs;
        var lines = wrapLines(ctx, text, (l.w || MAX_WIDTH) * W - 2 * padX);
        var lh = fs * LINE_HEIGHT;
        var totalH = lines.length * lh;
        var cx = l.x * W, cy = l.y * H;
        if (!classic) {
          var maxLine = 0;
          lines.forEach(function (ln) { maxLine = Math.max(maxLine, ctx.measureText(ln).width); });
          ctx.fillStyle = "#fff";
          ctx.fillRect(cx - maxLine / 2 - padX, cy - totalH / 2 - padY, maxLine + 2 * padX, totalH + 2 * padY);
        }
        lines.forEach(function (ln, i) {
          var y = cy - totalH / 2 + lh * (i + 0.5);
          if (classic) {
            ctx.lineJoin = "round";
            ctx.miterLimit = 2;
            ctx.lineWidth = fs * 0.12;
            ctx.strokeStyle = "#000";
            ctx.strokeText(ln, cx, y);
            ctx.fillStyle = "#fff";
          } else {
            ctx.fillStyle = "#000";
          }
          ctx.fillText(ln, cx, y);
        });
      });
      return new Promise(function (resolve, reject) {
        canvas.toBlob(function (b) { b ? resolve(b) : reject(new Error("Export failed")); }, "image/png");
      });
    });
  }

  function say(msg, warn) {
    shareMsg.textContent = msg;
    shareMsg.classList.toggle("warn", !!warn);
  }

  function hasText() { return labels().some(function (l) { return l.text.trim(); }); }

  function download() {
    if (!hasText()) say("Tip: type some labels first. Empty labels are left off the image.", true);
    renderBlob().then(function (blob) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "label-it-" + cur().id + ".png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
      if (hasText()) say("Downloaded. Now open the Padlet and upload it.");
    }).catch(function (e) { say("Could not make the image: " + e.message, true); });
  }

  function copyImage() {
    var unsupported = "Copying images is not supported in this browser. Download instead, then upload.";
    if (!navigator.clipboard || !navigator.clipboard.write || typeof window.ClipboardItem === "undefined") {
      say(unsupported, true);
      return;
    }
    var item;
    try {
      // Passing a promise keeps Safari's user-gesture requirement satisfied.
      item = new ClipboardItem({ "image/png": renderBlob() });
    } catch (e) {
      say(unsupported, true);
      return;
    }
    navigator.clipboard.write([item]).then(function () {
      say("Copied. Paste it into a new Padlet post.");
    }).catch(function () { say(unsupported, true); });
  }

  // ---------- reveal ----------
  var revealEl = $("reveal"), lastFocus = null;
  function openReveal() {
    var txt = claimEl.value.trim();
    $("revealText").textContent = txt || "No claim written yet. Type it in the box first.";
    lastFocus = document.activeElement;
    revealEl.hidden = false;
    revealEl.tabIndex = -1;
    revealEl.focus();
  }
  function closeReveal() {
    if (revealEl.hidden) return;
    revealEl.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // ---------- timer ----------
  var ROUND = CONFIG.ROUND_SECONDS || 300;
  var timer = { remaining: ROUND, endAt: null, iv: null };
  function fmt(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function drawTimer() {
    var d = $("timerDisplay");
    d.textContent = timer.remaining <= 0 ? "Time!" : fmt(timer.remaining);
    d.classList.toggle("done", timer.remaining <= 0);
  }
  function tick() {
    timer.remaining = (timer.endAt - Date.now()) / 1000;
    if (timer.remaining <= 0) { timer.remaining = 0; pauseTimer(); }
    drawTimer();
  }
  function startTimer() {
    if (timer.remaining <= 0) timer.remaining = ROUND;
    timer.endAt = Date.now() + timer.remaining * 1000;
    timer.iv = setInterval(tick, 250);
    $("timerToggle").textContent = "Pause";
    drawTimer();
  }
  function pauseTimer() {
    clearInterval(timer.iv); timer.iv = null;
    $("timerToggle").textContent = timer.remaining <= 0 ? "Start" : "Resume";
  }
  function resetTimer() {
    clearInterval(timer.iv); timer.iv = null;
    timer.remaining = ROUND;
    $("timerToggle").textContent = "Start";
    drawTimer();
  }

  // ---------- gallery + credits ----------
  function buildGallery() {
    var g = $("gallery");
    TEMPLATES.forEach(function (t, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "thumb";
      b.dataset.index = i;
      b.setAttribute("aria-label", "Use template: " + t.name);
      var img = document.createElement("img");
      img.src = t.file;
      img.alt = "";
      img.loading = "lazy";
      var name = document.createElement("span");
      name.className = "thumb-name";
      name.textContent = t.name;
      b.appendChild(img);
      b.appendChild(name);
      if (t.corpus) {
        var badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = "In our corpus";
        b.appendChild(badge);
      }
      b.addEventListener("click", function () {
        setTemplate(i);
        stage.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      g.appendChild(b);
    });
    var c = $("creditLinks");
    TEMPLATES.forEach(function (t, i) {
      var a = document.createElement("a");
      a.href = t.credit;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = t.name;
      c.appendChild(a);
      if (i < TEMPLATES.length - 1) c.appendChild(document.createTextNode(", "));
    });
  }

  function setStyle(s) {
    state.style = s;
    store("labelit-style", s);
    var btns = document.querySelectorAll(".seg-btn");
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute("aria-checked", String(btns[i].dataset.style === s));
    rebuildStage();
  }

  // ---------- wire up ----------
  function init() {
    if (!TEMPLATES.length) return;
    buildGallery();

    $("padletLink").href = CONFIG.PADLET_URL || "#";
    $("slideshowLink").href = CONFIG.PADLET_SLIDESHOW_URL || CONFIG.PADLET_URL || "#";

    var how = $("howTo");
    if (!load("labelit-visited")) { how.open = true; store("labelit-visited", "1"); }

    $("dealBtn").addEventListener("click", function () { setTopic(); setTemplate(rand(TEMPLATES.length, state.tIndex)); });
    $("redrawTopic").addEventListener("click", setTopic);
    $("redrawTemplate").addEventListener("click", function () { setTemplate(rand(TEMPLATES.length, state.tIndex)); });

    $("addLabel").addEventListener("click", function () {
      var ls = labels();
      if (ls.length >= MAX_LABELS) return;
      var off = (ls.length % 4) * 0.06;
      var l = { id: nextId++, text: "", x: 0.5, y: 0.4 + off, size: DEFAULT_SIZE, w: MAX_WIDTH };
      ls.push(l);
      state.selected = l.id;
      rebuildAll();
      var input = labelList.querySelector('.label-row[data-id="' + l.id + '"] input[type="text"]');
      if (input) input.focus();
    });
    function typedLabels() {
      var ls = state.labelsByTemplate[cur().id] || [];
      return ls.some(function (l) { return l.text && l.text.trim(); });
    }
    $("exampleBtn").addEventListener("click", function () {
      if (typedLabels() && !window.confirm("Replace your labels with the example?")) return;
      state.labelsByTemplate[cur().id] = defaultLabels(cur(), true);
      state.selected = null;
      rebuildAll();
    });
    $("clearBtn").addEventListener("click", function () {
      if (typedLabels() && !window.confirm("Clear all labels on this template?")) return;
      state.labelsByTemplate[cur().id] = defaultLabels(cur(), false);
      state.selected = null;
      rebuildAll();
    });

    var segs = document.querySelectorAll(".seg-btn");
    for (var i = 0; i < segs.length; i++) {
      segs[i].addEventListener("click", function (e) { setStyle(e.currentTarget.dataset.style); });
    }

    claimEl.addEventListener("input", function () { store("labelit-claim-" + cur().id, claimEl.value); });
    $("revealBtn").addEventListener("click", openReveal);
    revealEl.addEventListener("click", closeReveal);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeReveal(); });

    $("downloadBtn").addEventListener("click", download);
    $("copyBtn").addEventListener("click", copyImage);

    $("timerToggle").addEventListener("click", function () { timer.iv ? pauseTimer() : startTimer(); });
    $("timerReset").addEventListener("click", resetTimer);
    timer.remaining = ROUND;
    drawTimer();

    stageImg.addEventListener("load", restyleAll);
    if (window.ResizeObserver) new ResizeObserver(restyleAll).observe(stageImg);
    else window.addEventListener("resize", restyleAll);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(restyleAll);

    setTemplate(0);
    setStyle(state.style);
  }

  init();
})();
