import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const services = [
  { icon: '📈', name: 'Digital Marketing', desc: 'Performance-led campaigns across paid, organic, and earned channels designed to drive measurable growth.' },
  { icon: '🔍', name: 'SEO Optimization', desc: 'Technical and strategic SEO that builds sustainable visibility. Rank for what actually matters to your business.' },
  { icon: '✦', name: 'Branding', desc: 'Complete brand identity systems — logos, guidelines, voice, and visual language built for modern markets.' },
  { icon: '🎨', name: 'Graphic Design', desc: 'High-end design work spanning print, digital, UI, and marketing assets. Precision meets creativity.' },
  { icon: '🖨️', name: 'Printing Solutions', desc: 'Premium print production for brochures, packaging, signage, and branded materials. Quality you can touch.' },
  { icon: '📱', name: 'Social Media Management', desc: 'Content strategy, creation, scheduling, and community management — we run your channels like a media brand.' },
  { icon: '📸', name: 'Product Shoots', desc: 'Studio-quality product photography and visual direction that converts browsers into buyers.' },
  { icon: '🌐', name: 'Web Development', desc: 'Fast, modern, conversion-optimised web applications and marketing sites built with cutting-edge technology.' },
  { icon: '📲', name: 'Mobile Apps', desc: 'Native and cross-platform mobile applications — from MVP to enterprise — engineered for performance and delight.' },
  { icon: '🤖', name: 'AI Models', desc: 'Custom AI solutions trained on your data — chatbots, recommendation engines, and intelligent automation.' },
  { icon: '⚙️', name: 'AI Automation', desc: 'End-to-end workflow automation that eliminates manual work, reduces cost, and scales effortlessly.' },
  { icon: '✏️', name: 'Content Creation', desc: 'Brand-aligned, strategy-led content across video, copy, and visual — built to engage and convert.' },
];

export default function Services() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="services" ref={ref} style={{ padding: '120px 5%', background: '#0C0C0F' }}>
      <span style={sectionTag}>What We Do</span>
      <h2 style={sectionTitle}>Every Service<br />Your Business Needs.</h2>
      <p style={sectionSub}>From brand identity to AI automation — we handle the full digital stack.</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '16px', marginTop: '64px',
      }}>
        {services.map((s, i) => (
          <ServiceCard key={s.name} service={s} delay={i * 50} visible={visible} />
        ))}
      </div>
    </section>
  );
}

function ServiceCard({ service, delay, visible }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#13131A',
        border: hovered ? '1px solid rgba(79,142,247,0.25)' : '1px solid rgba(255,255,255,0.07)',
        borderRadius: '16px', padding: '28px',
        cursor: 'pointer', transition: 'all 0.3s',
        position: 'relative', overflow: 'hidden',
        transform: visible ? (hovered ? 'translateY(-4px)' : 'translateY(0)') : 'translateY(20px)',
        opacity: visible ? 1 : 0,
        transitionDelay: `${delay}ms`,
        boxShadow: hovered ? '0 20px 48px rgba(0,0,0,0.4)' : 'none',
      }}
    >
      {/* Hover glow */}
      {hovered && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(circle at 80% 20%, rgba(79,142,247,0.07), transparent 60%)',
          pointerEvents: 'none',
        }} />
      )}

      <div style={{
        width: '48px', height: '48px', borderRadius: '12px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '20px', fontSize: '22px',
        background: 'rgba(79,142,247,0.08)',
        border: '1px solid rgba(79,142,247,0.15)',
      }}>
        {service.icon}
      </div>

      <div style={{
        fontFamily: 'Syne, sans-serif', fontSize: '16px',
        fontWeight: 600, marginBottom: '10px',
      }}>
        {service.name}
      </div>

      <div style={{ fontSize: '13.5px', color: '#8A8A95', lineHeight: 1.6 }}>
        {service.desc}
      </div>

      <div style={{
        position: 'absolute', bottom: '24px', right: '24px',
        color: '#4F8EF7', fontSize: '18px',
        opacity: hovered ? 1 : 0,
        transform: hovered ? 'translateX(3px)' : 'translateX(0)',
        transition: 'all 0.3s',
      }}>
        →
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
