const videoFrame = document.querySelector('[data-video-frame]');
const videoPlay = document.querySelector('[data-video-play]');
const videoStatus = document.querySelector('[data-video-status]');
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
  player.src = videoPlay.dataset.videoSrc;
  player.focus();
  player.play().catch(() => {
    // Os controles nativos permitem iniciar o vídeo manualmente.
  });
});

const mobilePurchase = document.querySelector('[data-mobile-purchase]');
const hero = document.querySelector('.hero');
const offerCard = document.querySelector('.offer-card');

if ('IntersectionObserver' in window) {
  const visibility = new Map([[hero, true], [offerCard, false]]);

  const purchaseObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) visibility.set(entry.target, entry.isIntersecting);
    mobilePurchase.hidden = visibility.get(hero) || visibility.get(offerCard);
  }, { rootMargin: '0px 0px -62px 0px', threshold: 0 });

  purchaseObserver.observe(hero);
  purchaseObserver.observe(offerCard);
}
