(() => {
  const game = document.querySelector('#basketball-shot');
  if (!game) return;

  const button = game.querySelector('#basketball-button');
  const meter = game.querySelector('#basketball-meter');
  const message = game.querySelector('#basketball-message');
  const score = game.querySelector('#basketball-score');
  const { t } = window.portfolioI18n;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const flightDuration = 680;
  const sweepDuration = 950;
  const targetCenter = 67;
  const minimumTargetHalfWidth = 3;
  const results = {
    made: ['Sayı!', 'Nice shot!'],
    missed: ['Kısa kaldı.', 'Short.'],
    long: ['Fazla güçlü.', 'Too much power.']
  };
  let baskets = 0;
  let attempts = 0;
  let targetHalfWidth = 9;
  let lastShot = null;
  let aim = null;
  let power = 0;
  let frame;
  let inFlight = false;

  function onTarget(value) {
    return Math.abs(value - targetCenter) <= targetHalfWidth;
  }

  function renderTarget() {
    meter.style.setProperty('--shot-zone-start', `${targetCenter - targetHalfWidth}%`);
    meter.style.setProperty('--shot-zone-end', `${targetCenter + targetHalfWidth}%`);
  }

  function renderPower(value) {
    power = value;
    const inZone = onTarget(value);
    meter.style.setProperty('--shot-power', `${value}%`);
    meter.toggleAttribute('data-on-target', inZone);
    meter.setAttribute('aria-valuenow', value);
    meter.setAttribute('aria-valuetext', inZone
      ? t(`Yüzde ${value}, hedef aralıkta`, `${value} percent, in the target zone`)
      : t(`Yüzde ${value}`, `${value} percent`));
  }

  function powerAt(time) {
    const progress = Math.max(0, time - aim.startedAt) / sweepDuration % 2;
    return Math.round((1 - Math.abs(1 - progress)) * 100);
  }

  function updateAim(time) {
    renderPower(powerAt(time));
    frame = requestAnimationFrame(updateAim);
  }

  function startAim(input, id) {
    if (aim || inFlight) return false;
    aim = { input, id, startedAt: performance.now() };
    game.dataset.charging = '';
    renderPower(0);
    frame = requestAnimationFrame(updateAim);
    return true;
  }

  function stopAim() {
    cancelAnimationFrame(frame);
    aim = null;
    delete game.dataset.charging;
  }

  function cancelAim() {
    if (!aim) return;
    const { input, id } = aim;
    stopAim();
    if (input === 'pointer' && button.hasPointerCapture(id)) button.releasePointerCapture(id);
    renderPower(0);
  }

  function renderScore() {
    if (lastShot !== null) {
      message.textContent = t(...results[lastShot]);
    }
    score.textContent = t(`${baskets}/${attempts} isabet`, `${baskets}/${attempts} made`);
  }

  function finishShot(result) {
    lastShot = result;
    attempts += 1;
    if (result === 'made') baskets += 1;
    inFlight = false;
    delete game.dataset.shot;
    button.removeAttribute('aria-disabled');
    if (result === 'made' && targetHalfWidth > minimumTargetHalfWidth) {
      targetHalfWidth -= 1;
      renderTarget();
      renderPower(0);
    }
    renderScore();
  }

  function shoot() {
    const releasedPower = powerAt(performance.now());
    const result = onTarget(releasedPower) ? 'made' : releasedPower < targetCenter ? 'missed' : 'long';
    stopAim();
    renderPower(releasedPower);
    if (reducedMotion.matches) {
      finishShot(result);
      return;
    }

    inFlight = true;
    button.setAttribute('aria-disabled', 'true');
    game.dataset.shot = result;
    window.setTimeout(() => finishShot(result), flightDuration);
  }

  button.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    if (startAim('pointer', event.pointerId)) button.setPointerCapture(event.pointerId);
  });
  button.addEventListener('pointerup', (event) => {
    if (aim?.input === 'pointer' && aim.id === event.pointerId) shoot();
  });
  for (const type of ['pointercancel', 'lostpointercapture']) {
    button.addEventListener(type, (event) => {
      if (aim?.input === 'pointer' && aim.id === event.pointerId) cancelAim();
    });
  }
  button.addEventListener('contextmenu', (event) => event.preventDefault());

  const isShotKey = (event) => event.key === ' ' || event.key === 'Enter';
  button.addEventListener('keydown', (event) => {
    if (!isShotKey(event)) return;
    event.preventDefault();
    if (!event.repeat) startAim('key', event.key);
  });
  button.addEventListener('keyup', (event) => {
    if (!isShotKey(event)) return;
    event.preventDefault();
    if (aim?.input === 'key' && aim.id === event.key) shoot();
  });
  button.addEventListener('blur', () => {
    if (aim?.input === 'key' || aim?.input === 'activation') cancelAim();
  });
  button.addEventListener('click', (event) => {
    // Assistive activation can send a click without pointer or key events.
    if (event.detail !== 0) return;
    if (aim?.input === 'activation') shoot();
    else startAim('activation');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') cancelAim();
  });
  window.addEventListener('blur', cancelAim);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAim();
  });

  document.addEventListener('portfolio:languagechange', () => {
    renderPower(power);
    renderScore();
  });
  game.style.setProperty('--basketball-flight', `${flightDuration}ms`);
  renderTarget();
  renderPower(0);
  renderScore();
  game.closest('.hero').classList.add('has-basketball-shot');
  game.hidden = false;
})();
