import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for managing Google Translate integration
 * Persists language selection without page reloads
 */
const useTranslation = () => {
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('siteLanguage');
      return saved || 'en';
    }
    return 'en';
  });
  const [isTranslating, setIsTranslating] = useState(false);

  const languageMap = {
    en: 'en',
    ps: 'ps',
    fa: 'fa'
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('siteLanguage', currentLanguage);
    }
  }, [currentLanguage]);

  const clearCookies = () => {
    try {
      document.cookie = 'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      document.cookie = 'googtrans=; path=/; domain=.nu.edu.af; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    } catch (e) {
      console.error('Cookie error:', e);
    }
  };

  const setCookie = (langCode) => {
    const lang = languageMap[langCode] || langCode;
    clearCookies();
    if (lang !== 'en') {
      document.cookie = `googtrans=/en/${lang}; path=/`;
    }
  };

  const applyWidget = (langCode) => {
    const targetLang = languageMap[langCode] || langCode;
    
    const tryApply = () => {
      const select = document.querySelector('.goog-te-combo');
      if (select) {
        select.value = targetLang;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      }
      return false;
    };
    
    let attempts = 0;
    const maxAttempts = 10;
    
    const attempt = () => {
      if (tryApply()) {
        setIsTranslating(false);
        return;
      }
      attempts++;
      if (attempts < maxAttempts) {
        setTimeout(attempt, 200);
      } else {
        setIsTranslating(false);
      }
    };
    
    setTimeout(attempt, 300);
  };

const changeLanguage = useCallback((langCode) => {
    console.log('Changing language to:', langCode);
    
    setCurrentLanguage(langCode);
    clearCookies();
    
    // If selecting English, reset to original content by reloading the page
    if (langCode === 'en') {
      localStorage.setItem('siteLanguage', 'en');
      // Reload to get original English content
      window.location.reload();
      return;
    }
    
    // For other languages (ps, fa), apply translation without reload
    setTimeout(() => {
      setCookie(langCode);
      setTimeout(() => {
        applyWidget(langCode);
      }, 200);
    }, 100);
  }, []);

  const resetTranslation = useCallback(() => {
    clearCookies();
    localStorage.setItem('siteLanguage', 'en');
    setCurrentLanguage('en');
    applyWidget('en');
  }, []);

  return {
    currentLanguage,
    changeLanguage,
    resetTranslation,
    isTranslating,
    languageMap
  };
};

export default useTranslation;
