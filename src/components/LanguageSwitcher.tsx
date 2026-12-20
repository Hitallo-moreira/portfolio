import { useTranslation } from 'react-i18next';

const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'a11y.english', htmlLang: 'en' },
  { code: 'pt', label: 'PT', name: 'a11y.portuguese', htmlLang: 'pt-BR' },
];

function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage;

  return (
    <div className="lang-switch" role="group" aria-label={t('langSwitch')}>
      {LANGUAGES.map(({ code, label, name, htmlLang }) => (
        <button
          key={code}
          type="button"
          lang={htmlLang}
          className={current === code ? 'is-active' : undefined}
          aria-pressed={current === code}
          aria-label={`${label} — ${t(name)}`}
          onClick={() => i18n.changeLanguage(code)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
