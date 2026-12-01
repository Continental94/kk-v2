import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logoMark from "../assets/mark-white.png";
import useTheme from "../hooks/useTheme";
import { navItems, site } from "../data/siteData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const close = () => setMenuOpen(false);
  const { pathname } = useLocation();
  // highlight a parent item when one of its sub-pages is open
  const parentOn = (item) => (item.children?.some((c) => c.to === pathname) ? "active" : undefined);

  return (
    <header className="nav">
      <div className="wrap">
        <div className="nav__row">
          <Link to="/" className="nav__logo" onClick={close}>
            <img src={logoMark} alt="" className="nav__logo-mark" />
            <span className="nav__logo-text">{site.name}</span>
          </Link>
          <nav aria-label="Primary" style={{ flex: 1 }}>
            <ul className="nav__links">
              {navItems.map((item) => (
                <li key={item.to} className={item.children ? "has-sub" : undefined}>
                  <NavLink to={item.to} end={item.to === "/" || !!item.children} className={({ isActive }) => (isActive || parentOn(item) ? "active" : undefined)}>
                    {item.label}
                  </NavLink>
                  {item.children && (
                    <ul className="nav__sub">
                      {item.children.map((child) => (
                        <li key={child.to}>
                          <NavLink to={child.to}>{child.label}</NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav__actions">
            <button
              className="theme-toggle"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggleTheme}
            >
              {theme === "dark" ? "☀" : "☽"}
            </button>
            <Link to="/contact" className="btn btn-primary btn-sm">
              Start a Project
            </Link>
            <button
              className="nav__toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? (
                  <path d="M6 6L18 18M6 18L18 6" strokeLinecap="round" />
                ) : (
                  <path d="M3 6H21M3 12H21M3 18H21" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
        <nav className={`nav__mobile ${menuOpen ? "open" : ""}`} aria-label="Mobile">
          {navItems.map((item) => (
            <div key={item.to} className="nav__mobile-group">
              <NavLink to={item.to} end={item.to === "/" || !!item.children} onClick={close} className={({ isActive }) => (isActive || parentOn(item) ? "active" : undefined)}>
                {item.label}
              </NavLink>
              {item.children &&
                item.children.map((child) => (
                  <NavLink key={child.to} to={child.to} className="sub" onClick={close}>
                    {child.label}
                  </NavLink>
                ))}
            </div>
          ))}
          <Link to="/contact" className="btn btn-primary" style={{ marginTop: "1.25rem" }} onClick={close}>
            Start a Project →
          </Link>
        </nav>
      </div>
    </header>
  );
}
