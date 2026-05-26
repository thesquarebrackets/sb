import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const projects = [
  {
    tag: 'Brand Identity + Web',
    name: 'Luxe Commerce Platform',
    type: 'E-commerce · Branding · UI/UX Design',
    wide: true,
    bg: 'linear-gradient(135deg, #0f0f1a 0%, #141428 50%, #0a0a14 100%)',
    accentColor: '#4F8EF7',
    overlay: 'End-to-end brand launch with web app and marketing system',
  },
  {
    tag: 'Mobile App',
    name: 'HealthOS App',
    type: 'React Native · AI · UX Design',
    bg: 'linear-gradient(135deg, #0a1220, #0d1a2e)',
    accentColor: '#4F8EF7',
    overlay: 'AI-powered health tracking with personalised recommendations',
  },
  {
    tag: 'Branding',
    name: 'Apex Bistro',
    type: 'Restaurant Brand · Print · Signage',
    bg: 'linear-gradient(135deg, #0f120a, #161d0f)',
    accentColor: '#63B35C',
    overlay: 'Full restaurant brand identity, packaging, and in-store print',
  },
  {
    tag: 'AI Automation',
    name: 'AutoFlow CRM',
    type: 'AI Workflow · Web App · Integration',
    bg: 'linear-gradient(135deg, #110a14, #1a0f20)',
    accentColor: '#8B5CF6',
    overlay: 'Automated sales pipeline saving 30+ hours per week',
  },
];

export default function Portfolio() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="portfolio" ref={ref} style={{ padding: '120px 5%', background: '#0C0C0F' }}>
      <span style={sectionTag}>Our Work</span>
      <h2 style={sectionTitle}>Selected Projects.</h2>
      <p style={sectionSub}>A curated selection of recent work across branding, technology, and digital growth.</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: window.innerWidth < 900 ? '1fr' : '1fr 1fr',
        gap: '20px', marginTop: '64px',
      }}>
        {projects.map((p, i) => (
          <PortfolioCard key={p.name} project={p} delay={i * 80} visible={visible} />
        ))}
      </div>
    </section>
  );
}

function PortfolioCard({ project, delay, visible }) {
  const [hovered, setHovered] = useState(false);
  const isWide = project.wide && window.innerWidth >= 900;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        gridColumn: isWide ? 'span 2' : 'span 1',
        borderRadius: '18px', overflow: 'hidden',
        position: 'relative',
        aspectRatio: isWide ? '16/7' : '4/3',
        border: hovered ? '1px solid rgba(79,142,247,0.3)' : '1px solid rgba(255,255,255,0.07)',
        cursor: 'pointer', transition: 'all 0.3s',
        background: '#13131A',
        transform: visible ? (hovered ? 'translateY(-4px)' : 'translateY(0)') : 'translateY(20px)',
        opacity: visible ? 1 : 0,
        transitionDelay: `${delay}ms`,
        boxShadow: hovered ? '0 24px 60px rgba(0,0,0,0.5)' : 'none',
      }}
    >
      {/* BG */}
      <div style={{
        position: 'absolute', inset: 0,
        background: project.bg,
      }} />

      {/* Abstract visual element */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: 0.12,
      }}>
        <div style={{
          fontFamily: 'Syne, sans-serif', fontSize: isWide ? '120px' : '80px',
          fontWeight: 800, color: project.accentColor, letterSpacing: '-6px',
          userSelect: 'none',
        }}>
          {project.name.split(' ').map(w => w[0]).join('')}
        </div>
      </div>

      {/* Content */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', textAlign: 'center', padding: '24px',
      }}>
        <div style={{
          fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase',
          color: project.accentColor, marginBottom: '8px', fontWeight: 600,
        }}>
          {project.tag}
        </div>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: isWide ? '28px' : '20px', fontWeight: 700, marginBottom: '6px' }}>
          {project.name}
        </div>
        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
          {project.type}
        </div>
      </div>

      {/* Hover overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 3,
        background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)',
        display: 'flex', alignItems: 'flex-end', padding: '24px',
        opacity: hovered ? 1 : 0, transition: 'opacity 0.3s',
      }}>
        <div>
          <div style={{ fontSize: '13px', color: project.accentColor, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '4px' }}>
            {project.tag}
          </div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', fontWeight: 600 }}>
            {project.overlay}
          </div>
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
