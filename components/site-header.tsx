'use client';

import { LogIn, Menu, Moon, Sun, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { brandAlt, navigation } from '@/lib/site-content';

function toggleTheme() {
  const root = document.documentElement;
  const nextTheme = root.classList.contains('dark') ? 'light' : 'dark';
  root.classList.toggle('dark', nextTheme === 'dark');
  root.style.colorScheme = nextTheme;
  localStorage.setItem('triva-theme', nextTheme);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="TRIVA AI home">
        <img className="brand-logo brand-logo-light" src="/triva-ai-logo-horizontal-light.png" alt={brandAlt} />
        <img className="brand-logo brand-logo-dark" src="/triva-ai-logo-horizontal-dark.png" alt={brandAlt} />
      </a>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {navigation.map((item) => {
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return <a key={item.href} className={active ? 'nav-link is-active' : 'nav-link'} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>;
        })}
        <a className={pathname.startsWith('/login') || pathname.startsWith('/admin') ? 'login-link is-active' : 'login-link'} href="/login" onClick={() => setMenuOpen(false)}><LogIn aria-hidden="true" />Admin</a>
      </nav>
      <div className="header-actions">
        <span className="build-status"><span className="status-dot" />Phase 1</span>
        <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label="Toggle light and dark theme" title="Toggle light and dark theme"><Sun className="theme-icon sun-icon" aria-hidden="true" /><Moon className="theme-icon moon-icon" aria-hidden="true" /></button>
        <button className="icon-button menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
      </div>
    </header>
  );
}
