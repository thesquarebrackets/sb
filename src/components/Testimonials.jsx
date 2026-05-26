import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const testimonials = [
  {
    stars: 5, initials: 'AR', name: 'Arjun Ramaswamy', role: 'Founder, Ramaswamy Exports',
    text: '"SQUAREBRACKETS rebuilt our entire digital presence in under 6 weeks. The brand identity, website, and social content strategy they delivered has noticeably elevated how clients perceive us."',
  },
  {
    stars: 5, initials: 'PK', name: 'Priya Krishnamurthy', role: 'CEO, Clarity Consulting',
    text: '"The AI automation workflow they built for our operations saved us roughly 30 hours a week. The ROI was visible within the first month. Genuinely impressed by the depth of thinking."',
  },
  {
    stars: 5, initials: 'SK', name: 'Sneha Kumar', role: 'Co-founder, Naksha Boutique',
    text: '"Our product photography and Instagram presence completely transformed after working with them. We doubled our engagement and saw a direct impact on online sales."',
  },
  {
    stars: 5, initials: 'VN', name: 'Vikram Nair', role: 'Founder, NutriTrack App',
    text: '"We needed a mobile app fast without cutting corners on quality. SQUAREBRACKETS delivered ahead of schedule and the UX is genuinely better than apps from teams three times their size."',
  },
  {
    stars: 5, initials: 'RM', name: 'Ravi Mahesh', role: 'Director, HomeCraft India',
    text: '"Their SEO work took us from page 4 to the top 3 positions for our core keywords in under four months. Transparent reporting, no fluff — just results."',
  },
  {
    stars: 5, initials: 'MS', name: 'Meera Subramaniam', role: 'Owner, Elara Events',
    text: '"From print materials to our full digital campaign — everything was cohesive, premium, and on-brand. They understood our vision better than agencies we paid twice as much."',
  },
];

export default function Testimonials() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="testimonials" ref={ref} style={{ padding: '120px 5%', background: '#0C0C0F' }}>
      <span style={sectionTag}>Client Stories</span>
      <h2 style={sectionTitle}>Trusted by Ambitious<br />Businesses.</h2>
      <p style={sectionSub}>Real results from real businesses across industries.</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: window.innerWidth < 900 ? '1fr' : 'repeat(3, 1fr)',
        gap: '20px', marginTop: '64px',
      }}>
        {testimonials.map((t, i) => (
          <TestiCard key={t.name} testi={t} delay={i * 60} visible={visible} />
        ))}
      </div>
    </section>
  );
}

function TestiCard({ testi, delay, visible }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#13131A',
        border: hovered ? '1px solid rgba(79,142,247,0.2)' : '1px solid rgba(255,255,255,0.07)',
        borderRadius: '16px', padding: '28px',
        transition: 'all 0.3s',
        transform: visible ? (hovered ? 'translateY(-3px)' : 'translateY(0)') : 'translateY(20px)',
        opacity: visible ? 1 : 0,
        transitionDelay: `${delay}ms`,
      }}
    >
      <div style={{ display: 'flex', gap: '3px', marginBottom: '18px' }}>
        {Array.from({ length: testi.stars }).map((_, i) => (
          <span key={i} style={{ color: '#F59E0B', fontSize: '14px' }}>★</span>
        ))}
      </div>
      <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.65, fontWeight: 300, marginBottom: '24px' }}>
        {testi.text}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0,
          background: 'linear-gradient(135deg, rgba(79,142,247,0.4), rgba(99,102,241,0.4))',
          border: '1px solid rgba(79,142,247,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Syne, sans-serif', fontSize: '13px', fontWeight: 700,
        }}>
          {testi.initials}
        </div>
        <div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '14px', fontWeight: 600 }}>{testi.name}</div>
          <div style={{ fontSize: '12px', color: '#8A8A95' }}>{testi.role}</div>
        </div>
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
