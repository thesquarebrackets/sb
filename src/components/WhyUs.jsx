import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const reasons = [
  { num: '01', title: 'AI-First Execution', text: 'Every project leverages modern AI tools and models — giving you the output of a large team at the speed of a startup.' },
  { num: '02', title: 'Technology + Creativity', text: "We're both engineers and designers. You don't need two agencies — we handle both sides of the equation." },
  { num: '03', title: 'Performance-Driven Systems', text: 'Every deliverable is built with measurable outcomes in mind. Strategy, execution, and analytics in one place.' },
  { num: '04', title: 'Scalable Infrastructure', text: "We architect digital systems that grow with your business — not ones that break when you hit your next milestone." },
  { num: '05', title: 'Premium Visual Identity', text: 'Brand design at an international standard. Your visual identity should be as impressive as your product.' },
  { num: '06', title: 'Strategic Business Growth', text: "We don't just execute tasks. We think like a growth partner invested in your long-term success." },
];

export default function WhyUs() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="why" ref={ref} style={{ padding: '120px 5%', background: '#111114' }}>
      <span style={sectionTag}>Why SQUAREBRACKETS</span>
      <h2 style={sectionTitle}>The Unfair Advantage<br />for Modern Businesses.</h2>
      <p style={sectionSub}>We don't offer generic services. We build tailored growth systems.</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px', marginTop: '64px',
      }}>
        {reasons.map((r, i) => (
          <WhyCard key={r.num} reason={r} delay={i * 70} visible={visible} />
        ))}
      </div>
    </section>
  );
}

function WhyCard({ reason, delay, visible }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '28px',
        border: hovered ? '1px solid rgba(79,142,247,0.2)' : '1px solid rgba(255,255,255,0.07)',
        borderRadius: '14px', background: '#13131A',
        transition: 'all 0.3s',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      <div style={{
        fontFamily: 'Syne, sans-serif', fontSize: '42px', fontWeight: 800,
        color: 'rgba(79,142,247,0.15)', lineHeight: 1, marginBottom: '16px',
      }}>
        {reason.num}
      </div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '17px', fontWeight: 600, marginBottom: '10px' }}>
        {reason.title}
      </div>
      <div style={{ fontSize: '14px', color: '#8A8A95', lineHeight: 1.6 }}>
        {reason.text}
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
