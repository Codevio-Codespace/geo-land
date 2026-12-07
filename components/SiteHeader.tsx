'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ThemeToggle';

const LINKS = [
  { key: 'home', href: '/', label: 'Home' },
  { key: 'about', href: '/about', label: 'About' },
  { key: 'services', href: '/services', label: 'Services' },
  { key: 'projects', href: '/projects', label: 'Projects' },
  { key: 'technology', href: '/technology', label: 'Technology' },
  { key: 'contact', href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const active = pathname === '/' ? 'home' : pathname.split('/')[1] || 'home';
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-nav">
        <div className="container">
          <div className="site-nav__inner">
            <Link className="brand" href="/" aria-label="Geo&Land — home">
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
            <nav className="site-nav__links" aria-label="Primary">
              {LINKS.map((link) => (
                <Link key={link.key} href={link.href} aria-current={link.key === active ? 'page' : undefined}>
                  {link.label}
                </Link>
              ))}
            </nav>
            <ThemeToggle />
            <Link className="btn btn--orange btn--sm site-nav__cta" href="/contact">
              Start a project
            </Link>
            <button
              className="nav-toggle"
              type="button"
              aria-expanded="false"
              aria-controls="nav-drawer"
              aria-label="Open menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div className="nav-drawer" id="nav-drawer">
        <nav className="nav-drawer__links" aria-label="Mobile">
          {LINKS.map((link) => (
            <Link key={link.key} href={link.href} aria-current={link.key === active ? 'page' : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-drawer__meta">
          <span className="mono">Contact</span>
          <a href="tel:+38338739193">+383 38 739 193</a>
          <a href="mailto:info@geoland-kosova.com">info@geoland-kosova.com</a>
        </div>
      </div>
    </>
  );
}
