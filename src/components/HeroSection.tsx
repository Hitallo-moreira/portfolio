import { useTranslation } from 'react-i18next';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Arrow, ExternalLink } from './Links';
import { GITHUB_URL, LINKEDIN_URL } from '../links';

function HeroSection() {
  const { t } = useTranslation();

  return (
    <section id="top" className="wrap hero" aria-labelledby="hero-title">
      <p className="status-pill intro" style={{ '--d': 0 }}>
        <span className="status-pill__dot" aria-hidden="true"></span>
        {t('hero.status')}
      </p>
      <h1 id="hero-title" className="hero__name intro" style={{ '--d': 1 }}>
        Hitallo Moreira<span className="accent" aria-hidden="true">.</span>
      </h1>
      <div className="grid-2 hero__grid">
        <p className="hero__tagline intro" style={{ '--d': 2 }}>
          {t('hero.taglineBefore')}
          <span className="accent">{t('hero.taglineAccent')}</span>
          {t('hero.taglineAfter')}
        </p>
        <div className="intro" style={{ '--d': 3 }}>
          <p className="hero__intro">{t('hero.intro')}</p>
          <div className="btn-row">
            <a href="#work" className="btn btn--light">{t('hero.cta')} <Arrow /></a>
            <ExternalLink href={GITHUB_URL} className="btn btn--ghost" arrow={false}>
              <GithubIcon />GitHub
            </ExternalLink>
            <ExternalLink href={LINKEDIN_URL} className="btn btn--ghost" arrow={false}>
              <LinkedinIcon />LinkedIn
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
