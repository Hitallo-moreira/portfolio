import { useTranslation } from 'react-i18next';
import { Arrow, ExternalLink } from './Links';
import { EMAIL_URL, GITHUB_URL, LINKEDIN_URL } from '../links';

function ContactSection() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="wrap contact" aria-labelledby="contact-title">
      <p className="eyebrow" data-reveal>{t('contact.label')}</p>
      <h2 id="contact-title" className="contact__title" data-reveal style={{ '--d': 1 }}>
        {t('contact.title')}
      </h2>
      <div className="btn-row" data-reveal style={{ '--d': 2 }}>
        <ExternalLink href={LINKEDIN_URL} className="btn btn--accent btn--lg" arrow={false}>
          LinkedIn
        </ExternalLink>
        <a href={EMAIL_URL} className="btn btn--ghost btn--lg">{t('contact.email')} <Arrow /></a>
        <ExternalLink href={GITHUB_URL} className="btn btn--ghost btn--lg">GitHub</ExternalLink>
      </div>
    </section>
  );
}

export default ContactSection;
