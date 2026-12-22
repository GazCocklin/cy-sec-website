// Sections of the Provant GRC page. Rebuilt 20 Dec 2026 after Gaz's feedback that
// the page was too skewed to the questionnaire upload: it now presents a GRC tool
// first, with answering customer questionnaires as one thing it does.
//
// The screens are captures of the "Provant GRC, signed in" mock-up on the design
// canvas (Provant brand directions, GrcApp.dc.html), used at Gaz's request until
// the product exists. They show example data. The page says so under the hero
// and the product is described as in development. Replace them with real
// screenshots when there are some; do not present them as a shipped product.
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { DISPLAY, WRAP, H2, LINK, BTN_BRIGHT, Tick } from './parts';
import { useArrive, useDrift } from './homeV2';
import './provant.css';

const G = '/provant/grc/';
const KICK = { fontWeight: 700, fontSize: '16px', paddingBottom: '14px' };
const HEAD = { display: 'flex', flexWrap: 'wrap', gap: '16px 64px', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: '44px' };
const H2S = { ...H2, fontSize: 'clamp(38px, 5.2vw, 68px)', flex: '1 1 440px', minWidth: 0 };
const LEAD = { margin: 0, flex: '1 1 320px', minWidth: 0, maxWidth: '470px' };

// One mock-up screen. `phone` is a tighter crop so the text stays readable on a phone.
function Shot({ name, phone, alt, w, h, tone = 'light' }) {
  return (
    <picture>
      {phone && <source media="(max-width: 640px)" srcSet={`${G}${phone}.webp`} />}
      <img className={`gshot gshot-${tone}`} src={`${G}${name}.webp`} alt={alt} width={w} height={h} loading="lazy" />
    </picture>
  );
}

export function GrcHero() {
  const ref = useRef(null);
  const on = useArrive();
  useDrift(ref);
  return (
    <div style={{ ...WRAP, position: 'relative', paddingTop: '44px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 64px', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, fontSize: 'clamp(44px, 5.8vw, 80px)', lineHeight: 0.98, letterSpacing: '-0.04em', flex: '1.3 1 520px', minWidth: 0 }}>Know where you stand. Prove it to anyone who asks.</h1>
        <div style={{ flex: '1 1 340px', minWidth: 0, maxWidth: '470px', display: 'flex', flexDirection: 'column', gap: '22px', alignItems: 'flex-start' }}>
          <p style={{ margin: 0, fontSize: '20px', lineHeight: 1.45, color: '#D5DEEB' }}>Provant GRC is where a UK small business runs its security. Assess yourself in plain English, see your risks and what to fix first, and keep the evidence. When a customer, insurer or auditor asks, the answer is already there.</p>
          <div style={{ display: 'flex', gap: '12px 28px', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="#early" style={BTN_BRIGHT}>Get early access</a>
            <a href="#does" style={{ ...LINK, color: '#FFFFFF' }}>See what it does</a>
          </div>
        </div>
      </div>
      <div ref={ref} className={`gh-stage${on ? ' hv-on' : ''}`}>
        <div className="hv-in gh-a" style={{ '--i': 1 }}><div className="hv-l" style={{ '--d': 10 }}>
          <Shot tone="dark" name="home" phone="home-phone" w="2880" h="1366" alt="Provant GRC home screen: 22 of 36 controls in place today, up from 14 in October, with a grid showing each control by area as in place, partly, not in place or not assessed" />
        </div></div>
        <div className="hv-in gh-b" style={{ '--i': 3 }}><div className="hv-l" style={{ '--d': 34 }}>
          <img className="gshot gshot-light" src={`${G}fix-first.webp`} alt="Fix first: three actions in priority order, each with an owner, a due date and the requirements it meets" width="950" height="976" loading="lazy" />
        </div></div>
      </div>
    </div>
  );
}

const CUTS = [
  { when: 'At launch', line: 'Know where you stand and answer your customers.', parts: [
    ['Assessment', 'Where do we stand? Plain-English controls, each marked in place, partly, not in place or not assessed.'],
    ['Frameworks', 'The same answers measured against ISO 27001, NIST CSF and Cyber Essentials.'],
    ['Actions', 'What to fix, who owns it and by when.'],
    ['Questionnaires', 'Answer what customers send from what you already know.'],
  ] },
  { when: 'Next', line: 'Run security day to day and prove it.', parts: [
    ['Risk register', 'What could hurt you, how badly, and what you are doing about it.'],
    ['Policies', 'The handful of documents customers ask for, owned and reviewed.'],
    ['Evidence', 'Proof kept against each answer and reused everywhere.'],
  ] },
  { when: 'Later', line: 'Check the firms you rely on. One page for the board.', parts: [
    ['Suppliers', 'The same questions, asked of the firms you rely on.'],
    ['Board report', 'One page for the owner or the board.'],
  ] },
];

export function GrcDoes() {
  return (
    <section id="does" style={{ background: '#FFFFFF' }}>
      <div className="gh-after" style={{ ...WRAP, paddingBottom: '96px' }}>
        <p style={{ margin: 0, color: '#33425C', fontSize: '15px', paddingBottom: '56px' }}>The screens on this page are a design mock-up with example data. Provant GRC is in development.</p>
        <div style={{ ...KICK, color: '#0E7490' }}>What it does</div>
        <div style={HEAD}>
          <h2 style={H2S}>One place to run your security.</h2>
          <p style={{ ...LEAD, color: '#33425C' }}>Nine parts with one set of answers underneath. You assess once, and everything else is worked out from it.</p>
        </div>
        <div className="sq gdoes">
          {CUTS.map((c) => (
            <div key={c.when} style={{ borderTop: '3px solid #0891B2', paddingTop: '18px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '22px' }}>{c.when}</div>
              <div style={{ color: '#33425C', fontSize: '16px', padding: '4px 0 18px', minHeight: '48px' }}>{c.line}</div>
              {c.parts.map(([name, text]) => (
                <div key={name} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', borderTop: '1px solid #C5D0DE', padding: '16px 0' }}>
                  <Tick h={14} style={{ marginTop: '7px' }} />
                  <div><div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '19px' }}>{name}</div><div style={{ color: '#33425C', fontSize: '16px' }}>{text}</div></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Goes inside the existing Frameworks section, under the one-answer mapping.
export function GrcFrameworksShot() {
  return (
    <div className="sq" style={{ paddingTop: '64px' }}>
      <Shot name="frameworks" phone="frameworks-phone" w="2320" h="986" alt="Frameworks screen: 61 of 93 ISO 27001 Annex A controls met, 68 of 106 NIST CSF subcategories met, and 4 of 5 Cyber Essentials control areas met, all worked out from the same 36 controls" />
    </div>
  );
}

export function GrcRisks() {
  return (
    <section id="risks" style={{ background: '#0B1D3A', color: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
      <Tick h={460} color="#16305A" style={{ position: 'absolute', right: '-60px', top: '-50px' }} />
      <div style={{ ...WRAP, position: 'relative', paddingTop: '96px', paddingBottom: '104px' }}>
        <div style={{ ...KICK, color: '#35C3DE' }}>Risks and actions</div>
        <div style={HEAD}>
          <h2 style={H2S}>Know your risks. Fix what matters first.</h2>
          <p style={{ ...LEAD, color: '#D5DEEB' }}>Every gap becomes an action with an owner and a date. Actions are ranked by the requirements they meet and the risks they lower, so the first thing on the list is the one that changes most.</p>
        </div>
        <div className="sq"><Shot name="risks-actions" phone="risks" w="2320" h="976" alt="Risks and Fix first screens: a five-by-five risk grid with two high risks, each tied to the action that treats it, beside the three actions to do first with their owners and due dates" /></div>
      </div>
    </section>
  );
}

export function GrcRecords() {
  return (
    <section className="pb pb-tf" id="records" style={{ background: '#F1F5F9' }}>
      <div style={{ ...WRAP, paddingTop: '96px', paddingBottom: '96px' }}>
        <div style={{ ...KICK, color: '#0E7490' }}>Policies, evidence, suppliers</div>
        <div style={HEAD}>
          <h2 style={H2S}>The paperwork, kept current.</h2>
          <p style={{ ...LEAD, color: '#33425C' }}>Policies with an owner and a review date. Evidence kept against the control it proves, with a warning before it expires. The suppliers that hold your data, and when each was last reviewed.</p>
        </div>
        <div className="sq"><Shot name="records" phone="records-phone" w="2320" h="528" alt="Policies, Evidence and Suppliers panels: 9 of 12 policies current, 41 of 48 evidence items current, and 6 of 9 suppliers reviewed" /></div>
      </div>
    </section>
  );
}

const STEPS = [
  ['Upload it', 'Spreadsheet, PDF or portal export. Whatever your customer sent.'],
  ['Drafted from your controls', 'Each answer comes from what you have already assessed, with the evidence behind it.'],
  ['Checked if you want', 'A Provant consultant can review the answers before they go. Optional and paid.'],
  ['Sent back', "In your customer's own format, ready to return."],
];

export function GrcQuestionnaires() {
  return (
    <section id="questionnaires" style={{ background: '#FFFFFF' }}>
      <div style={{ ...WRAP, paddingTop: '96px', paddingBottom: '96px' }}>
        <div style={{ ...KICK, color: '#0E7490' }}>Customer questionnaires</div>
        <div style={HEAD}>
          <h2 style={H2S}>A customer questionnaire arrives mostly answered.</h2>
          <p style={{ ...LEAD, color: '#33425C' }}>Answers are built from your controls, risks and evidence, so nothing is typed twice. No yes without an answer of yours behind it, and every no gets a date and a plan.</p>
        </div>
        <div className="sq"><Shot tone="dark" name="send" phone="send-phone" w="2416" h="766" alt="Ready to send screen: a supplier security questionnaire with 58 of 62 questions answered from your controls and 4 that need you, beside a one-page board report for December" /></div>
        <ol className="sq gsteps">
          {STEPS.map(([name, text], i) => (
            <li key={name}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: '15px', color: '#0891B2', fontVariantNumeric: 'tabular-nums' }}>0{i + 1}</div>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '20px', padding: '4px 0 6px' }}>{name}</div>
              <div style={{ color: '#33425C', fontSize: '16px' }}>{text}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function GrcEarly() {
  return (
    <section className="pb pb-tf" id="early" style={{ background: '#F1F5F9' }}>
      <div style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '28px 56px', alignItems: 'center', justifyContent: 'space-between', paddingTop: '88px', paddingBottom: '88px' }}>
        <div style={{ flex: '1 1 520px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <h2 style={{ ...H2, fontSize: 'clamp(36px, 4.6vw, 60px)' }}>Be one of the first to use it.</h2>
          <p style={{ margin: 0, color: '#33425C', maxWidth: '560px' }}>Provant GRC is in development. Join the early access list and we will be in touch as the first version is ready. If you have a customer questionnaire waiting, bring it.</p>
        </div>
        <Link to="/contact?source=grc_early_access" style={{ display: 'inline-flex', alignItems: 'center', height: '52px', padding: '0 26px', background: '#0B1D3A', color: '#FFFFFF', fontWeight: 700, fontSize: '16px', textDecoration: 'none', borderRadius: '8px' }}>Get early access</Link>
      </div>
    </section>
  );
}
