import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import weatherImg from '../assets/images/weatherio.png';
import ratingImg from '../assets/images/rating.png';
import todoImg from '../assets/images/todo.png';
import { Arrow, ExternalLink } from './Links';
import { GITHUB_URL } from '../links';

function ProjectImage({ src, alt, width, height }) {
  return (
    <div className="project__media">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </div>
  );
}

ProjectImage.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
};

function ProjectLinks({ demo, title }) {
  const { t } = useTranslation();
  return (
    <div className="project__links">
      <ExternalLink href={demo}>
        {t('work.demo')}<span className="sr-only">: {title}</span>
      </ExternalLink>
      <ExternalLink href={GITHUB_URL} className="project__source">
        {t('work.source')}<span className="sr-only">: {title}</span>
      </ExternalLink>
    </div>
  );
}

ProjectLinks.propTypes = {
  demo: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

function ProjectSection() {
  const { t } = useTranslation();

  const secondary = [
    {
      key: 'rating',
      title: t('work.rating.title'),
      image: { src: ratingImg, width: 602, height: 516 },
      demo: 'https://hratingcomponent.netlify.app/',
    },
    {
      key: 'todo',
      title: t('work.todo.title'),
      image: { src: todoImg, width: 765, height: 571 },
      demo: 'https://htodolsist.netlify.app/',
    },
  ];

  return (
    <section id="work" className="wrap work" aria-labelledby="work-title">
      <div className="work__head" data-reveal>
        <div>
          <p className="eyebrow">{t('work.label')}</p>
          <h2 id="work-title" className="section-title">{t('work.title')}</h2>
        </div>
        <ExternalLink href={GITHUB_URL} arrow={false}>
          {t('work.allRepos')} <Arrow />
        </ExternalLink>
      </div>

      <article className="project project--featured grid-2" data-reveal aria-labelledby="project-weather">
        <ProjectImage
          src={weatherImg}
          width={650}
          height={389}
          alt={t('work.screenshot', { name: 'Weather.io' })}
        />
        <div className="project__body">
          <p className="project__kind">{t('work.weather.kind')}</p>
          <h3 id="project-weather" className="project__title">Weather.io</h3>
          <p className="project__desc">{t('work.weather.desc')}</p>
          <ul className="tags" aria-label="Tech">
            <li>JavaScript</li>
            <li>Weather API</li>
            <li>i18n</li>
          </ul>
          <ProjectLinks demo="https://hweatherio.netlify.app/" title="Weather.io" />
        </div>
      </article>

      <div className="grid-2 work__grid">
        {secondary.map(({ key, title, image, demo }, i) => (
          <article
            key={key}
            className="project"
            data-reveal
            style={{ '--d': i }}
            aria-labelledby={`project-${key}`}
          >
            <ProjectImage {...image} alt={t('work.screenshot', { name: title })} />
            <div className="project__body">
              <p className="project__kind">{t(`work.${key}.kind`)}</p>
              <h3 id={`project-${key}`} className="project__title">{title}</h3>
              <p className="project__desc">{t(`work.${key}.desc`)}</p>
              <ProjectLinks demo={demo} title={title} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectSection;
