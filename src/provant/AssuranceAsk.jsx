// "Has a customer asked you to prove your security?" Added 24 Dec 2026 after a
// mystery-shopper test: a managing director arrives with a customer's demand, not with
// the words "security maturity assessment", so the page now makes that link for them.
// It sits straight under the Consultancy hero. Every promise here is one the maturity
// assessment card already makes (evidence reviewed, gaps ranked, a prioritised plan).
import React from 'react';
import { Link } from 'react-router-dom';
import { Tick } from './parts';
import './provant.css';

const ASKED = ['A supplier questionnaire', 'A contract bid', 'A customer audit'];
const STEPS = [
  ['We review what you have', 'Your policies, your controls and what your IT provider does for you, read against what the customer is asking.'],
  ['We find the gaps', 'Ranked by what the customer will look at first, so the time you have goes where it counts.'],
  ['You get a plan you can share', 'A written, prioritised plan and a plain account of how you manage cyber risk.'],
];

export default function AssuranceAsk() {
  return (
    <section id="assurance" className="aq">
      <div className="aq-in">
        <div className="aq-l">
          <ul className="aq-asked" aria-label="What customers ask for">
            {ASKED.map((a) => <li key={a}>{a}</li>)}
          </ul>
          <h2 className="aq-h">Has a customer asked you to <span>prove</span> your security?</h2>
          <p className="aq-p">You do not need to know which assessment to ask for. Tell us what the customer wants and when, and we will work back from the date.</p>
          <Link to="/contact?source=customer_assurance" className="aq-cta">Discuss your requirements<svg aria-hidden="true" viewBox="0 0 20 12" width="20" height="12"><path d="M0 6h17M12 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg></Link>
        </div>
        <ol className="aq-steps">
          {STEPS.map(([h, d], i) => (
            <li key={h}>
              <span className="aq-n" aria-hidden="true">{i + 1}</span>
              <div><h3>{h}</h3><p>{d}</p></div>
              {i === STEPS.length - 1 && <Tick h={18} color="#0891B2" style={{ flex: 'none', marginTop: '6px' }} />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
