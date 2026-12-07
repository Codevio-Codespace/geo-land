'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ThemeToggle';
import { getDict, localeFromPathname, navLinks, switchLocalePath } from '@/lib/i18n';

export function SiteHeader() {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const d = getDict(locale);
  const barePath = pathname === '/sq' ? '/' : pathname.startsWith('/sq/') ? pathname.slice(3) : pathname;
  const active = barePath === '/' ? 'home' : barePath.split('/')[1] || 'home';
  const links = navLinks(locale);

  return (
    <>
      <a className="skip-link" href="#main">
        {d.skip}
      </a>

      <header className="site-nav">
        <div className="container">
          <div className="site-nav__inner">
            <Link className="brand" href={links[0].href} aria-label="Geo&Land — home">
              <img
                className="brand__logo"
                src="/assets/img/brand/geoland-logo.png"
                alt=""
                width={162}
                height={103}
                decoding="async"
                fetchPriority="high"
              />
            </Link>
            <nav className="site-nav__links" aria-label={d.primaryNav}>
              {links.map((link) => (
                <Link key={link.key} href={link.href} aria-current={link.key === active ? 'page' : undefined}>
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link
              className="lang-switch"
              href={switchLocalePath(pathname, locale === 'sq' ? 'en' : 'sq')}
              hrefLang={d.langSwitchHrefLang}
              lang={d.langSwitchHrefLang}
              aria-label={d.langSwitch}
            >
              {d.langSwitchLabel}
            </Link>
            <ThemeToggle />
            <Link className="btn btn--orange btn--sm site-nav__cta" href={links[5].href}>
              {d.cta}
            </Link>
            <button
              className="nav-toggle"
              type="button"
              aria-expanded="false"
              aria-controls="nav-drawer"
              aria-label={d.menuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div className="nav-drawer" id="nav-drawer">
        <nav className="nav-drawer__links" aria-label={d.mobileNav}>
          {links.map((link) => (
            <Link key={link.key} href={link.href} aria-current={link.key === active ? 'page' : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-drawer__meta">
          <span className="mono">{d.nav.contact}</span>
          <a href="tel:+38338739193">+383 38 739 193</a>
          <a href="mailto:info@geoland-kosova.com">info@geoland-kosova.com</a>
        </div>
      </div>
    </>
  );
}
