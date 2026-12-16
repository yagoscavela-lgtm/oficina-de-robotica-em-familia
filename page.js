const videoFrame = document.querySelector('[data-media-window]');
const videoPlay = document.querySelector('[data-media-start]');
const videoStatus = document.querySelector('[data-media-notice]');
videoPlay.addEventListener('click', () => {
  videoStatus.textContent = '';
  const player = document.createElement('video');
  player.controls = true;
  player.playsInline = true;
  player.tabIndex = 0;
  player.setAttribute('aria-label', 'Demonstração de robótica de papelão');
  player.addEventListener('error', () => {
    videoFrame.replaceChildren(videoPlay);
    videoStatus.textContent = 'Não foi possível carregar o vídeo. Tente novamente.';
    videoPlay.focus();
  }, { once: true });

  videoFrame.replaceChildren(player);
  player.src = videoPlay.dataset.mediaSource;
  player.focus();
  player.play().catch(() => {
    // Os controles nativos permitem iniciar o vídeo manualmente.
  });
});

const mobilePurchase = document.querySelector('[data-mobile-offer]');
const hero = document.querySelector('.opening');
const offerCard = document.querySelector('.guide-summary');

if ('IntersectionObserver' in window) {
  const visibility = new Map([[hero, true], [offerCard, false]]);

  const purchaseObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) visibility.set(entry.target, entry.isIntersecting);
    mobilePurchase.hidden = visibility.get(hero) || visibility.get(offerCard);
  }, { rootMargin: '0px 0px -62px 0px', threshold: 0 });

  purchaseObserver.observe(hero);
  purchaseObserver.observe(offerCard);
}

for (const trigger of document.querySelectorAll('[data-open-dialog]')) {
  trigger.addEventListener('click', () => {
    const dialog = document.getElementById(trigger.dataset.openDialog);
    dialog.showModal();
  });
}
