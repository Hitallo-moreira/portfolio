import { useTranslation } from 'react-i18next';
import { STACK_GROUPS } from '../stack';

function StackSection() {
  const { t } = useTranslation();

  return (
    <section id="stack" className="band" aria-labelledby="stack-title">
      <div className="wrap stack">
        <div data-reveal>
          <p className="eyebrow">{t('stack.label')}</p>
          <h2 id="stack-title" className="section-title stack__title">{t('stack.title')}</h2>
        </div>
        <div className="stack__grid">
          {STACK_GROUPS.map(({ key, items }, i) => (
            <div key={key} className="stack__card" data-reveal style={{ '--d': i % 4 }}>
              <h3 className="stack__group">{t(`stack.${key}`)}</h3>
              <ul>
                {items.map((item) => {
                  const label = typeof item === 'string' ? item : t(`stack.${item.t}`);
                  return <li key={label}>{label}</li>;
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StackSection;
