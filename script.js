(() => {
  'use strict';

  const WA_NUMBER = '27824442834';

  /* ------------------------------------------------------------------------
     1. Accessible Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuTrigger = document.querySelector('[data-menu-trigger]');
  const drawer = document.getElementById('mobile-menu');
  const drawerClose = document.querySelector('[data-menu-close]');

  if (menuTrigger && drawer) {
    const openMenu = () => {
      drawer.showModal();
      menuTrigger.setAttribute('aria-expanded', 'true');
    };

    const closeMenu = () => {
      if (drawer.open) drawer.close();
      menuTrigger.setAttribute('aria-expanded', 'false');
    };

    menuTrigger.addEventListener('click', openMenu);
    if (drawerClose) drawerClose.addEventListener('click', closeMenu);

    drawer.addEventListener('cancel', () => {
      menuTrigger.setAttribute('aria-expanded', 'false');
    });

    drawer.addEventListener('click', (event) => {
      const rect = drawer.getBoundingClientRect();
      const clickedOutside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;
      if (clickedOutside) closeMenu();
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    const accordionTriggers = drawer.querySelectorAll('[data-accordion-trigger]');
    accordionTriggers.forEach((trigger) => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        panel.classList.toggle('is-open', !isOpen);
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Spyskaart Category Filter Pills
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('[data-filter]');
  const menuGroups = document.querySelectorAll('[data-menu-group]');

  if (filterButtons.length && menuGroups.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-filter');

        filterButtons.forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );

        menuGroups.forEach((group) => {
          const cat = group.getAttribute('data-menu-group');
          const show = target === 'all' || cat === target;
          group.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive WhatsApp Dish Inquiry Tray ("Bou jou kuier-navraag")
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = 'ek_like_selected_dishes';
  const addButtons = document.querySelectorAll('[data-dish]');
  const tray = document.getElementById('inquiry-tray');
  const trayCount = document.getElementById('inquiry-count');
  const trayText = document.getElementById('inquiry-text');
  const traySend = document.getElementById('inquiry-send');
  const trayClear = document.getElementById('inquiry-clear');

  const loadSelection = () => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  let selectedDishes = loadSelection();

  const saveSelection = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(selectedDishes));
    } catch {
      // Ignore storage errors in private browsing
    }
  };

  const syncDishUI = () => {
    addButtons.forEach((btn) => {
      const dish = btn.getAttribute('data-dish');
      const isSelected = selectedDishes.includes(dish);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      const label = btn.querySelector('[data-dish-label]');
      if (label) {
        label.textContent = isSelected ? 'Bygevoeg' : 'Voeg by';
      }
    });

    if (tray && trayCount && trayText && traySend) {
      const count = selectedDishes.length;
      trayCount.textContent = String(count);
      tray.classList.toggle('is-visible', count > 0);

      if (count > 0) {
        trayText.textContent =
          count === 1
            ? `1 gereg gekies: ${selectedDishes[0]}`
            : `${count} geregte gekies: ${selectedDishes.join(', ')}`;

        const message = `Hallo Ek Like! Ek wil graag uitvind oor kos vir my kuier. Ek stel belang in: ${selectedDishes.join(', ')}. Ons kuier is op … vir ongeveer … mense.`;
        traySend.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
      }
    }
  };

  if (addButtons.length) {
    addButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const dish = btn.getAttribute('data-dish');
        if (!dish) return;
        if (selectedDishes.includes(dish)) {
          selectedDishes = selectedDishes.filter((item) => item !== dish);
        } else {
          selectedDishes.push(dish);
        }
        saveSelection();
        syncDishUI();
      });
    });

    if (trayClear) {
      trayClear.addEventListener('click', () => {
        selectedDishes = [];
        saveSelection();
        syncDishUI();
      });
    }

    syncDishUI();
  }

  /* ------------------------------------------------------------------------
     4. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }
})();
