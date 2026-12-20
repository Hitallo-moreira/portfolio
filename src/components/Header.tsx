import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

const SECTIONS = ['about', 'work', 'stack', 'contact'];

function Header() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // While the menu is open: Esc closes it (focus back on the toggle),
  // and a click outside the header closes it.
  useEffect(() => {
    if (!menuOpen) return;

    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a href="#main" className="skip-link">{t('a11y.skip')}</a>
      <header className={`site-header${menuOpen ? ' is-menu-open' : ''}`} ref={headerRef}>
        <div className="wrap site-header__inner">
          <a href="#top" className="logo" aria-label={t('a11y.home')} onClick={closeMenu}>
            hitallo<span className="accent" aria-hidden="true">.</span>
          </a>
          <nav className="site-nav" aria-label={t('a11y.mainNav')}>
            {SECTIONS.map((id) => (
              <a key={id} href={`#${id}`}>{t(`nav.${id}`)}</a>
            ))}
          </nav>
          <div className="site-header__actions">
            <LanguageSwitcher />
            <a href="#contact" className="btn btn--accent btn--sm site-header__cta">{t('nav.cta')}</a>
            <button
              type="button"
              ref={toggleRef}
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="menu-toggle__bars" aria-hidden="true"></span>
            </button>
          </div>
        </div>

        <nav id="mobile-menu" className="mobile-menu" aria-label={t('a11y.mobileNav')} hidden={!menuOpen}>
          <ul className="wrap">
            {SECTIONS.map((id, i) => (
              <li key={id} style={{ '--d': i }}>
                <a href={`#${id}`} ref={i === 0 ? firstLinkRef : undefined} onClick={closeMenu}>
                  <span className="mobile-menu__index" aria-hidden="true">0{i + 1}</span>
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
            <li style={{ '--d': SECTIONS.length }}>
              <a href="#contact" className="btn btn--accent mobile-menu__cta" onClick={closeMenu}>
                {t('nav.cta')}
              </a>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
