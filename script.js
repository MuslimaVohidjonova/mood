(function () {
  const THEME_KEY = "girl_mood_diary_theme";
  const NIGHT_KEY = "girl_mood_diary_night";
  const BOARD_KEY = "girl_mood_diary_board_items";
  const DRAWING_KEY = "girl_mood_diary_board_drawing";
  const PIN_KEY = "girl_mood_diary_pin_code";
  const ENTRIES_KEY = "girl_mood_diary_entries_v1";
  const PLANS_KEY = "girl_mood_diary_plans_v1";

  function safeSetStorage(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (err) {
      alert("Не хватает места в памяти браузера для сохранения такого большого файла.");
      return false;
    }
  }

  function updateDatePill() {
    const now = new Date();
    const label = "📅 " + now.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    const b = document.getElementById("boardAutoDateBadge");
    const d = document.getElementById("diaryAutoDateBadge");
    if (b) b.textContent = label;
    if (d) d.textContent = label;
  }
  updateDatePill();

  const themeSelect = document.getElementById("themeSelect");
  const savedTheme = localStorage.getItem(THEME_KEY) || "blossom";
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (themeSelect) {
    themeSelect.value = savedTheme;
    themeSelect.addEventListener("change", function (e) {
      document.documentElement.setAttribute("data-theme", e.target.value);
      localStorage.setItem(THEME_KEY, e.target.value);
    });
  }

  const nightBtn = document.getElementById("nightDraftBtn");
  function setNightMode(enabled) {
    document.body.classList.toggle("night-mode", enabled);
    localStorage.setItem(NIGHT_KEY, enabled ? "1" : "0");
    if (nightBtn) nightBtn.textContent = enabled ? "🌙 Ночь: вкл" : "🌙 Ночной режим";
  }
  setNightMode(localStorage.getItem(NIGHT_KEY) === "1");
  if (nightBtn) {
    nightBtn.addEventListener("click", function () {
      setNightMode(!document.body.classList.contains("night-mode"));
    });
  }

  const lightboxModal = document.getElementById("imageLightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  function openLightbox(src) {
    if (!src || !lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
  }
  function closeLightbox() {
    if (!lightboxModal || !lightboxImg) return;
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }
  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener("click", function (e) {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  const boardView = document.getElementById("boardView");
  const pinGateView = document.getElementById("pinGateView");
  const diaryView = document.getElementById("diaryView");
  const navBoardBtn = document.getElementById("navBoardBtn");
  const navDiaryBtn = document.getElementById("navDiaryBtn");
  const pinGateTitle = document.getElementById("pinGateTitle");
  const pinGateSubtitle = document.getElementById("pinGateSubtitle");
  const pinInput = document.getElementById("pinInput");
  const pinConfirmInput = document.getElementById("pinConfirmInput");
  const pinErrorText = document.getElementById("pinErrorText");
  const pinSubmitBtn = document.getElementById("pinSubmitBtn");

  let diaryUnlocked = false;

  function showBoard() {
    diaryUnlocked = false;
    boardView.classList.remove("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.add("hidden");
    navBoardBtn.classList.add("active");
    navDiaryBtn.classList.remove("active");
    syncDrawCanvasSize();
  }

  function showPinGate() {
    boardView.classList.add("hidden");
    diaryView.classList.add("hidden");
    pinGateView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");

    const savedPin = localStorage.getItem(PIN_KEY);
    pinInput.value = "";
    pinConfirmInput.value = "";
    pinErrorText.classList.add("hidden");

    if (!savedPin) {
      pinGateTitle.textContent = "Придумай ПИН-код для дневника";
      pinGateSubtitle.textContent = "Он защитит твои записи при входе.";
      pinConfirmInput.classList.remove("hidden");
      pinConfirmInput.required = true;
      pinSubmitBtn.textContent = "Создать ПИН и войти";
    } else {
      pinGateTitle.textContent = "Вход в личный дневник";
      pinGateSubtitle.textContent = "Введи ПИН-код, чтобы открыть свои записи.";
      pinConfirmInput.classList.add("hidden");
      pinConfirmInput.required = false;
      pinSubmitBtn.textContent = "Открыть дневник";
    }
  }

  function openDiary() {
    boardView.classList.add("hidden");
    pinGateView.classList.add("hidden");
    diaryView.classList.remove("hidden");
    navBoardBtn.classList.remove("active");
    navDiaryBtn.classList.add("active");
    renderPlans();
    renderEntries();
  }

  navBoardBtn.addEventListener("click", showBoard);
  navDiaryBtn.addEventListener("click", function () {
    diaryUnlocked = false;
    showPinGate();
  });
  document.getElementById("lockDiaryBtn").addEventListener("click", showBoard);

  document.getElementById("pinGateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const savedPin = localStorage.getItem(PIN_KEY);
    const entered = pinInput.value.trim();

    if (!savedPin) {
      const confirmVal = pinConfirmInput.value.trim();
      if (entered.length < 4) {
        pinErrorText.textContent = "ПИН-код должен быть не короче 4 символов.";
        pinErrorText.classList.remove("hidden");
        return;
      }
      if (entered !== confirmVal) {
        pinErrorText.textContent = "ПИН-коды не совпадают.";
        pinErrorText.classList.remove("hidden");
        return;
      }
      localStorage.setItem(PIN_KEY, entered);
      diaryUnlocked = true;
      openDiary();
      return;
    }

    if (entered !== savedPin) {
      pinErrorText.textContent = "Неверный ПИН-код.";
      pinErrorText.classList.remove("hidden");
      return;
    }

    diaryUnlocked = true;
    openDiary();
  });

  const togglePlanBtn = document.getElementById("togglePlanBtn");
  const planBox = document.getElementById("planBox");
  togglePlanBtn.addEventListener("click", function () {
    planBox.classList.toggle("open");
  });

  function loadPlans() {
    try {
      return JSON.parse(localStorage.getItem(PLANS_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }
  function savePlans(list) {
    safeSetStorage(PLANS_KEY, JSON.stringify(list));
  }
  function renderPlans() {
    const listEl = document.getElementById("planList");
    if (!listEl) return;
    const plans = loadPlans();
    listEl.innerHTML = "";
    plans.forEach(function (plan, idx) {
      const li = document.createElement("li");
      li.className = "plan-item";
      const span = document.createElement("span");
      span.className = "plan-text" + (plan.done ? " crossed" : "");
      span.textContent = plan.title;
      span.addEventListener("click", function () {
        plans[idx].done = !plans[idx].done;
        savePlans(plans);
        renderPlans();
      });
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function () {
        plans.splice(idx, 1);
        savePlans(plans);
        renderPlans();
      });
      li.append(span, delBtn);
      listEl.appendChild(li);
    });
  }

  document.getElementById("addPlanForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const inp = document.getElementById("planInput");
    const title = inp.value.trim();
    if (!title) return;
    const plans = loadPlans();
    plans.unshift({ id: Date.now(), title: title, done: false });
    savePlans(plans);
    inp.value = "";
    renderPlans();
  });

  function loadEntries() {
    try {
      return JSON.parse(localStorage.getItem(ENTRIES_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }
  function saveEntries(list) {
    return safeSetStorage(ENTRIES_KEY, JSON.stringify(list));
  }

  function renderEntries() {
    const container = document.getElementById("entriesList");
    if (!container) return;
    const entries = loadEntries();
    container.innerHTML = "";

    if (!entries.length) {
      const card = document.createElement("div");
      card.className = "card";
      const p = document.createElement("p");
      p.className = "subtitle";
      p.textContent = "Пока записей нет. Напиши первую запись или отправь момент с борда.";
      card.appendChild(p);
      container.appendChild(card);
      return;
    }

    entries.forEach(function (entry) {
      const card = document.createElement("article");
      card.className = "entry-card";

      const top = document.createElement("div");
      top.className = "entry-top";

      const info = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.textContent = entry.title;
      const meta = document.createElement("div");
      meta.className = "entry-meta";
      meta.textContent = entry.created_at;
      info.append(h3, meta);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn";
      delBtn.textContent = "Удалить";
      delBtn.addEventListener("click", function () {
        const next = loadEntries().filter(function (it) { return it.id !== entry.id; });
        saveEntries(next);
        renderEntries();
      });

      top.append(info, delBtn);
      card.appendChild(top);

      if (entry.content) {
        const body = document.createElement("p");
        body.className = "entry-body";
        body.textContent = entry.content;
        card.appendChild(body);
      }

      if (entry.drawing_data) {
        const img = document.createElement("img");
        img.src = entry.drawing_data;
        img.alt = "";
        img.className = "entry-sketch";
        img.addEventListener("click", function () {
          openLightbox(entry.drawing_data);
        });
        card.appendChild(img);
      }

      container.appendChild(card);
    });
  }

  document.getElementById("newEntryForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const titleInp = document.getElementById("entryTitleInput");
    const contentInp = document.getElementById("entryContentInput");
    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      created_at: new Date().toLocaleString("ru-RU"),
      title: titleInp.value.trim(),
      content: contentInp.value.trim(),
      drawing_data: null
    });
    if (saveEntries(entries)) {
      titleInp.value = "";
      contentInp.value = "";
      renderEntries();
    }
  });

  // --- ХОЛСТ, ФИГУРЫ И ПОДСКАЗКА ---
  const boardContainer = document.getElementById("canvas");
  const drawCanvas = document.getElementById("drawCanvas");
  const previewCanvas = document.getElementById("previewCanvas");
  const itemsLayer = document.getElementById("itemsLayer");
  const drawCtx = drawCanvas.getContext("2d");
  const previewCtx = previewCanvas.getContext("2d");

  const toggleDrawBtn = document.getElementById("toggleDrawBtn");
  const toggleEraserBtn = document.getElementById("toggleEraserBtn");
  const fillCanvasBtn = document.getElementById("fillCanvasBtn");
  const shapeSelect = document.getElementById("shapeSelect");
  const toggleShapeHintBtn = document.getElementById("toggleShapeHintBtn");
  const brushColorInput = document.getElementById("brushColorInput");
  const brushSizeInput = document.getElementById("brushSizeInput");
  const brushSizePreview = document.getElementById("brushSizePreview");
  const brushSizeValue = document.getElementById("brushSizeValue");
  const clearDrawingBtn = document.getElementById("clearDrawingBtn");

  let drawingEnabled = false;
  let eraserEnabled = false;
  let shapeHintEnabled = true;
  let isStroking = false;
  let hasDrawnStroke = false;
  let canvasDpr = 1;
  let shapeStart = null;
  let shapeCurrent = null;

  function getSelectedShape() {
    if (eraserEnabled) return "free";
    return (shapeSelect && shapeSelect.value) || "free";
  }

  function updateBrushPreview() {
    const size = Math.max(1, Math.min(48, Number(brushSizeInput && brushSizeInput.value) || 6));
    if (brushSizeValue) brushSizeValue.textContent = size + "px";
    if (brushSizePreview) {
      const dot = Math.max(4, Math.min(34, size));
      brushSizePreview.style.width = dot + "px";
      brushSizePreview.style.height = dot + "px";
      brushSizePreview.style.background = (brushColorInput && brushColorInput.value) || "#ec4899";
      brushSizePreview.classList.toggle("eraser-mode", eraserEnabled);
    }
  }
  if (brushSizeInput) brushSizeInput.addEventListener("input", updateBrushPreview);
  if (brushColorInput) brushColorInput.addEventListener("input", updateBrushPreview);
  updateBrushPreview();

  function clearPreview() {
    previewCtx.save();
    previewCtx.setTransform(1, 0, 0, 1, 0, 0);
    previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
    previewCtx.restore();
  }

  function traceShape(ctx, shapeType, p1, p2) {
    const minX = Math.min(p1.x, p2.x);
    const minY = Math.min(p1.y, p2.y);
    const w = Math.abs(p2.x - p1.x);
    const h = Math.abs(p2.y - p1.y);
    ctx.beginPath();

    if (shapeType === "line") {
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
    } else if (shapeType === "rect") {
      ctx.rect(minX, minY, w, h);
    } else if (shapeType === "circle") {
      ctx.ellipse(minX + w / 2, minY + h / 2, Math.max(1, w / 2), Math.max(1, h / 2), 0, 0, Math.PI * 2);
    } else if (shapeType === "triangle") {
      ctx.moveTo(minX + w / 2, minY);
      ctx.lineTo(minX + w, minY + h);
      ctx.lineTo(minX, minY + h);
      ctx.closePath();
    } else if (shapeType === "arrow") {
      const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      const head = Math.min(28, Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y) * 0.32));
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.moveTo(p2.x, p2.y);
      ctx.lineTo(p2.x - head * Math.cos(angle - Math.PI / 6), p2.y - head * Math.sin(angle - Math.PI / 6));
      ctx.moveTo(p2.x, p2.y);
      ctx.lineTo(p2.x - head * Math.cos(angle + Math.PI / 6), p2.y - head * Math.sin(angle + Math.PI / 6));
    } else if (shapeType === "star") {
      const cx = minX + w / 2;
      const cy = minY + h / 2;
      const rx = Math.max(4, w / 2);
      const ry = Math.max(4, h / 2);
      for (let i = 0; i < 10; i++) {
        const rad = (i * Math.PI) / 5 - Math.PI / 2;
        const outer = i % 2 === 0;
        const px = cx + Math.cos(rad) * (outer ? rx : rx * 0.42);
        const py = cy + Math.sin(rad) * (outer ? ry : ry * 0.42);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }
  }

  function renderShapeHint(shapeType, p1, p2) {
    clearPreview();
    const col = (brushColorInput && brushColorInput.value) || "#ec4899";
    const lw = Number(brushSizeInput && brushSizeInput.value) || 6;

    previewCtx.save();
    previewCtx.strokeStyle = col;
    if (shapeHintEnabled) {
      previewCtx.lineWidth = Math.max(1.5, Math.min(lw, 4));
      previewCtx.setLineDash([6, 5]);
      traceShape(previewCtx, shapeType, p1, p2);
      previewCtx.stroke();

      const minX = Math.min(p1.x, p2.x);
      const minY = Math.min(p1.y, p2.y);
      const w = Math.round(Math.abs(p2.x - p1.x));
      const h = Math.round(Math.abs(p2.y - p1.y));
      const label = w + " × " + h + " px";

      previewCtx.setLineDash([]);
      previewCtx.font = "600 12px system-ui, sans-serif";
      const boxW = previewCtx.measureText(label).width + 14;
      const boxH = 22;
      const boxX = Math.max(6, Math.min(minX, boardContainer.clientWidth - boxW - 6));
      const boxY = minY > 30 ? minY - 28 : Math.min(boardContainer.clientHeight - boxH - 6, Math.max(p1.y, p2.y) + 8);
      previewCtx.fillStyle = "rgba(59, 29, 43, 0.86)";
      previewCtx.fillRect(boxX, boxY, boxW, boxH);
      previewCtx.fillStyle = "#ffffff";
      previewCtx.fillText(label, boxX + 7, boxY + 15);
    } else {
      previewCtx.lineWidth = lw;
      previewCtx.lineCap = "round";
      previewCtx.lineJoin = "round";
      traceShape(previewCtx, shapeType, p1, p2);
      previewCtx.stroke();
    }
    previewCtx.restore();
  }

  function commitShape(shapeType, p1, p2) {
    drawCtx.save();
    drawCtx.globalCompositeOperation = "source-over";
    drawCtx.strokeStyle = (brushColorInput && brushColorInput.value) || "#ec4899";
    drawCtx.lineWidth = Number(brushSizeInput && brushSizeInput.value) || 6;
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    traceShape(drawCtx, shapeType, p1, p2);
    drawCtx.stroke();
    drawCtx.restore();
    hasDrawnStroke = true;
    safeSetStorage(DRAWING_KEY, drawCanvas.toDataURL("image/png"));
  }

  function syncDrawCanvasSize() {
    const cssW = Math.max(1, boardContainer.clientWidth);
    const cssH = Math.max(1, boardContainer.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(cssW * dpr);
    const h = Math.round(cssH * dpr);
    if (drawCanvas.width === w && drawCanvas.height === h && canvasDpr === dpr) return;

    const prev = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : localStorage.getItem(DRAWING_KEY);
    canvasDpr = dpr;
    drawCanvas.width = w;
    drawCanvas.height = h;
    previewCanvas.width = w;
    previewCanvas.height = h;
    drawCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    previewCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (prev) {
      const img = new Image();
      img.onload = function () {
        drawCtx.save();
        drawCtx.setTransform(1, 0, 0, 1, 0, 0);
        drawCtx.drawImage(img, 0, 0, w, h);
        drawCtx.restore();
        hasDrawnStroke = true;
      };
      img.src = prev;
    }
  }

  function syncButtons() {
    boardContainer.classList.toggle("drawing-active", drawingEnabled || eraserEnabled);
    toggleDrawBtn.classList.toggle("active-tool", drawingEnabled && !eraserEnabled);
    toggleDrawBtn.textContent = drawingEnabled && !eraserEnabled ? "✏️ Рисую: вкл" : "✏️ Рисовать";
    toggleEraserBtn.classList.toggle("active-tool", eraserEnabled);
    toggleShapeHintBtn.classList.toggle("active-tool", shapeHintEnabled);
    toggleShapeHintBtn.textContent = shapeHintEnabled ? "💡 Подсказка: вкл" : "💡 Подсказка: выкл";
    updateBrushPreview();
  }

  function setDrawActive(active) {
    drawingEnabled = active;
    if (!active) eraserEnabled = false;
    isStroking = false;
    shapeStart = null;
    shapeCurrent = null;
    clearPreview();
    syncButtons();
    syncDrawCanvasSize();
  }

  toggleDrawBtn.addEventListener("click", function () {
    if (drawingEnabled && !eraserEnabled) setDrawActive(false);
    else {
      eraserEnabled = false;
      setDrawActive(true);
    }
  });

  toggleEraserBtn.addEventListener("click", function () {
    if (eraserEnabled) setDrawActive(false);
    else {
      eraserEnabled = true;
      drawingEnabled = true;
      isStroking = false;
      clearPreview();
      syncButtons();
      syncDrawCanvasSize();
    }
  });

  shapeSelect.addEventListener("change", function () {
    if (shapeSelect.value !== "free") {
      eraserEnabled = false;
      setDrawActive(true);
    }
  });

  toggleShapeHintBtn.addEventListener("click", function () {
    shapeHintEnabled = !shapeHintEnabled;
    syncButtons();
    if (isStroking && shapeStart && shapeCurrent && getSelectedShape() !== "free") {
      renderShapeHint(getSelectedShape(), shapeStart, shapeCurrent);
    }
  });

  fillCanvasBtn.addEventListener("click", function () {
    syncDrawCanvasSize();
    drawCtx.save();
    drawCtx.globalCompositeOperation = "source-over";
    drawCtx.fillStyle = brushColorInput.value || "#ec4899";
    drawCtx.fillRect(0, 0, boardContainer.clientWidth, boardContainer.clientHeight);
    drawCtx.restore();
    hasDrawnStroke = true;
    safeSetStorage(DRAWING_KEY, drawCanvas.toDataURL("image/png"));
  });

  clearDrawingBtn.addEventListener("click", function () {
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreview();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
  });

  function getPoint(clientX, clientY) {
    const r = previewCanvas.getBoundingClientRect();
    return { x: clientX - r.left, y: clientY - r.top };
  }

  function onDown(clientX, clientY) {
    if (!drawingEnabled && !eraserEnabled) return;
    isStroking = true;
    const pt = getPoint(clientX, clientY);
    const sh = getSelectedShape();
    if (sh !== "free") {
      shapeStart = pt;
      shapeCurrent = pt;
      renderShapeHint(sh, shapeStart, shapeCurrent);
      return;
    }
    hasDrawnStroke = true;
    drawCtx.save();
    drawCtx.globalCompositeOperation = eraserEnabled ? "destination-out" : "source-over";
    drawCtx.strokeStyle = eraserEnabled ? "rgba(0,0,0,1)" : (brushColorInput.value || "#ec4899");
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    drawCtx.beginPath();
    drawCtx.moveTo(pt.x, pt.y);
    drawCtx.lineTo(pt.x + 0.1, pt.y + 0.1);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function onMove(clientX, clientY) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking) return;
    const pt = getPoint(clientX, clientY);
    const sh = getSelectedShape();
    if (sh !== "free") {
      shapeCurrent = pt;
      renderShapeHint(sh, shapeStart, shapeCurrent);
      return;
    }
    drawCtx.save();
    drawCtx.globalCompositeOperation = eraserEnabled ? "destination-out" : "source-over";
    drawCtx.strokeStyle = eraserEnabled ? "rgba(0,0,0,1)" : (brushColorInput.value || "#ec4899");
    drawCtx.lineWidth = Number(brushSizeInput.value) || 6;
    drawCtx.lineCap = "round";
    drawCtx.lineJoin = "round";
    drawCtx.lineTo(pt.x, pt.y);
    drawCtx.stroke();
    drawCtx.restore();
  }

  function onUp() {
    if (!isStroking) return;
    const sh = getSelectedShape();
    isStroking = false;
    if (sh !== "free") {
      clearPreview();
      if (shapeStart && shapeCurrent) commitShape(sh, shapeStart, shapeCurrent);
      shapeStart = null;
      shapeCurrent = null;
      return;
    }
    drawCtx.closePath();
    safeSetStorage(DRAWING_KEY, drawCanvas.toDataURL("image/png"));
  }

  previewCanvas.addEventListener("mousedown", function (e) { onDown(e.clientX, e.clientY); });
  document.addEventListener("mousemove", function (e) { onMove(e.clientX, e.clientY); });
  document.addEventListener("mouseup", onUp);

  previewCanvas.addEventListener("touchstart", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !e.touches[0]) return;
    e.preventDefault();
    onDown(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });
  document.addEventListener("touchmove", function (e) {
    if ((!drawingEnabled && !eraserEnabled) || !isStroking || !e.touches[0]) return;
    e.preventDefault();
    onMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });
  document.addEventListener("touchend", onUp);
  window.addEventListener("resize", syncDrawCanvasSize);

  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(BOARD_KEY) || "[]");
  } catch (err) {
    items = [];
  }

  function saveItems() {
    return safeSetStorage(BOARD_KEY, JSON.stringify(items));
  }

  function renderBoard() {
    itemsLayer.innerHTML = "";
    items.forEach(function (item) {
      const el = document.createElement("div");
      el.className = "board-item";
      el.style.left = (item.x || 24) + "px";
      el.style.top = (item.y || 24) + "px";

      if (item.type === "image") {
        const img = document.createElement("img");
        img.src = item.content;
        img.alt = "";
        img.addEventListener("click", function (e) {
          e.stopPropagation();
          openLightbox(item.content);
        });
        el.appendChild(img);
      } else if (item.type === "video") {
        const vid = document.createElement("video");
        vid.src = item.content;
        vid.controls = true;
        vid.playsInline = true;
        el.appendChild(vid);
      } else {
        const txt = document.createElement("div");
        txt.textContent = item.content;
        el.appendChild(txt);
      }

      const tools = document.createElement("div");
      tools.className = "item-tools";
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "tool-btn";
      delBtn.textContent = "×";
      delBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        items = items.filter(function (it) { return it !== item; });
        saveItems();
        renderBoard();
      });
      tools.appendChild(delBtn);
      el.appendChild(tools);

      let dx = 0;
      let dy = 0;
      let dragging = false;
      el.addEventListener("mousedown", function (e) {
        if (e.target.closest(".tool-btn") || e.target.tagName === "VIDEO") return;
        dragging = true;
        const r = el.getBoundingClientRect();
        dx = e.clientX - r.left;
        dy = e.clientY - r.top;
      });
      document.addEventListener("mousemove", function (e) {
        if (!dragging) return;
        const cr = itemsLayer.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - cr.left - dx, itemsLayer.clientWidth - el.offsetWidth));
        const y = Math.max(0, Math.min(e.clientY - cr.top - dy, itemsLayer.clientHeight - el.offsetHeight));
        el.style.left = x + "px";
        el.style.top = y + "px";
        item.x = Math.round(x);
        item.y = Math.round(y);
      });
      document.addEventListener("mouseup", function () {
        if (dragging) {
          dragging = false;
          saveItems();
        }
      });

      itemsLayer.appendChild(el);
    });
  }

  document.getElementById("addNoteBtn").addEventListener("click", function () {
    const inp = document.getElementById("noteInput");
    const val = inp.value.trim();
    if (!val) return;
    items.push({ type: "note", content: val, x: 24 + ((items.length * 26) % 240), y: 24 + ((items.length * 22) % 180) });
    if (saveItems()) {
      inp.value = "";
      renderBoard();
    } else items.pop();
  });

  const mediaInput = document.getElementById("mediaFileInput");
  const mediaName = document.getElementById("mediaFileName");
  mediaInput.addEventListener("change", function () {
    const f = mediaInput.files && mediaInput.files[0];
    mediaName.textContent = f ? f.name : "Выбрать фото или видео";
  });

  document.getElementById("addMediaBtn").addEventListener("click", function () {
    const f = mediaInput.files && mediaInput.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      const type = f.type.startsWith("video/") ? "video" : "image";
      items.push({ type: type, content: ev.target.result, x: 28, y: 28 });
      if (saveItems()) {
        mediaInput.value = "";
        mediaName.textContent = "Выбрать фото или видео";
        renderBoard();
      } else items.pop();
    };
    reader.readAsDataURL(f);
  });

  document.getElementById("clearBoardBtn").addEventListener("click", function () {
    items = [];
    saveItems();
    renderBoard();
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreview();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawActive(false);
  });

  document.getElementById("sendToDiaryBtn").addEventListener("click", function () {
    const notes = items.filter(function (i) { return i.type === "note"; }).map(function (i) { return "«" + i.content + "»"; });
    const snap = hasDrawnStroke ? drawCanvas.toDataURL("image/png") : null;
    const entries = loadEntries();
    entries.unshift({
      id: Date.now(),
      created_at: new Date().toLocaleString("ru-RU"),
      title: "Момент с борда настроения",
      content: notes.length ? ("Заметки: " + notes.join(", ")) : "Сохранено с борда настроения",
      drawing_data: snap
    });
    if (!saveEntries(entries)) return;
    items = [];
    saveItems();
    renderBoard();
    drawCtx.save();
    drawCtx.setTransform(1, 0, 0, 1, 0, 0);
    drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    drawCtx.restore();
    clearPreview();
    hasDrawnStroke = false;
    localStorage.removeItem(DRAWING_KEY);
    setDrawActive(false);
    showPinGate();
  });

  syncDrawCanvasSize();
  renderBoard();
})();
