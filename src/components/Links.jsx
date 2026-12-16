import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';

/** Decorative arrow, hidden from screen readers. */
export function Arrow({ char = '→' }) {
  return <span className="arrow" aria-hidden="true">{char}</span>;
}

Arrow.propTypes = {
  char: PropTypes.string,
};

/** Link that opens in a new tab and says so to screen readers. */
export function ExternalLink({ href, className, children, arrow = true }) {
  const { t } = useTranslation();
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      {arrow && <> <Arrow char="↗" /></>}
      <span className="sr-only"> {t('a11y.newTab')}</span>
    </a>
  );
}

ExternalLink.propTypes = {
  href: PropTypes.string.isRequired,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
  arrow: PropTypes.bool,
};
