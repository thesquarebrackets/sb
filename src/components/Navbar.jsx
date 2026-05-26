import React, { useState, useEffect } from 'react';

const styles = {
  nav: {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    padding: '0 5%', height: '68px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    background: 'rgba(9,9,11,0.8)', backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255,255,255,0.07)',
    transition: 'all 0.3s',
  },
  logo: {
    fontFamily: 'Syne, sans-serif', fontSize: '18px', fontWeight: 700,
    letterSpacing: '-0.5px', color: '#F8F8FA', textDecoration: 'none',
  },
  logoAccent: { color: '#4F8EF7' },
  linksDesktop: {
    display: 'flex', gap: '36px', listStyle: 'none',
  },
  linksMobile: {
    display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none',
    position: 'absolute', top: '68px', left: 0, right: 0,
    background: 'rgba(9,9,11,0.97)',
    padding: '24px 5%',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
  },
  link: {
    color: '#8A8A95', fontSize: '14px', fontWeight: 400,
    letterSpacing: '0.01em', cursor: 'pointer', textDecoration: 'none',
    transition: 'color 0.2s',
    fontFamily: 'DM Sans, sans-serif',
  },
  cta: {
    background: '#4F8EF7', color: '#fff', border: 'none',
    padding: '9px 22px', borderRadius: '8px',
    fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 500,
    cursor: 'pointer', transition: 'all 0.2s', textDecoration: 'none',
    display: 'inline-block',
  },
  toggle: {
    display: 'none', background: 'none',
    border: '1px solid rgba(255,255,255,0.12)',
    color: '#F8F8FA', padding: '7px 10px',
    borderRadius: '6px', cursor: 'pointer', fontSize: '18px',
  },
};

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 900);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={styles.nav}>
      <a href="#hero" style={styles.logo} onClick={() => handleNav('#hero')}>
        [<span style={styles.logoAccent}>&nbsp;SB&nbsp;</span>]
      </a>

      {!isMobile && (
        <ul style={styles.linksDesktop}>
          {navLinks.map(l => (
            <li key={l.label}>
              <a href={l.href} style={styles.link}
                onMouseEnter={e => e.target.style.color = '#F8F8FA'}
                onMouseLeave={e => e.target.style.color = '#8A8A95'}
                onClick={e => { e.preventDefault(); handleNav(l.href); }}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      {!isMobile && (
        <a href="#contact" style={styles.cta}
          onMouseEnter={e => { e.target.style.background = '#3d7ef0'; e.target.style.transform = 'translateY(-1px)'; }}
          onMouseLeave={e => { e.target.style.background = '#4F8EF7'; e.target.style.transform = ''; }}
          onClick={e => { e.preventDefault(); handleNav('#contact'); }}>
          Get Started
        </a>
      )}

      {isMobile && (
        <button style={styles.toggle} onClick={() => setMenuOpen(o => !o)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      )}

      {isMobile && menuOpen && (
        <ul style={styles.linksMobile}>
          {navLinks.map(l => (
            <li key={l.label}>
              <a href={l.href} style={{ ...styles.link, color: '#F8F8FA', fontSize: '16px' }}
                onClick={e => { e.preventDefault(); handleNav(l.href); }}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" style={{ ...styles.cta, display: 'inline-block' }}
              onClick={e => { e.preventDefault(); handleNav('#contact'); }}>
              Get Started
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}
