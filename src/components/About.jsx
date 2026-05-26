import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const cards = [
  { icon: '🧠', title: 'AI-First', text: 'Every solution is powered by modern AI — from automation to content, we build intelligently.' },
  { icon: '⚡', title: 'Fast Execution', text: 'Rapid turnaround without compromising quality. Speed is part of our system.' },
  { icon: '🎯', title: 'Result-Driven', text: 'We measure success in numbers — growth, conversions, and scalable ROI.' },
  { icon: '♾️', title: 'Scalable Systems', text: 'Built for the long game. Everything we create is architected to grow with you.' },
];

export default function About() {
  const [ref, visible] = useScrollReveal();

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" ref={ref} style={{ padding: '120px 5%', background: '#111114' }}>
      <span style={sectionTag}>Who We Are</span>
      <h2 style={sectionTitle}>Built Different.<br />Built to Scale.</h2>
      <p style={sectionSub}>A new breed of digital company operating at the intersection of creativity and technology.</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: window.innerWidth < 900 ? '1fr' : '1fr 1fr',
        gap: '80px', alignItems: 'center', marginTop: '64px',
      }}>
        <div>
          <p style={desc}>
            <strong style={{ color: '#F8F8FA', fontWeight: 500 }}>SQUAREBRACKETS</strong> is a premium creative technology company headquartered in India, serving ambitious businesses globally.
          </p>
          <p style={{ ...desc, marginTop: '16px' }}>
            We combine <strong style={{ color: '#F8F8FA', fontWeight: 500 }}>design thinking, AI engineering, and strategic marketing</strong> into unified growth systems. Not agencies. Not just developers. A complete digital partner.
          </p>
          <p style={{ ...desc, marginTop: '16px' }}>
            Every brand we work with gets a custom-built digital infrastructure — one that's fast, scalable, and built to grow with your business.
          </p>
          <div style={{ marginTop: '36px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <ActionButton primary onClick={() => scrollTo('#contact')}>Start a Project</ActionButton>
            <ActionButton onClick={() => scrollTo('#portfolio')}>View Our Work</ActionButton>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr', gap: '16px',
        }}>
          {cards.map((card, i) => (
            <AboutCard key={card.title} card={card} delay={i * 80} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutCard({ card, delay, visible }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#13131A',
        border: hovered ? '1px solid rgba(79,142,247,0.3)' : '1px solid rgba(255,255,255,0.07)',
        borderRadius: '14px', padding: '24px',
        transition: 'all 0.3s',
        transform: visible ? (hovered ? 'translateY(-4px)' : 'translateY(0)') : 'translateY(20px)',
        opacity: visible ? 1 : 0,
        transitionDelay: `${delay}ms`,
      }}
    >
      <div style={{
        width: '40px', height: '40px', background: 'rgba(79,142,247,0.1)',
        borderRadius: '10px', display: 'flex', alignItems: 'center',
        justifyContent: 'center', marginBottom: '16px', fontSize: '18px',
      }}>
        {card.icon}
      </div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '15px', marginBottom: '6px' }}>
        {card.title}
      </div>
      <div style={{ fontSize: '13px', color: '#8A8A95', lineHeight: 1.5 }}>
        {card.text}
      </div>
    </div>
  );
}

function ActionButton({ children, primary, onClick }) {
  const [hovered, setHovered] = React.useState(false);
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
        background: primary ? (hovered ? '#3d7ef0' : '#4F8EF7') : 'transparent',
        color: primary ? '#fff' : (hovered ? '#4F8EF7' : '#F8F8FA'),
        border: primary ? 'none' : `1px solid ${hovered ? '#4F8EF7' : 'rgba(255,255,255,0.12)'}`,
        transform: hovered ? 'translateY(-2px)' : 'none',
      }}
    >
      {children}
    </button>
  );
}

const sectionTag = {
  display: 'inline-block', fontSize: '11px', fontWeight: 600,
  letterSpacing: '0.14em', textTransform: 'uppercase',
  color: '#4F8EF7', marginBottom: '20px',
};

const sectionTitle = {
  fontFamily: 'Syne, sans-serif',
  fontSize: 'clamp(28px, 4vw, 48px)',
  fontWeight: 700, letterSpacing: '-1px', lineHeight: 1.1,
  marginBottom: '16px',
};

const sectionSub = {
  color: '#8A8A95', fontSize: '17px',
  maxWidth: '520px', fontWeight: 300,
};

const desc = {
  fontSize: '17px', color: '#8A8A95',
  lineHeight: 1.75, fontWeight: 300,
};
