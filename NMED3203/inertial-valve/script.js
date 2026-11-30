// ==========================================
// 1. DESIGN OBJECT (Tasarım ve Kural Ayarları)
// ==========================================
const DESIGN = {
  cupWidth: 140,
  cupHeight: 260,
  normalFlowRate: 1.8,
  targetRatio: 0.75,
  targetTolerance: 12,
  valveInertiaMs: 550,
  surgeMultiplier: 1.6,
  colors: {
    waterNormal: '#38bdf8',
    waterOverflown: '#ef4444',
    waterSuccess: '#22c55e',
    targetLine: '#22c55e',
    userReleaseMarker: '#f59e0b',
    glassOutline: '#94a3b8'
  }
};

// ==========================================
// 2. STATE (Sistem Durumu)
// ==========================================
const state = {
  waterHeight: 0,
  isInputActive: false,
  userReleasedAt: null,
  isValveClosingLag: false,
  isFinished: false,
  inertiaTimeoutId: null
};

// DOM ve Canvas Hazırlığı
const canvas = document.getElementById('fillCanvas');
const ctx = canvas.getContext('2d');
const fillBtn = document.getElementById('btn-fill');
const resetBtn = document.getElementById('btn-reset');
const statusMsg = document.getElementById('status-message');
const valReleaseEl = document.getElementById('val-release');
const valFinalEl = document.getElementById('val-final');

// ==========================================
// 3. INPUT (Girdileri Dinleme)
// ==========================================
function initInputListeners() {
  fillBtn.addEventListener('mousedown', startFilling);
  window.addEventListener('mouseup', stopFilling);

  fillBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    startFilling();
  });
  window.addEventListener('touchend', stopFilling);

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !e.repeat && document.activeElement !== resetBtn) {
      e.preventDefault();
      fillBtn.classList.add('is-active');
      startFilling();
    }
    if (e.key === 'r' || e.key === 'R') {
      resetSystem();
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') {
      fillBtn.classList.remove('is-active');
      stopFilling();
    }
  });

  resetBtn.addEventListener('click', resetSystem);
}

function startFilling() {
  if (state.isFinished || state.isInputActive) return;
  state.isInputActive = true;
  statusMsg.textContent = "System Status: Valve open. Liquid flowing...";
  statusMsg.style.color = DESIGN.colors.waterNormal;
}

function stopFilling() {
  if (!state.isInputActive || state.isFinished) return;
  state.isInputActive = false;
  
  state.userReleasedAt = state.waterHeight;
  valReleaseEl.textContent = `${Math.round(state.userReleasedAt)}px`;

  if (state.waterHeight > DESIGN.cupHeight * 0.4) {
    triggerValveInertia();
  } else {
    finalizeAttempt();
  }
}

// ==========================================
// 4. RULE (Tasarım Kuralları ve Düzeltilmiş Mantık)
// ==========================================
function triggerValveInertia() {
  state.isValveClosingLag = true;
  statusMsg.textContent = "WARNING: Valve inertia active! Flow override in progress...";
  statusMsg.style.color = "#f59e0b";

  state.inertiaTimeoutId = setTimeout(() => {
    state.isValveClosingLag = false;
    finalizeAttempt();
  }, DESIGN.valveInertiaMs);
}

// DÜZELTME: requestAnimationFrame döngüsü isFinished olsa bile kapanmaz,
// böylece reset sonrası yeni denemeler sorunsuz çalışır.
function updateSimulation() {
  if (!state.isFinished) {
    if (state.isInputActive) {
      state.waterHeight += DESIGN.normalFlowRate;
    } else if (state.isValveClosingLag) {
      state.waterHeight += DESIGN.normalFlowRate * DESIGN.surgeMultiplier;
    }

    if (state.waterHeight >= DESIGN.cupHeight) {
      state.waterHeight = DESIGN.cupHeight;
      if (state.isValveClosingLag) {
        clearTimeout(state.inertiaTimeoutId);
        state.isValveClosingLag = false;
      }
      finalizeAttempt();
    }
  }

  render();
  requestAnimationFrame(updateSimulation);
}

function finalizeAttempt() {
  state.isFinished = true;
  valFinalEl.textContent = `${Math.round(state.waterHeight)}px`;

  const targetPx = DESIGN.cupHeight * DESIGN.targetRatio;
  const isTargetHit = Math.abs(state.waterHeight - targetPx) <= DESIGN.targetTolerance;

  if (state.waterHeight >= DESIGN.cupHeight) {
    statusMsg.textContent = "OUTCOME: Vessel overflown! Valve failed to close in time.";
    statusMsg.style.color = DESIGN.colors.waterOverflown;
  } else if (isTargetHit) {
    statusMsg.textContent = "OUTCOME: Target reached successfully.";
    statusMsg.style.color = DESIGN.colors.waterSuccess;
  } else {
    statusMsg.textContent = "OUTCOME: Fill stopped prematurely.";
    statusMsg.style.color = DESIGN.colors.userReleaseMarker;
  }
}

function resetSystem() {
  if (state.inertiaTimeoutId) clearTimeout(state.inertiaTimeoutId);
  
  state.waterHeight = 0;
  state.isInputActive = false;
  state.userReleasedAt = null;
  state.isValveClosingLag = false;
  state.isFinished = false;

  valReleaseEl.textContent = "--";
  valFinalEl.textContent = "--";
  statusMsg.textContent = "System Status: Awaiting user action.";
  statusMsg.style.color = "#f8fafc";
}

// ==========================================
// 5. OUTPUT (Canvas Render İşlemleri)
// ==========================================
function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const startX = (canvas.width - DESIGN.cupWidth) / 2;
  const startY = (canvas.height - DESIGN.cupHeight) / 2;
  const targetY = startY + (DESIGN.cupHeight * (1 - DESIGN.targetRatio));

  // Hedef Çizgi
  ctx.strokeStyle = DESIGN.colors.targetLine;
  ctx.lineWidth = 3;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(startX - 15, targetY);
  ctx.lineTo(startX + DESIGN.cupWidth + 15, targetY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = DESIGN.colors.targetLine;
  ctx.font = "11px monospace";
  ctx.fillText("TARGET LINE", startX + DESIGN.cupWidth + 20, targetY + 4);

  // Su
  if (state.waterHeight > 0) {
    const currentWaterY = startY + (DESIGN.cupHeight - state.waterHeight);
    
    ctx.fillStyle = state.waterHeight >= DESIGN.cupHeight 
      ? DESIGN.colors.waterOverflown 
      : DESIGN.colors.waterNormal;

    ctx.fillRect(startX, currentWaterY, DESIGN.cupWidth, state.waterHeight);
  }

  // Kullanıcının bıraktığı çizgi
  if (state.userReleasedAt !== null) {
    const releaseY = startY + (DESIGN.cupHeight - state.userReleasedAt);
    
    ctx.strokeStyle = DESIGN.colors.userReleaseMarker;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX, releaseY);
    ctx.lineTo(startX + DESIGN.cupWidth, releaseY);
    ctx.stroke();

    ctx.fillStyle = DESIGN.colors.userReleaseMarker;
    ctx.font = "10px monospace";
    ctx.fillText("▲ YOUR RELEASE", startX - 95, releaseY + 3);
  }

  // Bardak
  ctx.strokeStyle = DESIGN.colors.glassOutline;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(startX, startY + DESIGN.cupHeight);
  ctx.lineTo(startX + DESIGN.cupWidth, startY + DESIGN.cupHeight);
  ctx.lineTo(startX + DESIGN.cupWidth, startY);
  ctx.stroke();
}

// Uygulamayı Başlat
initInputListeners();
resetSystem();
requestAnimationFrame(updateSimulation);