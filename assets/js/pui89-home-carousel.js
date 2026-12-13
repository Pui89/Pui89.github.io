/* Accessible six-product PUI89 homepage carousel. No external libraries. */
(() => {
  const carousel = document.querySelector('[data-pui89-carousel]');
  if (!carousel || carousel.dataset.initialized === 'true') return;
  carousel.dataset.initialized = 'true';
  const slides = Array.from(carousel.querySelectorAll('.pui89-carousel-slide'));
  const dots = Array.from(carousel.querySelectorAll('.pui89-carousel-dot'));
  const status = carousel.querySelector('.pui89-carousel-status');
  const previous = carousel.querySelector('[data-carousel-prev]');
  const next = carousel.querySelector('[data-carousel-next]');
  if (slides.length < 2) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = Math.max(0, slides.findIndex(slide => slide.classList.contains('is-active')));
  let timer = null;
  const language = document.documentElement.lang === 'th' ? 'th' : 'en';
  function show(nextIndex, announce = true) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.inert = !active;
    });
    dots.forEach((dot, i) => {
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (status && announce) {
      const title = slides[index].dataset.title || '';
      status.textContent = language === 'th' ? 'สไลด์ ' + (index + 1) + ' จาก ' + slides.length + ': ' + title : 'Slide ' + (index + 1) + ' of ' + slides.length + ': ' + title;
    }
  }
  function stop(){ if(timer){window.clearInterval(timer);timer=null;} }
  function start(){
    stop();
    if (!reduceMotion.matches && !document.hidden) timer = window.setInterval(() => show(index + 1), 5500);
  }
  previous?.addEventListener('click', () => {show(index - 1);start();});
  next?.addEventListener('click', () => {show(index + 1);start();});
  dots.forEach((dot, i) => dot.addEventListener('click', () => {show(i);start();}));
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);
  carousel.addEventListener('focusin', stop);
  carousel.addEventListener('focusout', event => {if(!carousel.contains(event.relatedTarget)) start();});
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  reduceMotion.addEventListener?.('change', start);
  let touchX = null;
  carousel.addEventListener('touchstart', event => {touchX=event.changedTouches[0]?.clientX ?? null;},{passive:true});
  carousel.addEventListener('touchend', event => {
    if(touchX===null)return;
    const delta=(event.changedTouches[0]?.clientX ?? touchX)-touchX;
    if(Math.abs(delta)>45){show(index+(delta<0?1:-1));start();}
    touchX=null;
  },{passive:true});
  show(index, false);
  start();
})();
