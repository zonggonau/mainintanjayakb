'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Beranda' },
    {
      href: '/profil',
      label: 'Profil',
      dropdown: [
        { href: '/profil#sejarah', label: 'Sejarah' },
        { href: '/profil#visi-misi', label: 'Visi & Misi' },
        { href: '/profil#geografi', label: 'Geografi' },
        { href: '/profil#demografi', label: 'Demografi' },
      ]
    },
    {
      href: '/pemerintahan',
      label: 'Pemerintahan',
      dropdown: [
        { href: '/pemerintahan#kepala-daerah', label: 'Bupati & Wakil Bupati' },
        { href: '/pemerintahan#struktur', label: 'Struktur Organisasi' },
        { href: '/pemerintahan#skpd', label: 'SKPD' },
      ]
    },
    { href: '/layanan', label: 'Layanan Publik' },
    { href: 'https://berita.intanjayakab.go.id', label: 'Berita', external: true },
    { href: '/galeri', label: 'Galeri' },
    { href: '/kontak', label: 'Kontak' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <div className="brand-logo">
            <div className="logo-placeholder">
              <Image
                src="/logoij.png"
                alt="Logo Kabupaten Intan Jaya"
                width={48}
                height={48}
                priority
                style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
              />
            </div>
          </div>
          <div className="brand-text">
            <div className="brand-title">Kabupaten Intan Jaya</div>
            <div className="brand-subtitle">Pemerintah Resmi</div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <ul className="navbar-menu">
          {navLinks.map((link) => (
            <li key={link.href} className={link.dropdown ? 'navbar-item has-dropdown' : 'navbar-item'}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="navbar-link"
                >
                  {link.label}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" style={{ marginLeft: '4px' }}>
                    <path d="M10.5 0h-9C.675 0 0 .675 0 1.5v9c0 .825.675 1.5 1.5 1.5h9c.825 0 1.5-.675 1.5-1.5v-9c0-.825-.675-1.5-1.5-1.5zM9 10.5H1.5v-9H9V10.5zm1.5-7.5h-9v7.5H9v-6h1.5V3z" />
                    <path d="M7.5 3h3v3l-1-1-2.5 2.5-1.5-1.5L8 3.5l-1-1h.5z" />
                  </svg>
                </a>
              ) : (
                <Link href={link.href} className="navbar-link">
                  {link.label}
                </Link>
              )}
              {link.dropdown && (
                <ul className="dropdown-menu">
                  {link.dropdown.map((sublink) => (
                    <li key={sublink.href}>
                      <Link href={sublink.href} className="dropdown-link">
                        {sublink.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="navbar-mobile">
          <ul className="mobile-menu">
            {navLinks.map((link) => (
              <li key={link.href} className="mobile-item">
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-link"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} className="mobile-link" onClick={() => setIsMenuOpen(false)}>
                    {link.label}
                  </Link>
                )}
                {link.dropdown && (
                  <ul className="mobile-dropdown">
                    {link.dropdown.map((sublink) => (
                      <li key={sublink.href}>
                        <Link href={sublink.href} className="mobile-dropdown-link" onClick={() => setIsMenuOpen(false)}>
                          {sublink.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <style jsx>{`
        .navbar {
          background-color: var(--color-white);
          box-shadow: var(--shadow-base);
          position: sticky;
          top: 0;
          z-index: 1000;
          border-bottom: 3px solid var(--color-primary);
        }

        .navbar-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0.75rem 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .brand-logo .logo-placeholder {
          width: 48px;
          height: 48px;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
          gap: 0.125rem;
        }

        .brand-title {
          font-family: var(--font-heading);
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--color-gray-900);
          line-height: 1.3;
        }

        .brand-subtitle {
          font-size: 0.6875rem;
          color: var(--color-gray-600);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.025em;
        }

        .navbar-menu {
          display: none;
          list-style: none;
          gap: 1.25rem;
          align-items: center;
          margin: 0;
          padding: 0;
        }

        @media (min-width: 1024px) {
          .navbar-menu {
            display: flex;
          }
        }

        .navbar-item {
          position: relative;
        }

        .navbar-link {
          display: flex;
          align-items: center;
          gap: 0.375rem;
          padding: 0.625rem 1.125rem;
          font-size: 0.9375rem;
          font-weight: 500;
          color: var(--color-gray-700);
          transition: var(--transition-base);
          border-radius: var(--radius-base);
          white-space: nowrap;
        }

        .navbar-link:hover {
          color: var(--color-primary);
          background-color: var(--color-gray-50);
        }

        .has-dropdown:hover .dropdown-menu {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 0;
          min-width: 240px;
          background-color: var(--color-white);
          box-shadow: var(--shadow-lg);
          border-radius: var(--radius-md);
          padding: 0.75rem 1rem;
          list-style: none;
          margin: 0;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: var(--transition-base);
          margin-top: 0.75rem;
          border: 1px solid var(--color-gray-100);
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        /* Style li lama dihapus karena sudah diganti gap */

        .dropdown-link {
          display: block;
          padding: 0.75rem 1.5rem;
          font-size: 0.9375rem;
          color: var(--color-gray-700);
          transition: var(--transition-base);
          font-weight: 500;
        }

        .dropdown-link:hover {
          background-color: var(--color-gray-50);
          color: var(--color-primary);
          padding-left: 1.75rem;
        }

        .navbar-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.625rem;
          background: none;
          border: none;
          color: var(--color-gray-700);
          cursor: pointer;
          transition: var(--transition-base);
          border-radius: var(--radius-base);
        }

        .navbar-toggle:hover {
          color: var(--color-primary);
          background-color: var(--color-gray-50);
        }

        @media (min-width: 1024px) {
          .navbar-toggle {
            display: none;
          }
        }

        .navbar-mobile {
          background-color: var(--color-white);
          border-top: 1px solid var(--color-gray-200);
          padding: 0.75rem 0 1rem;
          max-height: calc(100vh - 80px);
          overflow-y: auto;
        }

        @media (min-width: 1024px) {
          .navbar-mobile {
            display: none;
          }
        }

        .mobile-menu {
          list-style: none;
          padding: 0 1.5rem;
          margin: 0;
        }

        .mobile-item {
          border-bottom: 1px solid var(--color-gray-100);
          padding: 0.5rem 0;
        }

        .mobile-item:last-child {
          border-bottom: none;
        }

        .mobile-link {
          display: block;
          padding: 0.875rem 0.75rem;
          font-size: 1rem;
          font-weight: 500;
          color: var(--color-gray-700);
          transition: var(--transition-base);
          border-radius: var(--radius-base);
        }

        .mobile-link:hover {
          color: var(--color-primary);
          background-color: var(--color-gray-50);
          padding-left: 1rem;
        }

        .mobile-dropdown {
          list-style: none;
          padding-left: 1.5rem;
          margin: 0.5rem 0 0 0;
        }

        .mobile-dropdown-link {
          display: block;
          padding: 0.625rem 0.75rem;
          font-size: 0.875rem;
          color: var(--color-gray-600);
          transition: var(--transition-base);
          border-radius: var(--radius-base);
        }

        .mobile-dropdown-link:hover {
          color: var(--color-primary);
          background-color: var(--color-gray-50);
          padding-left: 1rem;
        }

        /* Responsive adjustments */
        @media (max-width: 1023px) {
          .navbar-container {
            padding: 0.75rem 1rem;
            gap: 1rem;
          }

          .brand-logo .logo-placeholder {
            width: 40px;
            height: 40px;
          }

          .brand-title {
            font-size: 1rem;
          }

          .brand-subtitle {
            font-size: 0.625rem;
          }
        }

        @media (max-width: 640px) {
          .navbar-container {
            padding: 0.625rem 1rem;
          }

          .navbar-brand {
            gap: 0.75rem;
          }

          .brand-title {
            font-size: 0.9375rem;
          }
        }
      `}</style>
    </nav>
  );
}
