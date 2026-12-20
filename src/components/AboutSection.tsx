import { useTranslation } from 'react-i18next';
import { STACK_COUNT } from '../stack';

function AboutSection() {
  const { t } = useTranslation();

  const stats = [
    { value: '4+', label: t('about.statYears') },
    { value: `${STACK_COUNT}+`, label: t('about.statTech') },
    { value: 'EN·PT', label: t('about.statLang') },
  ];

  return (
    <section id="about" className="band" aria-labelledby="about-title">
      <div className="wrap grid-2 about">
        <div data-reveal>
          <p className="eyebrow">{t('about.label')}</p>
          <h2 id="about-title" className="section-title">{t('about.title')}</h2>
        </div>
        <div className="about__body" data-reveal style={{ '--d': 1 }}>
          <p>{t('about.text')}</p>
          <dl className="stats">
            {stats.map(({ value, label }, i) => (
              <div key={value} className="stats__item" data-reveal style={{ '--d': i + 2 }}>
                <dt className="stats__label">{label}</dt>
                <dd className="stats__value">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
