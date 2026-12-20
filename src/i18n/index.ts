import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import EN from './locales/en_us/en_us.json';
import PT from './locales/pt_br/pt_br.json';

const resources = {
    en: EN,
    pt: PT,
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'pt',
        fallbackLng: 'pt',
        interpolation: {
            escapeValue: false,
        },
    });

const syncHtmlLang = (lng: string) => {
    document.documentElement.lang = lng === 'pt' ? 'pt-BR' : 'en';
};
syncHtmlLang(i18n.language);
i18n.on('languageChanged', syncHtmlLang);

export default i18n;
