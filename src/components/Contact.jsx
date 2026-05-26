import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const services = [
  'Digital Marketing', 'SEO Optimization', 'Branding & Identity',
  'Graphic Design', 'Printing Solutions', 'Social Media Management',
  'Product Photography', 'Web Development', 'Mobile App Development',
  'AI Models', 'AI Automation', 'Content Creation', 'Multiple Services',
];

const contactDetails = [
  { icon: '👤', label: 'Contact Person', value: 'Krishnajaghan', link: null },
  { icon: '📞', label: 'Phone', value: '+91 8015124934', link: 'tel:+918015124934' },
  { icon: '✉️', label: 'Email', value: 'thesquarebracketsoffical@gmail.com', link: 'mailto:thesquarebracketsoffical@gmail.com' },
  { icon: '🌐', label: 'Website', value: 'www.thesquarebrackets.in', link: 'https://www.thesquarebrackets.in' },
];

export default function Contact() {
  const [ref, visible] = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', business: '', phone: '', service: '', message: '' });
  const isMobile = window.innerWidth < 900;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({ name: '', business: '', phone: '', service: '', message: '' }); }, 3000);
  };

  return (
    <section id="contact" ref={ref} style={{ padding: '120px 5%', background: '#111114' }}>
      <span style={sectionTag}>Get In Touch</span>
      <h2 style={sectionTitle}>Let's Build Something<br />Remarkable Together.</h2>
      <p style={sectionSub}>Ready to scale your business? Tell us what you need — we'll build the rest.</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: isMobile ? '40px' : '80px',
        marginTop: '64px', alignItems: 'start',
      }}>
        {/* Left — Contact Info */}
        <div>
          {contactDetails.map(d => (
            <div key={d.label} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '28px' }}>
              <div style={{
                width: '44px', height: '44px', flexShrink: 0,
                background: 'rgba(79,142,247,0.1)', border: '1px solid rgba(79,142,247,0.2)',
                borderRadius: '10px', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '18px',
              }}>
                {d.icon}
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#8A8A95', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 500, marginBottom: '3px' }}>
                  {d.label}
                </div>
                {d.link ? (
                  <a href={d.link} style={{ fontSize: '15px', color: '#4F8EF7' }}>{d.value}</a>
                ) : (
                  <div style={{ fontSize: '15px', color: '#F8F8FA' }}>{d.value}</div>
                )}
              </div>
            </div>
          ))}

          <a
            href="https://wa.me/918015124934?text=Hi,%20I'm%20interested%20in%20your%20services"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: '#25D366', color: '#fff', padding: '14px 28px',
              borderRadius: '10px', fontWeight: 500, fontSize: '15px',
              textDecoration: 'none', marginTop: '8px',
              fontFamily: 'DM Sans, sans-serif', transition: 'all 0.25s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#1ebe5d'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.transform = ''; }}
          >
            <span style={{ fontSize: '20px' }}>💬</span> Chat on WhatsApp
          </a>
        </div>

        {/* Right — Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '16px' }}>
            <FormField label="Your Name">
              <input type="text" placeholder="Arjun Sharma" value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
            </FormField>
            <FormField label="Business Name">
              <input type="text" placeholder="Sharma Enterprises" value={form.business}
                onChange={e => setForm(f => ({ ...f, business: e.target.value }))} />
            </FormField>
          </div>

          <FormField label="Phone Number">
            <input type="tel" placeholder="+91 9XXXXXXXXX" value={form.phone}
              onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
          </FormField>

          <FormField label="Service Needed">
            <select value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))} required>
              <option value="" disabled>Select a service</option>
              {services.map(s => <option key={s}>{s}</option>)}
            </select>
          </FormField>

          <FormField label="Your Message">
            <textarea placeholder="Tell us about your project, goals, or questions..." value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
          </FormField>

          <SubmitButton submitted={submitted} />
        </form>
      </div>
    </section>
  );
}

function FormField({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{ fontSize: '13px', color: '#8A8A95', letterSpacing: '0.04em' }}>{label}</label>
      {children}
    </div>
  );
}

function SubmitButton({ submitted }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      type="submit"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: submitted ? '#16a34a' : (hovered ? '#3d7ef0' : '#4F8EF7'),
        color: '#fff', border: 'none',
        padding: '15px 32px', borderRadius: '10px',
        fontFamily: 'DM Sans, sans-serif', fontSize: '15px', fontWeight: 500,
        cursor: 'pointer', transition: 'all 0.25s', marginTop: '8px',
        transform: hovered && !submitted ? 'translateY(-1px)' : 'none',
        boxShadow: hovered && !submitted ? '0 12px 32px rgba(79,142,247,0.3)' : 'none',
      }}
    >
      {submitted ? 'Message Sent ✓' : 'Book a Consultation →'}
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
  fontWeight: 700, letterSpacing: '-1px', lineHeight: 1.1, marginBottom: '16px',
};
const sectionSub = { color: '#8A8A95', fontSize: '17px', maxWidth: '520px', fontWeight: 300 };
