import React from 'react';

const quickLinks = ['About', 'Services', 'Work', 'Process', 'Testimonials', 'Contact'];
const serviceLinks = ['Digital Marketing', 'Branding', 'Web Development', 'Mobile Apps', 'AI Automation', 'SEO'];
const socialLinks = [
  { icon: '📸', label: 'Instagram', href: 'https://www.instagram.com/thesquarebrackets_official' },
  { icon: '💬', label: 'WhatsApp', href: 'https://wa.me/918015124934' },
  { icon: '✉️', label: 'Email', href: 'mailto:thesquarebracketsoffical@gmail.com' },
  { icon: '🌐', label: 'Website', href: 'https://www.thesquarebrackets.in' },
];

const scrollTo = (id) => {
  const el = document.getElementById(id.toLowerCase());
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  const isMobile = window.innerWidth < 900;

  return (
    <footer style={{
      background: '#09090B',
      borderTop: '1px solid rgba(255,255,255,0.07)',
      padding: '60px 5% 32px',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr 1fr' : '2fr 1fr 1fr 1fr',
        gap: isMobile ? '32px' : '60px',
        marginBottom: '48px',
      }}>
        {/* Brand */}
        <div style={{ gridColumn: isMobile ? 'span 2' : 'span 1' }}>
          <div style={{
            fontFamily: 'Syne, sans-serif', fontSize: '20px',
            fontWeight: 700, letterSpacing: '-0.5px', marginBottom: '14px',
          }}>
            [<span style={{ color: '#4F8EF7' }}>&nbsp;SQUAREBRACKETS&nbsp;</span>]
          </div>
          <p style={{ fontSize: '14px', color: '#8A8A95', lineHeight: 1.6, maxWidth: '260px' }}>
            Next-generation creative technology and AI solutions. Built for businesses that refuse to be ordinary.
          </p>
          <p style={{ fontSize: '13px', color: '#8A8A95', marginTop: '16px' }}>
            📍 Coimbatore, Tamil Nadu, India
          </p>
        </div>

        {/* Services */}
        <div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '20px' }}>
            Services
          </div>
          <ul style={{ listStyle: 'none' }}>
            {serviceLinks.map(s => (
              <li key={s} style={{ marginBottom: '10px' }}>
                <a href="#services"
                  onClick={e => { e.preventDefault(); scrollTo('services'); }}
                  style={{ color: '#8A8A95', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#F8F8FA'}
                  onMouseLeave={e => e.target.style.color = '#8A8A95'}>
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '20px' }}>
            Company
          </div>
          <ul style={{ listStyle: 'none' }}>
            {quickLinks.map(l => (
              <li key={l} style={{ marginBottom: '10px' }}>
                <a href={`#${l.toLowerCase()}`}
                  onClick={e => { e.preventDefault(); scrollTo(l === 'Work' ? 'portfolio' : l); }}
                  style={{ color: '#8A8A95', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#F8F8FA'}
                  onMouseLeave={e => e.target.style.color = '#8A8A95'}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '20px' }}>
            Contact
          </div>
          <ul style={{ listStyle: 'none' }}>
            {[
              { label: '+91 8015124934', href: 'tel:+918015124934' },
              { label: 'Email Us', href: 'mailto:thesquarebracketsoffical@gmail.com' },
              { label: 'thesquarebrackets.in', href: 'https://www.thesquarebrackets.in' },
              { label: 'WhatsApp', href: 'https://wa.me/918015124934' },
              { label: 'Instagram', href: 'https://www.instagram.com/thesquarebrackets_official' },
            ].map(item => (
              <li key={item.label} style={{ marginBottom: '10px' }}>
                <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  style={{ color: '#8A8A95', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#F8F8FA'}
                  onMouseLeave={e => e.target.style.color = '#8A8A95'}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.07)',
        paddingTop: '28px',
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', flexWrap: 'wrap', gap: '12px',
      }}>
        <div style={{ fontSize: '13px', color: '#8A8A95' }}>
          © {new Date().getFullYear()} SQUAREBRACKETS. All rights reserved. Crafted with precision in India.
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {socialLinks.map(s => (
            <SocialIcon key={s.label} {...s} />
          ))}
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon, label, href }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '36px', height: '36px',
        border: hovered ? '1px solid #4F8EF7' : '1px solid rgba(255,255,255,0.12)',
        borderRadius: '8px', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: '15px',
        background: hovered ? 'rgba(79,142,247,0.06)' : 'transparent',
        transition: 'all 0.2s', textDecoration: 'none',
      }}
    >
      {icon}
    </a>
  );
}
