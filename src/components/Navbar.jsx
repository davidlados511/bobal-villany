
import { useState, useEffect, useRef } from 'react';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  const lastScrollY = useRef(0);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: 'Kezdőlap', href: '#home' },
    { label: 'Szolgáltatások', href: '#services' },
    { label: 'Bemutatkozás', href: '#about' },
    { label: 'Referenciák', href: '#references' },
    { label: 'Kapcsolat', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (menuOpen) {
        setHidden(false);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY < 100) {
        setHidden(false);
      } else if (currentScrollY > lastScrollY.current) {
        setHidden(true);
      } else if (currentScrollY < lastScrollY.current) {
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [menuOpen]);

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-custom ${
        hidden ? 'navbar-hidden' : ''
      }`}
    >
      <div className="container">

        {/* BRAND */}
        <a
          className="navbar-brand d-flex align-items-center gap-2"
          href="#home"
          onClick={closeMenu}
        >
          <img
            src="/images/main-logo-white.png"
            alt="Bobál Kornél Villanyszerelés"
            className="brand-logo"
          />

          <span className="brand-text">
            <strong>BOBÁL KORNÉL</strong>
            <small>E.V. VILLANYSZERELÉS</small>
          </span>
        </a>

        {/* MOBILE TOGGLE */}
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Navigáció megnyitása"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAVIGATION */}
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

            {navLinks.map((link) => (
              <li className="nav-item" key={link.href}>
                <a
                  className="nav-link"
                  href={link.href}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}

            <li className="nav-item ms-lg-2">
              <a
                href="tel:+36705571110"
                className="btn btn-yellow navbar-cta"
                onClick={closeMenu}
              >
                <span>Hívjon bizalommal</span>
                <span>↗</span>
              </a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
