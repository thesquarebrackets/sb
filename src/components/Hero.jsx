import React from 'react';

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '120px 5% 80px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `linear-gradient(rgba(79,142,247,0.04) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(79,142,247,0.04) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* Glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(79,142,247,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Badge */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        background: 'rgba(79,142,247,0.1)', border: '1px solid rgba(79,142,247,0.2)',
        padding: '7px 18px', borderRadius: '100px',
        fontSize: '13px', color: '#4F8EF7', marginBottom: '32px',
        letterSpacing: '0.04em', fontWeight: 500,
        animation: 'fadeUp 0.8s ease both', position: 'relative', zIndex: 1,
      }}>
        <span style={{
          width: '6px', height: '6px', background: '#4F8EF7',
          borderRadius: '50%', animation: 'pulse 2s infinite',
          display: 'inline-block',
        }} />
        Next-Generation Digital Agency
      </div>

      {/* Headline */}
      <h1 style={{
        fontFamily: 'Syne, sans-serif',
        fontSize: 'clamp(40px, 6vw, 80px)',
        fontWeight: 800, lineHeight: 1.08,
        letterSpacing: '-2px', marginBottom: '28px',
        animation: 'fadeUp 0.8s 0.1s ease both',
        position: 'relative', zIndex: 1,
      }}>
        Where Branding<br />
        <span style={{ color: '#4F8EF7' }}>Meets Automation.</span>
      </h1>

      {/* Subheading */}
      <p style={{
        fontSize: 'clamp(16px, 2vw, 19px)', color: '#8A8A95',
        maxWidth: '560px', margin: '0 auto 48px', fontWeight: 300,
        lineHeight: 1.6, animation: 'fadeUp 0.8s 0.2s ease both',
        position: 'relative', zIndex: 1,
      }}>
        AI-powered creative and technology solutions built to scale your business — from identity to infrastructure, design to deployment.
      </p>

      {/* CTA Buttons */}
      <div style={{
        display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap',
        animation: 'fadeUp 0.8s 0.3s ease both', position: 'relative', zIndex: 1,
      }}>
        <HoverButton
          primary
          onClick={() => scrollTo('#services')}
        >
          Explore Services
        </HoverButton>
        <HoverButton
          onClick={() => scrollTo('#contact')}
        >
          Book a Consultation
        </HoverButton>
      </div>

      {/* Stats */}
      <div style={{
        display: 'flex', gap: '60px', marginTop: '80px',
        animation: 'fadeUp 0.8s 0.4s ease both',
        flexWrap: 'wrap', justifyContent: 'center',
        position: 'relative', zIndex: 1,
      }}>
        {[
          { num: '150+', label: 'Projects Delivered' },
          { num: '98%', label: 'Client Satisfaction' },
          { num: '12+', label: 'Industries Served' },
          { num: '3×', label: 'Average Growth' },
        ].map(s => (
          <div key={s.label} style={{ textAlign: 'center' }}>
            <span style={{
              fontFamily: 'Syne, sans-serif', fontSize: '32px',
              fontWeight: 700, color: '#F8F8FA', display: 'block',
            }}>{s.num}</span>
            <span style={{ fontSize: '13px', color: '#8A8A95', marginTop: '4px', display: 'block' }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute', bottom: '36px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        color: '#8A8A95', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase',
        animation: 'fadeUp 0.8s 0.6s ease both',
      }}>
        <span>Scroll</span>
        <div style={{
          width: '1px', height: '40px',
          background: 'linear-gradient(to bottom, #8A8A95, transparent)',
          animation: 'scrollPulse 2s ease-in-out infinite',
        }} />
      </div>
    </section>
  );
}

function HoverButton({ children, primary, onClick }) {
  const [hovered, setHovered] = React.useState(false);
  const base = primary ? {
    background: hovered ? '#3d7ef0' : '#4F8EF7',
    color: '#fff', border: 'none',
    transform: hovered ? 'translateY(-2px)' : 'none',
    boxShadow: hovered ? '0 16px 40px rgba(79,142,247,0.3)' : 'none',
  } : {
    background: 'transparent',
    color: hovered ? '#4F8EF7' : '#F8F8FA',
    border: hovered ? '1px solid #4F8EF7' : '1px solid rgba(255,255,255,0.12)',
    background2: hovered ? 'rgba(79,142,247,0.06)' : 'transparent',
  };

  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        padding: primary ? '14px 32px' : '13px 30px',
        borderRadius: '10px', fontSize: '15px', fontWeight: 500,
        cursor: 'pointer', transition: 'all 0.25s',
        fontFamily: 'DM Sans, sans-serif',
        ...base,
      }}
    >
      {children}
    </button>
  );
}
