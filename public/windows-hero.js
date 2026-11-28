const hero = document.querySelector('.windows-hero');
const slider = hero.querySelector('input');

function reveal() {
  hero.style.setProperty('--reveal', `${slider.value}%`);
  slider.setAttribute('aria-valuetext', `${100 - slider.valueAsNumber}% after cleaning`);
}

slider.addEventListener('input', reveal);
reveal();
slider.hidden = false;

const heroPhone = document.querySelector('#hero-phone a[href^="tel:"]');
const stickyHeader = document.querySelector('.site-header');
let navFrame = 0;
function syncNavTint() {
  stickyHeader.style.setProperty('--nav-scroll', `${Math.max(0, window.scrollY)}px`);
  navFrame = 0;
}
window.addEventListener('scroll', () => {
  if (!navFrame) navFrame = requestAnimationFrame(syncNavTint);
}, { passive: true });
syncNavTint();

let phoneObserver;
function watchHeroPhone() {
  phoneObserver?.disconnect();
  phoneObserver = new IntersectionObserver(([entry]) => {
    document.documentElement.classList.toggle('hero-phone-visible', entry.isIntersecting && entry.intersectionRatio >= .5);
  }, { rootMargin: `-${stickyHeader.offsetHeight}px 0px 0px`, threshold: .5 });
  phoneObserver.observe(heroPhone);
}
watchHeroPhone();
new ResizeObserver(watchHeroPhone).observe(stickyHeader);
