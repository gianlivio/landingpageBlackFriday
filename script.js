// ============= SCRIPT MINIMALE PER /blackfriday =============

// ===== MENU ACCOUNT =====
(() => {
  const BODY_NO_SCROLL_BP = 1024;

  function openPanel(target, opener) {
    if (!target.classList.contains('design-isopen')) {
      target.classList.add('design-isopen');
      target.setAttribute('aria-hidden', 'false');
      if (opener) opener.setAttribute('aria-expanded', 'true');
      if (window.innerWidth < BODY_NO_SCROLL_BP) {
        document.body.classList.add('no-scroll');
      }
    }
  }

  function closePanel(target) {
    if (target.classList.contains('design-isopen')) {
      target.classList.remove('design-isopen');
      target.setAttribute('aria-hidden', 'true');
      const opener = document.querySelector(`[data-design-open="${target.id}"]`);
      if (opener) opener.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
    }
  }

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-design-open]');
    if (opener) {
      e.preventDefault();
      e.stopPropagation();
      const id = opener.getAttribute('data-design-open');
      const target = document.getElementById(id);
      if (target) openPanel(target, opener);
      return;
    }

    const closer = e.target.closest('[data-design-close]');
    if (closer) {
      e.preventDefault();
      e.stopPropagation();
      const id = closer.getAttribute('data-design-close');
      const target = document.getElementById(id);
      if (target) closePanel(target);
      return;
    }
  });

  // click fuori (solo desktop)
  document.addEventListener('click', (e) => {
    if (window.innerWidth < BODY_NO_SCROLL_BP) return;
    const accountMenu = document.getElementById('account');
    const accountBtn = document.querySelector('[data-design-open="account"]');
    if (!accountMenu) return;

    if (
      accountMenu.classList.contains('design-isopen') &&
      !accountMenu.contains(e.target) &&
      (!accountBtn || !accountBtn.contains(e.target))
    ) {
      closePanel(accountMenu);
    }
  });

  // ESC chiude
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const accountMenu = document.getElementById('account');
      if (accountMenu) closePanel(accountMenu);
      // chiude anche dropdown lingua (se aperto)
      const languageDropdown = document.getElementById('languageDropdown');
      if (languageDropdown) {
        languageDropdown.classList.remove('active');
        languageDropdown.setAttribute('aria-hidden', 'true');
        const trigger = document.getElementById('languageSelector');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // stato iniziale ARIA
  document.addEventListener('DOMContentLoaded', () => {
    const accountMenu = document.getElementById('account');
    const accountBtn = document.querySelector('[data-design-open="account"]');
    if (accountMenu) accountMenu.setAttribute('aria-hidden', 'true');
    if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
  });
})();


// ===== LANGUAGE SWITCHER (semplice: solo apri/chiudi dropdown) =====
(() => {
  const languageSelector = document.getElementById('languageSelector');
  const languageDropdown = document.getElementById('languageDropdown');

  if (!languageSelector || !languageDropdown) return;

  // setup ARIA base
  languageSelector.setAttribute('aria-haspopup', 'true');
  languageSelector.setAttribute('aria-expanded', 'false');
  languageDropdown.setAttribute('aria-hidden', 'true');

  function toggleDropdown(forceOpen = null) {
    const willOpen =
      forceOpen === null ? !languageDropdown.classList.contains('active') : !!forceOpen;

    languageDropdown.classList.toggle('active', willOpen);
    languageDropdown.setAttribute('aria-hidden', willOpen ? 'false' : 'true');
    languageSelector.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  languageSelector.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDropdown();
  });

  languageSelector.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDropdown();
    }
  });

  // chiude quando clicchi fuori
  document.addEventListener('click', () => {
    if (languageDropdown.classList.contains('active')) toggleDropdown(false);
  });

  // chiudi con ESC gestito nel blocco sopra (menu account) — già coperto

  // quando clicchi una lingua (sono <a> che vanno allo shop)
  languageDropdown.querySelectorAll('.language-option').forEach((opt) => {
    opt.setAttribute('role', 'menuitem');
    opt.addEventListener('click', () => {
      // lasciamo navigare verso shop.puntoluce.net
      toggleDropdown(false);
    });
    opt.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        opt.click();
      }
    });
  });
})();


// ===== FOOTER ACCORDION MOBILE =====
(() => {
  const footer = document.getElementById('footer');
  if (!footer) return;

  const MOBILE_BP = 1024;

  function isMobile() {
    return window.innerWidth <= MOBILE_BP;
  }

  function setAria(titleEl, contentEl, open) {
    titleEl.setAttribute('role', 'button');
    titleEl.setAttribute('tabindex', '0');
    titleEl.setAttribute('aria-expanded', open ? 'true' : 'false');
    contentEl.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  function initAccordion() {
    const contents = footer.querySelectorAll('.footer__column-content');
    contents.forEach((content, i) => {
      const title = content.previousElementSibling;
      if (!title) return;

      if (!content.id) content.id = `footer-section-${i}`;
      title.setAttribute('aria-controls', content.id);

      const open = !isMobile(); // desktop: aperto
      content.style.display = open ? 'block' : 'none';
      title.classList.toggle('active', open);
      setAria(title, content, open);
    });
  }

  footer.addEventListener('click', (e) => {
    if (!isMobile()) return;
    const title = e.target.closest('.footer__menu-title, .footer__contact-title');
    if (!title) return;

    e.preventDefault();
    const content = title.nextElementSibling;
    if (!content || !content.classList.contains('footer__column-content')) return;

    const isOpen = content.style.display === 'block';

    // chiudi tutto
    footer.querySelectorAll('.footer__column-content').forEach((c) => {
      c.style.display = 'none';
      setAria(c.previousElementSibling, c, false);
      c.previousElementSibling.classList.remove('active');
    });

    // apri quello cliccato (se era chiuso)
    if (!isOpen) {
      content.style.display = 'block';
      setAria(title, content, true);
      title.classList.add('active');
    }
  });

  footer.addEventListener('keydown', (e) => {
    if (!isMobile()) return;
    if (e.key !== 'Enter' && e.key !== ' ') return;

    const title = e.target.closest('.footer__menu-title, .footer__contact-title');
    if (!title) return;

    e.preventDefault();
    title.click();
  });

  window.addEventListener('resize', () => setTimeout(initAccordion, 200));
  initAccordion();
})();
