(() => {
  const game = document.querySelector('#basketball-shot');
  if (!game) return;

  const button = game.querySelector('#basketball-button');
  const message = game.querySelector('#basketball-message');
  const score = game.querySelector('#basketball-score');
  const { t } = window.portfolioI18n;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const flightDuration = 680;
  let baskets = 0;
  let attempts = 0;
  let lastShot = null;

  function renderScore() {
    if (lastShot !== null) {
      message.textContent = lastShot ? t('Sayı!', 'Nice shot!') : t('Kaçtı.', 'Missed.');
    }
    score.textContent = t(`${baskets}/${attempts} isabet`, `${baskets}/${attempts} made`);
  }

  function finishShot(made) {
    lastShot = made;
    attempts += 1;
    if (made) baskets += 1;
    delete game.dataset.shot;
    button.removeAttribute('aria-disabled');
    renderScore();
  }

  button.addEventListener('click', () => {
    if (button.getAttribute('aria-disabled') === 'true') return;

    const made = Math.random() < .7;
    if (reducedMotion.matches) {
      finishShot(made);
      return;
    }

    button.setAttribute('aria-disabled', 'true');
    game.dataset.shot = made ? 'made' : 'missed';
    window.setTimeout(() => finishShot(made), flightDuration);
  });

  document.addEventListener('portfolio:languagechange', renderScore);
  game.style.setProperty('--basketball-flight', `${flightDuration}ms`);
  renderScore();
  game.closest('.hero').classList.add('has-basketball-shot');
  game.hidden = false;
})();
