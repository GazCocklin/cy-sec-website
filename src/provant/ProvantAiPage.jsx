import React from 'react';
import Seo from './Seo';
import { Link } from 'react-router-dom';
import ProvantNav from './ProvantNav';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import Stage from './explainers/Stage';
import CaseStudies from './CaseStudies';
import AiHeroMap from './AiHeroMap';
import { TICK, DISPLAY, WRAP, H2, BTN_BRIGHT } from './parts';
import './provant.css';
import './ai-page.css';

// AI governance and risk: a page under Consultancy, not a separate arm (Gaz, Growth chat, 30 Dec 2026).
// Built from the mock-up he worked through that day: https://claude.ai/artifact/ULixYZRSpABScqc99P5GzQ
// NOT YET RULED, and so not for main until Gaz says: three of the five services below are new to the
// site (AI readiness review, ISO/IEC 42001 readiness, AI operating model), and adding a service is a
// Company decision. AI risk assessment and AI governance through the virtual CISO are on /consultancy
// already; their wording and the "from" price follow that page (Assessments.jsx).
// "Leave with" lines are a draft for Gaz to edit. Nothing here claims certification.
const SERVICES = [
  { name: 'AI readiness review', what: 'Across the whole organisation: where AI is already in use, what data it touches and what to fix first.', leave: 'An inventory, a risk register and a 90-day plan.', terms: 'Scoped on enquiry' },
  { name: 'AI risk assessment', what: 'One AI system or workflow examined before it goes live: its boundary, its data flows and what the model can act on.', leave: 'Each risk recorded with its treatment.', terms: 'From £4,500 plus VAT. Typically 2 to 3 weeks.' },
  { name: 'AI governance', what: 'Who may use what, who approves it and how it is recorded. Run for you month to month as part of a virtual CISO.', leave: 'A policy, named roles, an intake route and a register that stays current.', terms: 'Part of a virtual CISO' },
  { name: 'ISO/IEC 42001 readiness', what: 'A gap assessment against the standard, then the management system built to close the gaps.', leave: 'Ready for a certification body. Provant does not certify.', terms: 'Scoped on enquiry' },
  { name: 'AI operating model', what: 'Agents doing real work in your business, with one source of truth and a person approving at every gate.', leave: 'A working design: the jobs, the rules and the approvals.', terms: 'Scoped on enquiry' },
];
const RUN = [
  ['One source of truth', 'Every rule, price and decision is held in one place and read live. Nothing is quoted from memory.'],
  ['Agents with narrow jobs', 'Each agent has one job, a written standard and a list of what it may do without asking.'],
  ['A person at every gate', 'Nothing is sent, published or spent without a named person approving it.'],
];
const FILM = 'How the work on AI runs, in four steps. Assess: find every use of AI in the business, listed or not; in the example, 12 uses are found and 7 were on nobody\'s list. Map: what each one can read and do; one tool reads all five data stores and three uses are high risk. Implement: every use gets an owner, a decision and a gate. Govern: a register reviewed every quarter, with new uses coming through intake, and a report to the board. The example firm is illustrative.';

export default function ProvantAiPage() {
  useProvantPage();
  return (
    <div className="pv">
      <Seo title="AI governance and risk: readiness, risk assessment and ISO 42001 readiness | Provant" description="Find every use of AI in your business, map what it can reach, put an owner and a gate on each, and keep it under control." path="/consultancy/ai" />
      <div style={{ background: '#F1F5F9', color: '#0B1D3A', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.5 }}>

        <section style={{ background: '#0B1D3A', color: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
          <svg className="tf" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', WebkitMaskImage: 'linear-gradient(to left, #000 10%, transparent 80%)', maskImage: 'linear-gradient(to left, #000 10%, transparent 80%)' }}><defs><pattern id="tickfieldai" width="52" height="52" patternUnits="userSpaceOnUse"><path transform="translate(16,38) scale(0.03)" fill="#1A3359" d={TICK} /></pattern></defs><rect width="100%" height="100%" fill="url(#tickfieldai)" /></svg>
          <ProvantNav />
          <div className="ai-hero" style={{ ...WRAP, position: 'relative', paddingTop: '48px', paddingBottom: '72px' }}>
            <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '26px', alignItems: 'flex-start' }}>
              <p style={{ margin: 0, fontSize: '16px', color: '#D5DEEB' }}><Link to="/consultancy" style={{ color: '#D5DEEB', textUnderlineOffset: '4px' }}>Consultancy</Link> / AI governance and risk</p>
              <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.94, letterSpacing: '-0.045em', fontSize: 'clamp(46px, 5.7vw, 82px)', maxWidth: '640px' }}>Put AI to work. Keep it under control.</h1>
              <p style={{ margin: 0, fontSize: 'clamp(19px, 1.7vw, 23px)', lineHeight: 1.4, color: '#D5DEEB', maxWidth: '540px' }}>Readiness, risk and governance for UK organisations adopting AI, from the security practitioners who already run your risk work.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 28px', alignItems: 'center' }}>
                <Link to="/contact?source=ai_page" style={BTN_BRIGHT}>Request a consultation</Link>
                <a href="#how" style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '17px', textDecoration: 'underline', textUnderlineOffset: '6px', textDecorationThickness: '2px', padding: '12px 0' }}>Watch how it works</a>
              </div>
            </div>
            <AiHeroMap />
          </div>
          {/* The film shows at 900px and wider, as the Consultancy one does; narrower screens keep the hero map. */}
          <div id="how" className="cx-stage" style={{ ...WRAP, padding: '0 40px 40px', position: 'relative' }}>
            <Stage show="ai" dark cta={{ to: '/contact?source=ai_explainer', label: 'Request a consultation' }} label={FILM} />
          </div>
        </section>

        <section id="services" className="pb pb-white"><div style={{ ...WRAP, paddingTop: '88px', paddingBottom: '80px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px 64px', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: '36px' }}>
            <h2 style={{ ...H2, fontSize: 'clamp(40px, 5.6vw, 76px)', flex: '1 1 420px', minWidth: 0 }}>What we do on AI.</h2>
            <p style={{ margin: 0, color: '#33425C', flex: '1 1 320px', minWidth: 0, maxWidth: '460px' }}>Part of Provant consultancy. Each piece of work has a fixed scope and ends in something you can show a customer, a board or an auditor.</p>
          </div>
          <div style={{ borderTop: '2px solid #0B1D3A' }}>
            {SERVICES.map((s) => (
              <div key={s.name} className="ai-svc">
                <h3 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 800, fontSize: '24px', lineHeight: 1.15, letterSpacing: '-0.015em' }}>{s.name}</h3>
                <p style={{ margin: 0, color: '#33425C' }}>{s.what}</p>
                <div style={{ fontSize: '16px', color: '#33425C' }}><div>{s.leave}</div><div style={{ fontWeight: 700, color: '#0B1D3A', marginTop: '4px' }}>{s.terms}</div></div>
              </div>
            ))}
          </div>
          <p style={{ margin: '24px 0 0', fontSize: '16px', color: '#33425C', maxWidth: '760px' }}>ISO/IEC 42001 certification is awarded by an accredited body, not by Provant. None of this is legal advice, and it does not cover clinical or healthcare AI.</p>
        </div></section>

        <CaseStudies only="ai" heading="AI work we have led." intro="Three of our consultant case studies. Names and identifying detail are withheld. The photographs are stock images and the diagrams are illustrative." />

        <section id="how-we-run" className="pb pb-white"><div style={{ ...WRAP, paddingTop: '80px', paddingBottom: '88px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px 64px', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: '32px' }}>
            <h2 style={{ ...H2, fontSize: 'clamp(36px, 4.6vw, 60px)', flex: '1 1 420px', minWidth: 0 }}>We run on it ourselves.</h2>
            <p style={{ margin: 0, color: '#33425C', flex: '1 1 320px', minWidth: 0, maxWidth: '460px' }}>Provant is operated day to day by AI agents working under the rules we would write for you.</p>
          </div>
          <div className="ai-run" style={{ borderTop: '2px solid #0B1D3A' }}>
            {RUN.map(([t, p]) => (
              <div key={t} style={{ padding: '22px 0', borderBottom: '1px solid #C5D0DE' }}>
                <h3 style={{ margin: '0 0 6px', fontFamily: DISPLAY, fontWeight: 800, fontSize: '22px', lineHeight: 1.2 }}>{t}</h3>
                <p style={{ margin: 0, fontSize: '16px', color: '#33425C' }}>{p}</p>
              </div>
            ))}
          </div>
        </div></section>

        <section id="contact" style={{ background: '#0B1D3A', color: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
          <svg aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', WebkitMaskImage: 'linear-gradient(to right, #000 10%, transparent 80%)', maskImage: 'linear-gradient(to right, #000 10%, transparent 80%)' }}><defs><pattern id="tickfieldcloseai" width="52" height="52" patternUnits="userSpaceOnUse"><path transform="translate(16,38) scale(0.03)" fill="#1A3359" d={TICK} /></pattern></defs><rect width="100%" height="100%" fill="url(#tickfieldcloseai)" /></svg>
          <svg aria-hidden="true" viewBox="-2 -742 701 742" style={{ position: 'absolute', left: '-50px', bottom: '-80px', height: '380px', width: 'auto' }}><path fill="#16305A" d={TICK} /></svg>
          <div style={{ ...WRAP, position: 'relative', display: 'flex', flexWrap: 'wrap', gap: '28px 56px', alignItems: 'center', justifyContent: 'space-between', paddingTop: '104px', paddingBottom: '104px' }}>
            <div style={{ flex: '1 1 480px', minWidth: 0, maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h2 style={{ ...H2, fontSize: 'clamp(40px, 6vw, 84px)' }}>Tell us where AI is in use.</h2>
              <p style={{ margin: 0, color: '#D5DEEB', maxWidth: '520px' }}>Or where you want it to be. Start with a conversation, and know what the work would cover before you commit.</p>
            </div>
            <Link to="/contact?source=ai_page" style={BTN_BRIGHT}>Request a consultation</Link>
          </div>
        </section>
        <ProvantFooter />
      </div>
    </div>
  );
}
