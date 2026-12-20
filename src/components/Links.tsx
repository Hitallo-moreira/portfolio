import type {ReactNode} from 'react';
import { useTranslation } from 'react-i18next';

interface ExternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  arrow?: boolean;
}

interface ArrowProps {
  char?: string;
}

/** Decorative arrow, hidden from screen readers. */
export function Arrow({ char = '→' }: ArrowProps) {
  return <span className="arrow" aria-hidden="true">{char}</span>;
}

/** Link that opens in a new tab and says so to screen readers. */
export function ExternalLink({ href, className, children, arrow = true }: ExternalLinkProps) {
  const { t } = useTranslation();
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      {arrow && <> <Arrow char="↗" /></>}
      <span className="sr-only"> {t('a11y.newTab')}</span>
    </a>
  );
}
