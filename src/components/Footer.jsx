import { useTranslation } from 'react-i18next';
import { Arrow } from './Links';

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <p>© {new Date().getFullYear()} Hitallo Moreira · {t('footer.credits')}</p>
        <a href="#top">{t('footer.top')} <Arrow char="↑" /></a>
      </div>
    </footer>
  );
}

export default Footer;
