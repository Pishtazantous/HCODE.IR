'use client';

import { useLanguage } from './LanguageProvider';

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1.5 rounded-full bg-gray-200 dark:bg-gray-700 text-xs font-mono tracking-wider text-gray-800 dark:text-gray-200 hover:scale-105 transition-all flex items-center gap-1.5"
      aria-label="Switch language"
    >
      {language === 'fa' ? (
        <>
          <span>EN</span>
          <span className="opacity-60">|</span>
          <span className="font-sans">فارسی</span>
        </>
      ) : (
        <>
          <span className="font-sans">FA</span>
          <span className="opacity-60">|</span>
          <span>EN</span>
        </>
      )}
    </button>
  );
}
