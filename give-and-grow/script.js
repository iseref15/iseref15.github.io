"use strict";

// ============================================================
// 1. DESIGN — ayarlanabilir bütün temel tasarım kararları burada.
// mode: "accumulation" toplam koşulu, "sequence" sıra koşuludur.
// ============================================================
const DESIGN = {
  mode: "accumulation",
  colors: {
    background: "#090d16",
    backgroundSoft: "#0d1421",
    panel: "#111a28",
    panelRaised: "#172334",
    text: "#f0f1e8",
    muted: "#a2afbd",
    dim: "#718194",
    accent: "#b8e4c5",
    glow: "#a6ead3",
    petal: "#e8cce8",
    border: "rgba(190, 213, 214, 0.16)",
    focusRing: "#f5d28c"
  },
  sizes: {
    sceneMinHeight: "420px",
    plantWidth: "min(76%, 330px)",
    hotspotSize: "76px",
    pageMaxWidth: "1180px",
    panelRadius: "22px",
    contentGap: "28px"
  },
  timing: {
    // Eylem sonrasında kontrol kilidi ve tepki animasyonunun süresi.
    responseMs: 720,
    // Arka plan yıldızları ve sisinin hareket hızı.
    ambientMs: 16000
  },
  thresholds: {
    // Biriken etki koşulunda her eylemden gereken sayı.
    accumulationPerAction: 1,
    // Aynı eylem bu sayıya ulaşırsa bakım aşırıya kaçar ve bitki zarar görür.
    excessAtCount: 2,
    // Son eylem geçmişinde görünen yuva sayısı.
    visibleHistoryLength: 3
  },
  rules: {
    accumulation: {
      // Sırası fark etmeksizin bu üç eylemin her biri bir kez gerekir.
      requiredActions: ["water", "rest", "light"]
    },
    sequence: {
      // Sıralı koşulda çiçeği olgunlaştıran tek sıra.
      pattern: ["water", "rest", "light"]
    },
    // Aynı eylemi fazla tekrarlamanın bitkide oluşturduğu sonuç.
    excessOutcomes: {
      water: "rotten",
      light: "dry",
      rest: "fallen"
    }
  },
  actions: {
    water: { label: "Water", symbol: "滴", response: "A little water reaches the roots. The soil can still breathe." },
    rest: { label: "Rest", symbol: "☾", response: "A quiet moment steadies the stem." },
    light: { label: "Light", symbol: "✳", response: "A gentle beam reaches the leaves. Keep the light balanced." }
  },
  messages: {
    initial: "The garden is still. Offer one gesture at a time, and notice how it responds.",
    seed: "A seed, waiting",
    sprout: "A first sign of life",
    leaves: "Leaves turn toward the night",
    bud: "A flower holds its breath",
    bloom: "The flower matures. Each gesture arrived in the right balance.",
    rotten: "Too much water. The roots are drowning, and the flower is beginning to rot. Reset to try again.",
    dry: "Too much light. The leaves are drying out. Reset to begin again.",
    fallen: "Too much rest. The stem has lost its strength and toppled over. Reset to begin again.",
    outOfOrder: "The gestures arrived in the wrong order. The flower stays closed. Reset to try a new combination.",
    paused: "The garden is paused. Resume when you are ready.",
    completedHint: "This attempt has ended. Reset the garden to begin again.",
    failedHint: "This attempt has ended. Reset the garden to begin again.",
    outOfOrderHint: "The sequence is complete, but the flower did not mature. Reset to try again.",
    readyHint: "A little care helps. Too much of one thing can harm the plant.",
    pausedHint: "The garden's memory is preserved while paused."
  }
};

// ============================================================
// 2. STATE — etkileşimin belleği; sunucuya ya da diske yazılmaz.
// ============================================================
const state = {
  counts: { water: 0, rest: 0, light: 0 },
  history: [],
  lastAction: "none",
  growthStage: 0,
  sequenceProgress: 0,
  isBloomed: false,
  failureType: null,
  isOutOfOrder: false,
  isPaused: false,
  isResponding: false,
  responseTimer: null,
  responseStartedAt: null,
  responseRemainingMs: DESIGN.timing.responseMs
};

// ============================================================
// 3. INPUT — düğmeler ve tüm girişlerin ortak işlem yolu.
// ============================================================
const gardenScene = document.getElementById("gardenScene");
const actionButtons = Array.from(document.querySelectorAll("[data-action]"));
const pauseButton = document.getElementById("pauseButton");
const pauseLabel = document.getElementById("pauseLabel");
const pauseIcon = document.getElementById("pauseIcon");
const resetButton = document.getElementById("resetButton");

function isTerminalState() {
  return state.isBloomed || state.failureType !== null || state.isOutOfOrder;
}

function dispatchAction(action) {
  // Animasyon, duraklatma veya bitmiş bir deneme sırasında yeni eylem alınmaz.
  if (state.isPaused || state.isResponding || isTerminalState()) return;
  if (!Object.prototype.hasOwnProperty.call(DESIGN.actions, action)) return;

  const result = RULE.applyAction(action);
  if (result.bloomed) state.isBloomed = true;
  if (result.failure) state.failureType = result.failure;
  if (result.outOfOrder) state.isOutOfOrder = true;

  OUTPUT.render();
  OUTPUT.playResponse();
  startResponseLock();
}

function startResponseLock() {
  state.isResponding = true;
  state.responseRemainingMs = DESIGN.timing.responseMs;
  armResponseTimer();
  OUTPUT.renderControls();
}

function armResponseTimer() {
  if (state.responseTimer !== null || state.isPaused || !state.isResponding) return;
  state.responseStartedAt = performance.now();
  state.responseTimer = window.setTimeout(() => {
    state.responseTimer = null;
    state.responseStartedAt = null;
    state.responseRemainingMs = 0;
    state.isResponding = false;
    gardenScene.classList.remove("is-responding");
    OUTPUT.renderControls();
  }, Math.max(0, state.responseRemainingMs));
}

function togglePause() {
  if (isTerminalState()) return;
  if (!state.isPaused) {
    state.isPaused = true;
    if (state.responseTimer !== null) {
      window.clearTimeout(state.responseTimer);
      state.responseTimer = null;
      const elapsed = performance.now() - state.responseStartedAt;
      state.responseRemainingMs = Math.max(0, state.responseRemainingMs - elapsed);
      state.responseStartedAt = null;
    }
    gardenScene.classList.add("is-paused");
  } else {
    state.isPaused = false;
    gardenScene.classList.remove("is-paused");
    if (state.isResponding) {
      if (state.responseRemainingMs <= 0) {
        state.isResponding = false;
        gardenScene.classList.remove("is-responding");
      } else {
        armResponseTimer();
      }
    }
  }
  OUTPUT.render();
}

function resetGarden() {
  // Sıfırlama, duraklatılmışken bile çalışır ve bekleyen zamanlayıcıyı iptal eder.
  if (state.responseTimer !== null) window.clearTimeout(state.responseTimer);
  state.counts.water = 0;
  state.counts.rest = 0;
  state.counts.light = 0;
  state.history = [];
  state.lastAction = "none";
  state.growthStage = 0;
  state.sequenceProgress = 0;
  state.isBloomed = false;
  state.failureType = null;
  state.isOutOfOrder = false;
  state.isPaused = false;
  state.isResponding = false;
  state.responseTimer = null;
  state.responseStartedAt = null;
  state.responseRemainingMs = DESIGN.timing.responseMs;
  gardenScene.classList.remove("is-paused", "is-responding", "is-bloomed", "is-rotten", "is-dry", "is-fallen", "is-out-of-order");
  OUTPUT.render();
}

actionButtons.forEach((button) => {
  button.addEventListener("click", () => dispatchAction(button.dataset.action));
});
pauseButton.addEventListener("click", togglePause);
resetButton.addEventListener("click", resetGarden);

// ============================================================
// 4. RULE — eylem geçmişine göre bitkinin sonucunu hesaplar.
// Bu bölüm görünümden ayrıdır; sadece state ve DESIGN kurallarını kullanır.
// ============================================================
const RULE = {
  applyAction(action) {
    state.counts[action] += 1;
    state.history.push(action);
    state.lastAction = action;

    const required = DESIGN.rules.accumulation.requiredActions;
    // Bitkinin görsel büyüme aşaması, kaç farklı eylem denendiğine bağlıdır.
    state.growthStage = required.filter((name) => state.counts[name] > 0).length;

    // Aşırı tekrar, ilgili eylemin olumsuz sonucunu hemen başlatır.
    const excessAt = Math.max(2, Number(DESIGN.thresholds.excessAtCount) || 2);
    if (state.counts[action] >= excessAt) {
      return {
        bloomed: false,
        failure: DESIGN.rules.excessOutcomes[action],
        outOfOrder: false
      };
    }

    let bloomed = false;
    if (DESIGN.mode === "accumulation") {
      const target = Math.max(1, Number(DESIGN.thresholds.accumulationPerAction) || 1);
      // Tam doğru kombinasyon: istenen sayıda her eylem, başka fazlalık olmadan.
      bloomed = required.every((name) => state.counts[name] === target);
    } else if (DESIGN.mode === "sequence") {
      const pattern = DESIGN.rules.sequence.pattern;
      if (action === pattern[state.sequenceProgress]) {
        state.sequenceProgress += 1;
      } else {
        state.sequenceProgress = action === pattern[0] ? 1 : 0;
      }
      bloomed = state.sequenceProgress === pattern.length;

      // Üç farklı eylem de kullanıldı ama sıra tamamlanmadıysa deneme biter.
      // Bu, aynı üç hareketin sırasının sonucu nasıl değiştirdiğini görünür kılar.
      const allActionsUsed = required.every((name) => state.counts[name] === 1);
      if (!bloomed && allActionsUsed) {
        return { bloomed: false, failure: null, outOfOrder: true };
      }
    } else {
      // Bilinmeyen modda güvenli varsayılan: biriken etki kuralı.
      const target = Math.max(1, Number(DESIGN.thresholds.accumulationPerAction) || 1);
      bloomed = required.every((name) => state.counts[name] === target);
    }

    return { bloomed, failure: null, outOfOrder: false };
  }
};

// ============================================================
// 5. OUTPUT — state değerlerini erişilebilir arayüze yansıtır.
// ============================================================
const stateTitle = document.getElementById("stateTitle");
const stageLabel = document.getElementById("stageLabel");
const historyTrail = document.getElementById("historyTrail");
const feedbackText = document.getElementById("feedbackText");
const controlHint = document.getElementById("controlHint");

const OUTPUT = {
  applyDesignSettings() {
    const root = document.documentElement;
    const vars = {
      "--color-background": DESIGN.colors.background,
      "--color-background-soft": DESIGN.colors.backgroundSoft,
      "--color-panel": DESIGN.colors.panel,
      "--color-panel-raised": DESIGN.colors.panelRaised,
      "--color-text": DESIGN.colors.text,
      "--color-muted": DESIGN.colors.muted,
      "--color-dim": DESIGN.colors.dim,
      "--color-accent": DESIGN.colors.accent,
      "--color-glow": DESIGN.colors.glow,
      "--color-petal": DESIGN.colors.petal,
      "--color-border": DESIGN.colors.border,
      "--focus-ring": DESIGN.colors.focusRing,
      "--scene-min-height": DESIGN.sizes.sceneMinHeight,
      "--plant-width": DESIGN.sizes.plantWidth,
      "--hotspot-size": DESIGN.sizes.hotspotSize,
      "--page-max-width": DESIGN.sizes.pageMaxWidth,
      "--panel-radius": DESIGN.sizes.panelRadius,
      "--content-gap": DESIGN.sizes.contentGap,
      "--response-duration": `${DESIGN.timing.responseMs}ms`,
      "--ambient-duration": `${DESIGN.timing.ambientMs}ms`
    };
    Object.entries(vars).forEach(([name, value]) => root.style.setProperty(name, value));
  },

  render() {
    gardenScene.dataset.stage = String(state.growthStage);
    gardenScene.dataset.lastAction = state.lastAction;
    gardenScene.dataset.outcome = state.failureType || (state.isBloomed ? "bloomed" : state.isOutOfOrder ? "out-of-order" : "growing");
    gardenScene.classList.toggle("is-bloomed", state.isBloomed);
    gardenScene.classList.toggle("is-rotten", state.failureType === "rotten");
    gardenScene.classList.toggle("is-dry", state.failureType === "dry");
    gardenScene.classList.toggle("is-fallen", state.failureType === "fallen");
    gardenScene.classList.toggle("is-out-of-order", state.isOutOfOrder);
    gardenScene.classList.toggle("is-paused", state.isPaused);

    if (state.isBloomed) {
      stateTitle.textContent = "A mature flower";
      stageLabel.textContent = "MATURE";
      feedbackText.textContent = DESIGN.messages.bloom;
      controlHint.textContent = DESIGN.messages.completedHint;
    } else if (state.failureType) {
      const failureTitles = { rotten: "The roots are rotting", dry: "The leaves are drying", fallen: "The stem has fallen" };
      const failureLabels = { rotten: "ROTTEN", dry: "DRY", fallen: "FALLEN" };
      stateTitle.textContent = failureTitles[state.failureType] || "The plant is struggling";
      stageLabel.textContent = failureLabels[state.failureType] || "DAMAGED";
      feedbackText.textContent = DESIGN.messages[state.failureType];
      controlHint.textContent = DESIGN.messages.failedHint;
    } else if (state.isOutOfOrder) {
      stateTitle.textContent = "A closed flower";
      stageLabel.textContent = "OUT OF ORDER";
      feedbackText.textContent = DESIGN.messages.outOfOrder;
      controlHint.textContent = DESIGN.messages.outOfOrderHint;
    } else if (state.isPaused) {
      feedbackText.textContent = DESIGN.messages.paused;
      controlHint.textContent = DESIGN.messages.pausedHint;
      this.renderStageText();
    } else {
      const latest = state.lastAction === "none" ? DESIGN.messages.initial : DESIGN.actions[state.lastAction].response;
      feedbackText.textContent = latest;
      controlHint.textContent = DESIGN.messages.readyHint;
      this.renderStageText();
    }

    this.renderHistory();
    this.renderControls();
  },

  renderStageText() {
    const stages = [DESIGN.messages.seed, DESIGN.messages.sprout, DESIGN.messages.leaves, DESIGN.messages.bud];
    const labels = ["SEED", "SPROUT", "LEAVES", "BUD"];
    stateTitle.textContent = stages[Math.min(state.growthStage, stages.length - 1)];
    stageLabel.textContent = labels[Math.min(state.growthStage, labels.length - 1)];
  },

  renderHistory() {
    const limit = Math.max(1, Number(DESIGN.thresholds.visibleHistoryLength) || 3);
    const recent = state.history.slice(-limit);
    const slots = [];
    for (let index = 0; index < limit; index += 1) {
      const actionName = recent[index];
      if (actionName) {
        const action = DESIGN.actions[actionName];
        slots.push(`<div class="history-slot" aria-label="${action.label}"><span class="history-symbol" aria-hidden="true">${action.symbol}</span><span class="history-word">${action.label.toUpperCase()}</span></div>`);
      } else {
        slots.push('<div class="history-slot is-empty" aria-label="Empty gesture slot"><span class="history-symbol" aria-hidden="true">·</span><span class="history-word">EMPTY</span></div>');
      }
    }
    historyTrail.innerHTML = slots.join("");
    historyTrail.setAttribute("aria-label", recent.length ? `Recent gestures: ${recent.map((name) => DESIGN.actions[name].label).join(", ")}` : "No gestures yet");
  },

  renderControls() {
    const terminal = isTerminalState();
    const lockActions = state.isPaused || state.isResponding || terminal;
    actionButtons.forEach((button) => { button.disabled = lockActions; });
    pauseButton.disabled = terminal;
    pauseLabel.textContent = state.isPaused ? "Resume" : "Pause";
    pauseIcon.textContent = state.isPaused ? "▶" : "Ⅱ";
    pauseButton.setAttribute("aria-pressed", String(state.isPaused));
  },

  playResponse() {
    gardenScene.classList.remove("is-responding");
    // Aynı sınıfla art arda gelen animasyonu yeniden başlatmak için tarayıcıya stil okuması yaptırılır.
    void gardenScene.offsetWidth;
    gardenScene.classList.add("is-responding");
  }
};

OUTPUT.applyDesignSettings();
OUTPUT.render();
