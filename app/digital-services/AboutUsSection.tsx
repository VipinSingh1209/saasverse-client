'use client';

import { useEffect, useRef, useState } from 'react';

const team = [
  {
    name: 'Isabelle Voss',
    role: 'Co-Founder & CEO',
    bio: 'Former design lead at LVMH. Obsessed with the intersection of craft and technology.',
    initial: 'IV',
    accent: '#003e95',
  },
  {
    name: 'Marcus Hale',
    role: 'Co-Founder & CTO',
    bio: 'Ex-DeepMind researcher. Builds systems that think in decades, not quarters.',
    initial: 'MH',
    accent: '#8B9E7A',
  },
  {
    name: 'Noa Steinberg',
    role: 'Chief Creative Officer',
    bio: 'Once redesigned a national currency. Believes restraint is the highest form of expression.',
    initial: 'NS',
    accent: '#9B8EC4',
  },
  {
    name: 'Ren Takahashi',
    role: 'Head of Strategy',
    bio: 'Turned three failing ventures into category leaders. Moves slow to go far.',
    initial: 'RT',
    accent: '#C97B72',
  },
];

const stats = [
  { value: '2020', label: 'Founded' },
  { value: '140+', label: 'Clients worldwide' },
  { value: '98%', label: 'Retention rate' },
];

const values = [
  {
    glyph: '⬡',
    title: 'Precision over speed',
    body: 'We move at the pace the work demands — never faster, never slower.',
  },
  {
    glyph: '◈',
    title: 'Radical transparency',
    body: 'No hidden fees, no hidden intentions. Our clients see everything we see.',
  },
  {
    glyph: '⟁',
    title: 'Long-arc thinking',
    body: 'We optimize for decades. Quick wins are fine; lasting ones are the goal.',
  },
];

export default function AboutUsSection() {
  const [visible, setVisible] = useState(false);
  const [hoveredMember, setHoveredMember] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div id="about-us" className="about-root">
      <style>{`
      

        .about-root {
          
          background: #0E0E0E;
          color: #F0EDE6;
          min-height: 100vh;
          overflow-x: hidden;
        }

     
        .about-root::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 1;
          opacity: 0.6;
        }

        .about-root > * { position: relative; z-index: 2; }

       
        .hero {
          min-height: 100vh;
          display: grid;
          grid-template-rows: 1fr auto;
          padding: 0 clamp(2rem, 8vw, 9rem);
          border-bottom: 1px solid rgba(240,237,230,0.08);
          position: relative;
          overflow: hidden;
        }

        .hero-bg-line {
          position: absolute;
          top: 0; bottom: 0;
          width: 1px;
          background: rgba(240,237,230,0.04);
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-top: 10rem;
          padding-bottom: 4rem;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 1.1s cubic-bezier(.22,.68,0,1.2), transform 1.1s cubic-bezier(.22,.68,0,1.2);
        }

        .hero-content.visible { opacity: 1; transform: translateY(0); }

        .hero-eyebrow {
       
          font-weight: 300;
          font-size: clamp(0.65rem, 1.2vw, 0.78rem);
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: white;
          margin-bottom: 2.5rem;
          display: flex;
          align-items: center;
          gap: 1.2rem;
        }

        .hero-eyebrow::before {
          content: '';
          display: inline-block;
          width: 2.5rem;
          height: 1px;
          background: white;
        }

        .hero-headline {
     
          font-weight: 300;
          font-size: clamp(3.5rem, 9vw, 8.5rem);
          line-height: 0.95;
          letter-spacing: -0.02em;
          color: #F0EDE6;
          margin: 0 0 3rem;
          max-width: 16ch;
        }

        .hero-headline em {
          font-style: italic;
          color: #003e95;
        }

        .hero-sub {
          font-weight: 300;
          font-size: clamp(17px, 1.6vw, 1.1rem);
          line-height: 1.8;
          color: white;
          max-width: 44ch;
          letter-spacing: 0.01em;
        }

        .hero-stats-bar {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border-top: 1px solid rgba(240,237,230,0.08);
          padding: 2.5rem 0;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 1s 0.4s cubic-bezier(.22,.68,0,1), transform 1s 0.4s cubic-bezier(.22,.68,0,1);
        }

        .hero-stats-bar.visible { opacity: 1; transform: translateY(0); }

        .stat-cell {
          padding: 0.5rem 2rem 0.5rem 0;
          
        }

        .stat-cell:last-child { border-right: none; }

        .stat-value {
          
          font-size: clamp(2.2rem, 4vw, 3.4rem);
          font-weight: 300;
          color: #F0EDE6;
          line-height: 1;
          margin-bottom: 0.35rem;
        }

        .stat-label {
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(240,237,230,0.35);
          font-weight: 300;
        }

        
        .manifesto {
          padding: clamp(6rem, 12vw, 12rem) clamp(2rem, 8vw, 9rem);
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8rem;
          align-items: start;
          border-bottom: 1px solid rgba(240,237,230,0.08);
        }

        @media (max-width: 900px) {
          .manifesto { grid-template-columns: 1fr; gap: 4rem; }
          .hero-stats-bar { grid-template-columns: repeat(2, 1fr); gap: 2rem; }
          .stat-cell { border-right: none; border-bottom: 1px solid rgba(240,237,230,0.08); padding-bottom: 1.5rem; }
          .stat-cell:last-child { border-bottom: none; }
        }

        .manifesto-label {
          font-size: 0.7rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color:  ;
          font-weight: 300;
          margin-bottom: 3rem;
        }

        .manifesto-quote {
         
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 300;
          line-height: 1.35;
          color: #F0EDE6;
          margin: 0;
        }

        .manifesto-quote em { color: #003e95; font-style: italic; }

        .manifesto-body {
          display: flex;
          flex-direction: column;
          gap: 1.8rem;
          padding-top: 4.5rem;
        }

        .manifesto-p {
          font-size: 17px;
          line-height: 2;
          color: white;
          font-weight: 300;
          letter-spacing: 0.01em;
        }

        
        .values-section {
          padding: clamp(6rem, 10vw, 10rem) clamp(2rem, 8vw, 9rem);
          border-bottom: 1px solid rgba(240,237,230,0.08);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 5rem;
          gap: 2rem;
        }

        .section-title {
          
          font-weight: 300;
          font-size: clamp(2rem, 4vw, 3.2rem);
          line-height: 1.1;
          color: #F0EDE6;
          margin: 0;
        }

        .section-number {
          font-size: 0.68rem;
          letter-spacing: 0.3em;
          color: rgba(240,237,230,0.2);
          font-weight: 300;
          white-space: nowrap;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: rgba(240,237,230,0.06);
        }

        @media (max-width: 800px) {
          .values-grid { grid-template-columns: 1fr; }
          .team-grid { grid-template-columns: 1fr 1fr !important; }
        }

        .value-card {
          background: #0E0E0E;
          padding: 3rem 2.5rem;
          transition: background 0.4s ease;
        }

        .value-card:hover { background: #141414; }

        .value-glyph {
          font-size: 1.6rem;
          color: #003e95;
          margin-bottom: 2rem;
          line-height: 1;
          opacity: 0.8;
        }

        .value-title {
          
          font-size: 1.35rem;
          font-weight: 400;
          color: #F0EDE6;
          margin-bottom: 1rem;
          line-height: 1.2;
        }

        .value-body {
          font-size: 0.85rem;
          line-height: 1.85;
          color: rgba(240,237,230,0.4);
          font-weight: 300;
        }

       
        .team-section {
          padding: clamp(6rem, 10vw, 10rem) clamp(2rem, 8vw, 9rem);
          border-bottom: 1px solid rgba(240,237,230,0.08);
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          margin-top: 5rem;
        }

        @media (max-width: 1100px) {
          .team-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 500px) {
          .team-grid { grid-template-columns: 1fr; }
        }

        .team-card {
          cursor: default;
          transition: transform 0.5s cubic-bezier(.22,.68,0,1);
        }

        .team-card:hover { transform: translateY(-6px); }

        .team-avatar {
          width: 100%;
          aspect-ratio: 3/4;
          display: flex;
          align-items: flex-end;
          justify-content: flex-start;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(240,237,230,0.07);
        }

        .avatar-bg {
          position: absolute;
          inset: 0;
          transition: transform 0.7s cubic-bezier(.22,.68,0,1);
        }

        .team-card:hover .avatar-bg { transform: scale(1.04); }

        .avatar-initial {
        
          font-size: 4rem;
          font-weight: 300;
          line-height: 1;
          position: relative;
          z-index: 1;
          color: rgba(240,237,230,0.9);
        }

        .team-name {
         
          font-size: 1.25rem;
          font-weight: 400;
          color: #F0EDE6;
          margin-bottom: 0.3rem;
        }

        .team-role {
          font-size: 0.68rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: white;
          font-weight: 300;
          margin-bottom: 1rem;
        }

        .team-bio {
          font-size: 0.82rem;
          line-height: 1.8;
          color: rgba(240,237,230,0.38);
          font-weight: 300;
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.5s cubic-bezier(.22,.68,0,1), opacity 0.4s ease;
          opacity: 0;
        }

        .team-card:hover .team-bio {
          max-height: 5rem;
          opacity: 1;
        }

       
        .cta-section {
          padding: clamp(6rem, 12vw, 12rem) clamp(2rem, 8vw, 9rem);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 3rem;
        }

        .cta-headline {
          
          font-size: clamp(2.8rem, 7vw, 6rem);
          font-weight: 300;
          line-height: 1.05;
          color: #F0EDE6;
          max-width: 18ch;
          letter-spacing: -0.01em;
        }

        .cta-headline em { font-style: italic; color: #003e95; }

        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 1rem;
          padding: 1.1rem 3rem;
          border: 1px solid rgba(240,237,230,0.2);
          background: transparent;
          color: #F0EDE6;
          
          font-weight: 300;
          font-size: 0.8rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.35s ease, border-color 0.35s ease, gap 0.35s ease;
          text-decoration: none;
        }

        .cta-btn:hover {
          background: rgba(201,169,110,0.08);
          border-color: rgba(201,169,110,0.5);
          gap: 1.6rem;
        }

        .cta-arrow { color: #003e95; font-size: 1rem; transition: transform 0.35s ease; }
        .cta-btn:hover .cta-arrow { transform: translateX(4px); }

        .footer-line {
          margin-top: clamp(4rem, 8vw, 8rem);
          padding: 2rem clamp(2rem, 8vw, 9rem);
          border-top: 1px solid rgba(240,237,230,0.07);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-brand {
         
          font-size: 1.1rem;
          color: white;
          font-weight: 300;
          letter-spacing: 0.1em;
        }

        .footer-copy {
          font-size: 0.68rem;
          color: rgba(240,237,230,0.2);
          letter-spacing: 0.1em;
          font-weight: 300;
        }
      `}</style>

      <section className="hero" ref={heroRef}>
        {[20, 40, 60, 80].map((left) => (
          <div
            key={left}
            className="hero-bg-line"
            style={{ left: `${left}%` }}
          />
        ))}

        <div className={`hero-content ${visible ? 'visible' : ''}`}>
          <p className="hero-eyebrow">About Saasverse</p>
          <h1 className="hero-headline">
            Work that <em>endures</em>.<br />
            People who care.
          </h1>
          <p className="hero-sub">
            Saasverse is a certified Salesforce consulting partner. We
            implement, optimise, and evolve Salesforce ecosystems for companies
            that refuse to settle for average CRM adoption.
          </p>
        </div>

        <div className={`hero-stats-bar ${visible ? 'visible' : ''}`}>
          {stats.map((s) => (
            <div key={s.label} className="stat-cell">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="manifesto">
        <div>
          <p className="manifesto-label">Our philosophy</p>
          <blockquote className="manifesto-quote">
            &ldquo;Salesforce is only as powerful as the people who configure
            it.&nbsp;
            <em>We make it exceptional.</em>&rdquo;
          </blockquote>
        </div>
        <div className="manifesto-body">
          <p className="manifesto-p">
            Saasverse was founded by Salesforce practitioners not management
            consultants who learned CRM from a slide deck. Every engagement is
            led by certified architects who have spent years inside the
            platform, not in boardrooms talking about it.
          </p>
          <p className="manifesto-p">
            We work with growth-stage companies and enterprise teams who know
            their Salesforce org should be their competitive advantage but
            isn&apos;t yet. Our job is to close that gap: with clean
            architecture, ruthless process alignment, and implementations that
            actually get adopted.
          </p>
          <p className="manifesto-p">
            The result is work that ages well and relationships that do too.
          </p>
        </div>
      </section>

      <section className="cta-section">
        <h2 className="cta-headline">
          Let&apos;s build something <em>worth remembering</em>.
        </h2>
      </section>
    </div>
  );
}
