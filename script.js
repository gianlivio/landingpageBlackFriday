// ===== MENU ACCOUNT =====
(function() {
    document.addEventListener('click', e => {
        const opener = e.target.closest('[data-design-open]');
        if (!opener) return;
        
        e.preventDefault();
        e.stopPropagation();
        
        const targetId = opener.getAttribute('data-design-open');
        const target = document.getElementById(targetId);
        
        if (target && !target.classList.contains('design-isopen')) {
            target.classList.add('design-isopen');
            if (window.innerWidth < 1024) {
                document.body.classList.add('no-scroll');
            }
        }
    });
    
    document.addEventListener('click', e => {
        const closer = e.target.closest('[data-design-close]');
        if (!closer) return;
        
        e.preventDefault();
        e.stopPropagation();
        
        const targetId = closer.getAttribute('data-design-close');
        const target = document.getElementById(targetId);
        
        if (target) {
            target.classList.remove('design-isopen');
            document.body.classList.remove('no-scroll');
        }
    });
    
    document.addEventListener('click', e => {
        if (window.innerWidth < 1024) return;
        
        const accountMenu = document.getElementById('account');
        const accountButton = document.querySelector('[data-design-open="account"]');
        
        if (accountMenu && accountMenu.classList.contains('design-isopen')) {
            if (!accountMenu.contains(e.target) && 
                (!accountButton || !accountButton.contains(e.target))) {
                accountMenu.classList.remove('design-isopen');
            }
        }
    });
    
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            const accountMenu = document.getElementById('account');
            if (accountMenu && accountMenu.classList.contains('design-isopen')) {
                accountMenu.classList.remove('design-isopen');
                document.body.classList.remove('no-scroll');
            }
        }
    });
})();

// ===== LANGUAGE SWITCHER (semplificato, senza mobile menu) =====
(function() {
  let translations = {};
  let currentLang = localStorage.getItem('selectedLanguage') || 'it';

  const languageSelector = document.getElementById('languageSelector');
  const languageDropdown = document.getElementById('languageDropdown');
  const currentFlag = document.getElementById('currentFlag');
  const languageOptions = document.querySelectorAll('.language-option');

  async function loadTranslations() {
    try {
      const response = await fetch('./translations.json');
      translations = await response.json();
      setLanguage(currentLang);
    } catch (error) {
      console.error('Errore nel caricamento delle traduzioni:', error);
    }
  }

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('selectedLanguage', lang);

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    if (currentFlag) {
      currentFlag.src = `./img/flags/${lang}.png`;
      currentFlag.alt = lang.toUpperCase();
    }

    languageOptions.forEach(option => {
      option.classList.toggle('selected', option.getAttribute('data-lang') === lang);
    });
  }

  if (languageSelector) {
    languageSelector.addEventListener('click', (e) => {
      e.stopPropagation();
      languageDropdown.classList.toggle('active');
    });
  }

  languageOptions.forEach(option => {
    option.addEventListener('click', (e) => {
      e.stopPropagation();
      setLanguage(option.getAttribute('data-lang'));
      languageDropdown.classList.remove('active');
    });
  });

  document.addEventListener('click', () => {
    if (languageDropdown) languageDropdown.classList.remove('active');
  });

  loadTranslations();
})();


// ===== FOOTER ACCORDION MOBILE =====
(function() {
    const footer = document.getElementById('footer');
    if (!footer) return;
    
    const MOBILE_BP = 1024;
    
    function isMobile() { 
        return window.innerWidth <= MOBILE_BP; 
    }
    
    function initAccordion() {
        const contents = footer.querySelectorAll('.footer__column-content');
        contents.forEach(content => {
            content.style.display = isMobile() ? 'none' : 'block';
        });
    }
    
    footer.addEventListener('click', e => {
        if (!isMobile()) return;
        
        const title = e.target.closest('.footer__menu-title, .footer__contact-title');
        if (!title) return;
        
        e.preventDefault();
        
        const content = title.nextElementSibling;
        if (!content || !content.classList.contains('footer__column-content')) return;
        
        const isOpen = content.style.display === 'block';
        
        footer.querySelectorAll('.footer__column-content').forEach(c => c.style.display = 'none');
        footer.querySelectorAll('.footer__menu-title, .footer__contact-title').forEach(t => t.classList.remove('active'));
        
        if (!isOpen) {
            content.style.display = 'block';
            title.classList.add('active');
        }
    });
    
    window.addEventListener('resize', () => setTimeout(initAccordion, 200));
    initAccordion();
})();
