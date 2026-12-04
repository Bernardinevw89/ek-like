const menu = document.querySelector('#mobile-menu');
const trigger = document.querySelector('.menu-trigger');

if (menu && trigger && typeof menu.showModal === 'function') {
  const mobile = window.matchMedia('(max-width: 880px)');
  document.documentElement.classList.add('drawer-ready');

  trigger.addEventListener('click', () => {
    menu.showModal();
    trigger.setAttribute('aria-expanded', 'true');
  });

  menu.addEventListener('close', () => trigger.setAttribute('aria-expanded', String(menu.open)));
  menu.querySelector('.menu-close').addEventListener('click', () => menu.close());

  menu.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) {
      menu.close();
      const target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
      return;
    }

    if (event.target === menu && event.clientX < menu.getBoundingClientRect().left) {
      menu.close();
    }
  });

  mobile.addEventListener('change', event => {
    if (!event.matches && menu.open) menu.close();
  });
}

const hero = document.querySelector('.hero-media');

if (hero && 'IntersectionObserver' in window) {
  let isInView = false;

  function updateMotion() {
    hero.classList.toggle('is-playing', isInView && !document.hidden);
  }

  const heroObserver = new IntersectionObserver(([entry]) => {
    isInView = entry.intersectionRatio >= 0.2;
    updateMotion();
  }, { threshold: 0.2 });

  document.addEventListener('visibilitychange', updateMotion);
  heroObserver.observe(hero);
}

const booking = document.querySelector('.booking');
if (booking && 'IntersectionObserver' in window) {
  const bookingObserver = new IntersectionObserver(([entry], observer) => {
    if (entry.isIntersecting) {
      booking.classList.add('is-in-view');
      observer.disconnect();
    }
  }, { threshold: 0.25 });

  bookingObserver.observe(booking);
}
