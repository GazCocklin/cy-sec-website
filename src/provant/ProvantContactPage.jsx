import React, { useEffect, useRef, useState } from 'react';
import Seo from './Seo';
import { supabase } from '@/lib/customSupabaseClient';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, Tick, TickField, Wordmark, TICK } from './parts';
import { courseForSource } from './trainingData';
import { trackEnquiry } from '@/lib/track';
import './provant.css';

// Contact page in the Provant identity. The submission path is the same as the
// legacy ContactPage: insert into contact_submissions, then fire the
// send-contact-confirmation edge function without blocking on it.

// Shared secret required by send-contact-confirmation. Not a true secret (it
// ships in the browser bundle); it only blocks direct calls that skip the form.
const CONTACT_FORM_SECRET = 'I0EaNqHxvPPlvuqbWZnpokVefeXReIpfUfDXCIUlQYk';

// Values are stored with each submission, so they are unchanged; only labels moved to Provant names.
const INTERESTS = [
  { value: 'vciso', label: 'Virtual CISO' },
  { value: 'assessment', label: 'Assessment' },
  { value: 'dora', label: 'DORA readiness' },
  { value: 'nis2', label: 'NIS2 readiness' },
  { value: 'training', label: 'Training' },
  { value: 'fortifyone', label: 'Provant GRC' },
  { value: 'fortifylearn', label: 'Provant Learn' },
  { value: 'other', label: 'General enquiry' },
];
// What happens after sending. The first line is a promise the old page already made.
const NEXT = [
  'We reply within one business day.',
  'Everything you send is treated in confidence.',
  'Prefer a call? Say when, and we will ring you.',
];

function Field({ id, label, optional, error, children }) {
  return (
    <div className={`cb-field${error ? ' bad' : ''}`}>
      <label htmlFor={id}>{label}{optional && <span> optional</span>}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert">{error}</p>}
    </div>
  );
}

// One line of the brief: fills in as the form is typed, and earns a tick when it is good to send.
function BriefRow({ label, value, placeholder, done, needed }) {
  return (
    <div className={`cb-row${done ? ' done' : ''}${value ? ' has' : ''}`}>
      <div className="cb-row-k">{label}{needed && !done && <i>needed</i>}</div>
      <div className="cb-row-v">{value || placeholder}</div>
      <svg className="cb-row-t" aria-hidden="true" viewBox="-2 -742 701 742"><path d={TICK} /></svg>
    </div>
  );
}

// What the visitor was looking at when they chose to enquire. `interest` is the
// topic chip to pre-select; `about` is the course, format or assessment, shown in
// an editable field and sent as the first line of the message; `waitlist` marks
// the short early-access form. An unknown or missing source gives the plain form.
const ASSESSMENT_NAMES = {
  maturity: 'Security maturity assessment', caf: 'NCSC CAF assessment', architecture: 'Security architecture review',
  threat: 'Threat modelling and attack paths', ai: 'AI risk assessment', dora: 'DORA readiness', nis2: 'NIS2 readiness',
};
// Sources the site's own links use that carry no course or assessment of their own.
const PLAIN_SOURCES = ['assessment', 'vciso', 'grc_signin', 'fortify_learn', 'prof_cert_page_cta'];
function contextFromSource() {
  // `source` is what goes to analytics: one of the site's own link names, 'other' for
  // anything else in the address, 'direct' for none. The address can be typed or edited
  // by anyone, so its raw text is never passed on (24 Dec 2026).
  const none = { interest: '', about: '', waitlist: false, source: 'direct' };
  if (typeof window === 'undefined') return none;
  const src = new URLSearchParams(window.location.search).get('source') || '';
  if (!src) return none;
  const known = { waitlist: false, source: src };
  if (src.startsWith('assessment')) {
    const id = src.replace(/^assessment_?/, '');
    const interest = id === 'dora' || id === 'nis2' ? id : 'assessment';
    return { ...known, interest, about: ASSESSMENT_NAMES[id] || '', source: !id || ASSESSMENT_NAMES[id] ? src : 'other' };
  }
  if (src === 'grc_early_access') return { ...known, interest: 'fortifyone', about: 'Early access to Provant GRC', waitlist: true };
  if (src.startsWith('grc')) return { ...known, interest: 'fortifyone', about: '', source: PLAIN_SOURCES.includes(src) ? src : 'other' };
  if (src.startsWith('vciso')) return { ...known, interest: 'vciso', about: '', source: PLAIN_SOURCES.includes(src) ? src : 'other' };
  if (src === 'training_programme') return { ...known, interest: 'training', about: 'A training programme built for us' };
  if (src === 'training_course_request') return { ...known, interest: 'training', about: 'A course that is not listed' };
  const course = courseForSource(src);
  if (course) return { ...known, interest: 'training', about: `${course.name}, ${course.format}` };
  return { ...none, source: PLAIN_SOURCES.includes(src) ? src : 'other' };
}

export default function ProvantContactPage() {
  useProvantPage();
  // Links such as /contact?source=assessment_caf pre-select the matching interest.
  const [context] = useState(contextFromSource);
  const [form, setForm] = useState(() => ({ name: '', email: '', company: '', phone: '', interest: context.interest, about: context.about, message: '' }));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); if (errors[k]) setErrors((e) => ({ ...e, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim()) e.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.message.trim() && !context.waitlist) e.message = "Please tell us what you're looking for.";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    const payload = {
      name: form.name.trim(), email: form.email.trim(), company: form.company.trim() || null,
      phone: form.phone.trim() || null, interest: form.interest || null,
      // The course, format or assessment travels as the first line of the message,
      // so it reaches the saved enquiry and the notification email unchanged.
      message: [form.about.trim() && `Regarding: ${form.about.trim()}`, form.message.trim()].filter(Boolean).join('\n\n'),
    };
    try {
      // The row's id is made here so the email function can record, against this
      // enquiry, whether each of its two emails was accepted for sending.
      const id = window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : undefined;
      const { error } = await supabase.from('contact_submissions').insert([{ ...(id ? { id } : {}), ...payload, status: 'new' }]);
      if (error) throw error;
      // Non-blocking: the enquiry is saved whether or not an email goes out, which is
      // why the thank-you promises a reply and not a confirmation email.
      supabase.functions.invoke('send-contact-confirmation', { headers: { 'x-contact-secret': CONTACT_FORM_SECRET }, body: { ...payload, id } })
        .catch((emailErr) => { console.warn('Contact email failed to send:', emailErr); });
      // Fixed values only. "Regarding" can be edited, so analytics is told whether it
      // was pre-filled, never what it says.
      trackEnquiry({ topic: form.interest, regarding: !context.about ? 'none' : form.about.trim() === context.about ? 'prefilled' : 'edited', source: context.source });
      setSubmitted(true);
    } catch {
      setErrors({ _global: 'Something went wrong and your message was not sent. Please try again, or email support@provant.co.uk.' });
    } finally {
      setSubmitting(false);
    }
  };

  // After sending, the form collapses; bring the thank-you and the stamped brief into view.
  const stage = useRef(null);
  useEffect(() => { if (submitted && stage.current) stage.current.scrollIntoView({ block: 'start' }); }, [submitted]);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
  const interestLabel = (INTERESTS.find((i) => i.value === form.interest) || {}).label || '';
  const need = context.waitlist ? [!!form.name.trim(), emailOk] : [!!form.name.trim(), emailOk, !!form.message.trim()];
  const ready = need.filter(Boolean).length;
  const firstName = form.name.trim().split(/\s+/)[0];

  return (
    <div className="pv cb">
      <Seo title="Contact Provant: request a consultation" description="Request a consultation with Provant about a virtual CISO, an assessment, DORA or NIS2 readiness, training, or our platforms." path="/contact" />
      <Band id="tf-contact" />
      {/* Its own section, not inside the band: the band clips its contents, which would stop the brief following the reader down the form. */}
      <section className="cb-sec">
        <TickField id="tf-contact-stage" />
        <div className="cb-stage" ref={stage}>
          <div className="cb-left">
            <div className="cb-kick">{context.waitlist ? 'Provant GRC early access' : 'Request a consultation'}</div>
            <h1 className="cb-h1">Tell us what you need to <span>prove.</span></h1>
            {submitted ? (
              <div role="status" className="cb-thanks">
                <p className="cb-thanks-h">Thanks{firstName ? `, ${firstName}` : ''}. {context.waitlist ? 'You are on the early access list.' : 'We have your enquiry.'}</p>
                <p>{context.waitlist ? `We will write to ${form.email.trim()} when early access opens.` : `We will reply to ${form.email.trim()} within one business day.`}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="cb-form">
                <p className="cb-lede">{context.waitlist ? 'Leave your name and email and we will tell you when early access opens.' : 'An audit date, a board question or an exam. Start with a conversation.'}</p>
                {/* Early access: the visitor has already said what it is about by pressing the button. */}
                {!context.waitlist && <fieldset className="cb-about">
                  <legend>What is it about?<span> optional</span></legend>
                  <div className="cb-chips">
                    {INTERESTS.map((it) => {
                      const on = form.interest === it.value;
                      return (
                        <button key={it.value} type="button" aria-pressed={on} onClick={() => set('interest', on ? '' : it.value)} className={`cb-chip${on ? ' on' : ''}`}>
                          <Tick h={11} color="#0B1D3A" />{it.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>}
                <div className="cb-two">
                  <Field id="c-name" label="Your name" error={errors.name}>
                    <input id="c-name" type="text" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} aria-required="true" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} />
                  </Field>
                  <Field id="c-email" label="Email" error={errors.email}>
                    <input id="c-email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={(e) => set('email', e.target.value)} aria-required="true" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-err' : undefined} />
                  </Field>
                </div>
                <div className="cb-two">
                  <Field id="c-company" label="Organisation" optional>
                    <input id="c-company" type="text" autoComplete="organization" value={form.company} onChange={(e) => set('company', e.target.value)} />
                  </Field>
                  {!context.waitlist && <Field id="c-phone" label="Phone" optional>
                    <input id="c-phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                  </Field>}
                </div>
                {context.about && !context.waitlist && (
                  <Field id="c-about" label="Regarding" optional>
                    <input id="c-about" type="text" value={form.about} onChange={(e) => set('about', e.target.value)} />
                  </Field>
                )}
                {!context.waitlist && <Field id="c-message" label="What do you need?" error={errors.message}>
                  <textarea id="c-message" rows={5} value={form.message} onChange={(e) => set('message', e.target.value)} aria-required="true" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-err' : undefined} />
                </Field>}
                {errors._global && <p role="alert" className="cb-global">{errors._global}</p>}
                <div className="cb-send">
                  <button type="submit" disabled={submitting}>{submitting ? 'Sending' : context.waitlist ? 'Join early access' : 'Send the brief'}<svg aria-hidden="true" viewBox="0 0 20 12" width="20" height="12"><path d="M0 6h17M12 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
                  <span>Kept confidential. Never sold.</span>
                </div>
              </form>
            )}
          </div>

          {/* The brief: the same answers, set out as the note we will read. Decorative for
              screen readers, which already have the form. */}
          <aside className={`cb-brief${submitted ? ' sent' : ''}`} aria-hidden="true">
            <div className="cb-paper">
              <div className="cb-paper-top">
                <Wordmark h={20} />
                <div className="cb-ref">{submitted ? 'Brief · sent' : 'Brief · draft'}</div>
              </div>
              <div className="cb-paper-h">{context.waitlist ? 'Early access request' : 'Consultation brief'}</div>
              <BriefRow label="From" value={form.name.trim()} placeholder="Your name" done={need[0]} needed />
              <BriefRow label="Reply to" value={form.email.trim()} placeholder="Your email" done={need[1]} needed />
              <BriefRow label="Organisation" value={form.company.trim()} placeholder="Optional" done={!!form.company.trim()} />
              <BriefRow label="About" value={[interestLabel, form.about.trim()].filter(Boolean).join(': ')} placeholder="Optional" done={!!interestLabel || !!form.about.trim()} />
              {!context.waitlist && <BriefRow label="What you need" value={form.message.trim().slice(0, 160)} placeholder="A sentence or two is enough" done={need[2]} needed />}
              <div className="cb-meter">
                <div className="cb-meter-bar">{need.map((ok, i) => <span key={i} className={ok ? 'on' : ''} />)}</div>
                <div className="cb-meter-t">{submitted ? 'Sent to Provant' : ready === need.length ? 'Ready to send' : `${ready} of ${need.length} needed`}</div>
              </div>
              <svg className="cb-stamp" viewBox="-2 -742 701 742"><path d={TICK} /></svg>
            </div>
            <ul className="cb-next">
              {NEXT.map((n) => <li key={n}><Tick h={12} color="#35C3DE" />{n}</li>)}
            </ul>
          </aside>
        </div>
      </section>
      <ProvantFooter />
    </div>
  );
}
