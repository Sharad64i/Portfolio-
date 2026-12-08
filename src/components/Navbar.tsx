import { useState } from 'react';
import type { NavItem, Theme } from '../types';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  items: NavItem[];
  page: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Navbar({ items, page, theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className={`nav${page === 'contact' ? ' nav--contact' : ''}`}>
      <div className="container nav__inner">
        <a className="nav__brand" href="#about" aria-label="Sharad Krishna Singh, About">
          <span className="nav__monogram">SK</span>
        </a>
        <button
          type="button"
          className="nav__menu"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav id="primary-nav" aria-label="Primary" className={`nav__links${open ? ' is-open' : ''}`}>
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={`#${item.page}`}
                  aria-current={page === item.page ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
