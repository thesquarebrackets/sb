import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const steps = [
  { num: '01', title: 'Discovery', desc: 'Deep dive into your business, goals, and competition' },
  { num: '02', title: 'Strategy', desc: 'Custom roadmap tailored to your growth objectives' },
  { num: '03', title: 'Design', desc: 'Premium visuals and UX built to world-class standards' },
  { num: '04', title: 'Development', desc: 'Engineered with modern, scalable, and performant tech' },
  { num: '05', title: 'Launch', desc: 'Rigorous QA, testing, and a smooth go-live' },
  { num: '06', title: 'Scale', desc: 'Ongoing growth, optimisation, and strategic support' },
];

export default function Process() {
  const [ref, visible] = useScrollReveal();
  const isMobile = window.innerWidth < 900;

  return (
    <section id="process" ref={ref} style={{ padding: '120px 5%', background: '#111114' }}>
      <span style={sectionTag}>How We Work</span>
      <h2 style={sectionTitle}>A Process Built for<br />Predictable Results.</h2>
      <p style={sectionSub}>From first conversation to launch and beyond — a clear, efficient, and transparent workflow.</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(6, 1fr)',
        gap: isMobile ? '32px 12px' : '0',
        marginTop: '64px', position: 'relative',
      }}>
        {/* Connector line (desktop) */}
        {!isMobile && (
          <div style={{
            position: 'absolute', top: '27px', left: '8%', right: '8%',
            height: '1px',
            background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.12), rgba(255,255,255,0.12), transparent)',
            zIndex: 0,
          }} />
        )}
        {steps.map((s, i) => (
          <ProcessStep key={s.num} step={s} delay={i * 80} visible={visible} />
        ))}
      </div>
    </section>
  );
}

function ProcessStep({ step, delay, visible }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        textAlign: 'center', padding: '0 12px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.5s', transitionDelay: `${delay}ms`,
      }}
    >
      <div style={{
        width: '56px', height: '56px', borderRadius: '50%',
        border: hovered ? '1px solid #4F8EF7' : '1px solid rgba(79,142,247,0.3)',
        background: hovered ? 'rgba(79,142,247,0.2)' : 'rgba(79,142,247,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'Syne, sans-serif', fontSize: '13px', fontWeight: 700,
        color: '#4F8EF7', marginBottom: '20px', position: 'relative', zIndex: 1,
        transition: 'all 0.3s',
        boxShadow: hovered ? '0 0 24px rgba(79,142,247,0.25)' : 'none',
      }}>
        {step.num}
      </div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>
        {step.title}
      </div>
      <div style={{ fontSize: '12px', color: '#8A8A95', lineHeight: 1.5 }}>
        {step.desc}
      </div>
    </div>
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
  fontWeight: 700, letterSpacing: '-1px', lineHeight: 1.1, marginBottom: '16px',
};
const sectionSub = { color: '#8A8A95', fontSize: '17px', maxWidth: '520px', fontWeight: 300 };
