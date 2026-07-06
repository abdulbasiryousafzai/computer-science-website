import { useEffect, useRef } from 'react';

/**
 * TranslationProvider component
 * Loads Google Translate script and applies saved language
 */
const TranslationProvider = ({ children, savedLanguage }) => {
  const initialized = useRef(false);
  const scriptLoaded = useRef(false);

  // Load Google Translate script
  const loadScript = () => {
    if (scriptLoaded.current || document.getElementById('google-translate-script')) {
      scriptLoaded.current = true;
      return;
    }

    const script = document.createElement('script');
    script.id = 'google-translate-script';
    script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    window.googleTranslateElementInit = () => {
      try {
        new window.google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: 'en,ps,fa',
          layout: window.google.translate.TranslateElement.InlineLayout.HIDDEN,
          autoDisplay: false
        }, 'google_translate_element');
      } catch (e) {
        console.error('Translate init error:', e);
      }
    };

    scriptLoaded.current = true;
  };

  // Apply translation
  const applyTranslation = (lang) => {
    if (lang === 'en') return;
    
    const langMap = { en: 'en', ps: 'ps', fa: 'fa' };
    const targetLang = langMap[lang] || lang;
    
    const tryApply = () => {
      const select = document.querySelector('.goog-te-combo');
      if (select) {
        select.value = targetLang;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        console.log('Translation applied:', lang);
        return true;
      }
      return false;
    };
    
    let attempts = 0;
    const maxAttempts = 15;
    
    const attemptApply = () => {
      if (tryApply()) return;
      attempts++;
      if (attempts < maxAttempts) {
        setTimeout(attemptApply, 300);
      }
    };
    
    setTimeout(attemptApply, 500);
  };

useEffect(() => {
    if (typeof window === 'undefined') return;

    // If language is English, no need to load translation script
    if (savedLanguage === 'en') {
      return;
    }

    // Load script first
    loadScript();

    // Apply saved language after script loads
    if (savedLanguage && savedLanguage !== 'en' && !initialized.current) {
      setTimeout(() => {
        applyTranslation(savedLanguage);
      }, 1500);
      initialized.current = true;
    }
  }, [savedLanguage]);

  return (
    <>
      <div id="google_translate_element" style={{ display: 'none', visibility: 'hidden', height: 0, width: 0, position: 'absolute', overflow: 'hidden' }} />
<style>{`
        .skiptranslate { display: none !important; visibility: hidden !important; height: 0 !important; width: 0 !important; overflow: hidden !important; }
        .goog-te-banner-frame { display: none !important; visibility: hidden !important; height: 0 !important; width: 0 !important; }
        #goog-gt-tt, .goog-te-balloon-frame { display: none !important; visibility: hidden !important; }
        .goog-text-highlight { background: none !important; box-shadow: none !important; display: none !important; }
        .notranslate { translate: no !important; }
        /* Hide Google Translate floating button/logo */
        .goog-te-gadget { display: none !important; visibility: hidden !important; }
        .goog-te-gadget-icon { display: none !important; visibility: hidden !important; }
        .goog-te-gadget-simple { display: none !important; visibility: hidden !important; }
        .goog-te-banner { display: none !important; visibility: hidden !important; height: 0 !important; width: 0 !important; }
        .goog-te-balloon { display: none !important; visibility: hidden !important; }
        div[id*="google_translate"] { display: none !important; visibility: hidden !important; }
        .goog-text-highlight { display: none !important; visibility: hidden !important; }
        iframe[src*="translate"] { display: none !important; }
        .goog-te-float-flat { display: none !important; visibility: hidden !important; opacity: 0 !important; pointer-events: none !important; position: absolute !important; left: -9999px !important; }
        .goog-te-combo { display: none !important; visibility: hidden !important; height: 0 !important; width: 0 !important; position: absolute !important; left: -9999px !important; }
        body .goog-te-first { display: none !important; }
        .VIpgJdKiwiRe3kfIdvGYWw { display: none !important; visibility: hidden !important; }
        div[style*="position: fixed"][style*="bottom"][style*="right"] { display: none !important; }
        div.goog-te-loading { display: none !important; }
        .goog-te-popup { display: none !important; visibility: hidden !important; }
      `}</style>
      {children}
    </>
  );
};

export default TranslationProvider;
