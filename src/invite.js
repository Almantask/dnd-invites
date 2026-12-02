(() => {
  const env = document.getElementById('env');
  const seal = document.getElementById('seal');
  const letter = document.getElementById('letter');

  seal.addEventListener('click', () => {
    env.classList.add('open');
    letter.hidden = false;
    seal.setAttribute('tabindex', '-1');
    seal.setAttribute('aria-hidden', 'true');
    letter.querySelector('.langs button[aria-pressed="true"]').focus({ preventScroll: true });
  });

  const buttons = letter.querySelectorAll('.langs button');
  const texts = letter.querySelectorAll('[data-text]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      texts.forEach((t) => { t.hidden = t.dataset.text !== lang; });
    });
  });
})();
