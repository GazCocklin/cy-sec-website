import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { supabase } from '@/lib/customSupabaseClient';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, Tick, DISPLAY, WRAP, H2, BTN_DARK } from './parts';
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
const INFO = [
  ['Response time', 'We respond to all enquiries within one business day.'],
  ['Confidential', 'All conversations are treated with complete discretion.'],
  ['Prefer a call?', "Note your preferred time and we'll call you directly."],
];
const INPUT = { width: '100%', minHeight: '52px', padding: '12px 14px', boxSizing: 'border-box', border: '1px solid #8FA1BD', borderRadius: '8px', background: '#FFFFFF', color: '#0B1D3A', font: "400 18px 'Red Hat Text', system-ui, sans-serif" };

function Field({ id, label, required, error, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: '1 1 240px', minWidth: 0 }}>
      <label htmlFor={id} style={{ fontWeight: 700, fontSize: '16px' }}>{label}{required ? ' (required)' : ''}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" style={{ margin: 0, fontSize: '15px', fontWeight: 700 }}>{error}</p>}
    </div>
  );
}

function interestFromSource() {
  const src = new URLSearchParams(window.location.search).get('source') || '';
  if (src === 'assessment_dora') return 'dora';
  if (src === 'assessment_nis2') return 'nis2';
  if (src.startsWith('assessment')) return 'assessment';
  if (src.startsWith('grc')) return 'fortifyone';
  if (src.startsWith('vciso')) return 'vciso';
  return '';
}

export default function ProvantContactPage() {
  useProvantPage();
  // Links such as /contact?source=assessment_caf pre-select the matching interest.
  const [form, setForm] = useState(() => ({ name: '', email: '', company: '', phone: '', interest: interestFromSource(), message: '' }));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); if (errors[k]) setErrors((e) => ({ ...e, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim()) e.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.message.trim()) e.message = "Please tell us what you're looking for.";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    const payload = {
      name: form.name.trim(), email: form.email.trim(), company: form.company.trim() || null,
      phone: form.phone.trim() || null, interest: form.interest || null, message: form.message.trim(),
    };
    try {
      const { error } = await supabase.from('contact_submissions').insert([{ ...payload, status: 'new' }]);
      if (error) throw error;
      // Non-blocking: the submission never fails because an email did.
      supabase.functions.invoke('send-contact-confirmation', { headers: { 'x-contact-secret': CONTACT_FORM_SECRET }, body: payload })
        .catch((emailErr) => { console.warn('Contact email failed to send:', emailErr); });
      setSubmitted(true);
    } catch {
      setErrors({ _global: 'Something went wrong and your message was not sent. Please try again, or email support@provant.co.uk.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pv" style={{ background: '#F1F5F9', color: '#0B1D3A', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.5 }}>
      <Helmet>
        <title>Contact Provant</title>
        <meta name="description" content="Talk to Provant about a virtual CISO, DORA or NIS2 readiness, training, or our platforms." />
      </Helmet>
      <Band id="tf-contact">
        <div className="ct-hero" style={{ ...WRAP, position: 'relative', paddingTop: '56px', display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'flex-start' }}>
          <div style={{ fontWeight: 700, fontSize: '16px', color: '#35C3DE' }}>Contact</div>
          <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.94, letterSpacing: '-0.045em', fontSize: 'clamp(48px, 7vw, 100px)', maxWidth: '900px' }}>Tell us what you need to prove.</h1>
          <p style={{ margin: 0, fontSize: 'clamp(19px, 1.7vw, 23px)', lineHeight: 1.4, color: '#D5DEEB', maxWidth: '560px' }}>An audit date, a board question or an exam. Start with a conversation.</p>
        </div>
      </Band>

      <section style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ ...WRAP, display: 'flex', flexWrap: 'wrap', gap: '48px 72px', alignItems: 'flex-start', paddingTop: '72px', paddingBottom: '96px' }}>
          <div style={{ flex: '1 1 280px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div className="sq-on-load" style={{ borderBottom: '1px solid #C5D0DE' }}>
              {INFO.map(([a, b]) => (
                <div key={a} style={{ borderTop: '1px solid #C5D0DE', padding: '18px 0' }}>
                  <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: '20px' }}>{a}</div>
                  <div style={{ color: '#33425C' }}>{b}</div>
                </div>
              ))}
            </div>
            {/* Stock image from Unsplash (free licence), tinted navy: photo-1773777166215-ffb246c73e91 by Aphrodites daughter. */}
            <div className="ph ph-still ct-photo"><img src="/provant/photos/contact.jpg" alt="" width="1000" height="620" loading="lazy" /></div>
          </div>
          <div className="ct-card" style={{ flex: '2 1 480px', minWidth: 0 }}>
            {submitted ? (
              <div role="status" style={{ background: '#0B1D3A', color: '#FFFFFF', padding: '48px 44px', display: 'flex', flexDirection: 'column', gap: '18px', alignItems: 'flex-start' }}>
                <Tick className="tk" h={64} color="#35C3DE" />
                <h2 style={{ ...H2, fontSize: 'clamp(34px, 4vw, 52px)' }}>Thanks. We have your message.</h2>
                <p style={{ margin: 0, color: '#D5DEEB', maxWidth: '480px' }}>We respond to all enquiries within one business day. A confirmation is on its way to {form.email.trim()}.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '22px 24px' }}>
                  <Field id="c-name" label="Your name" required error={errors.name}>
                    <input id="c-name" type="text" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} style={INPUT} />
                  </Field>
                  <Field id="c-email" label="Email" required error={errors.email}>
                    <input id="c-email" type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-err' : undefined} style={INPUT} />
                  </Field>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '22px 24px' }}>
                  <Field id="c-company" label="Company">
                    <input id="c-company" type="text" autoComplete="organization" value={form.company} onChange={(e) => set('company', e.target.value)} style={INPUT} />
                  </Field>
                  <Field id="c-phone" label="Phone">
                    <input id="c-phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} style={INPUT} />
                  </Field>
                </div>
                <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
                  <legend style={{ fontWeight: 700, fontSize: '16px', padding: '0 0 10px' }}>What are you interested in? (optional)</legend>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {INTERESTS.map((it) => {
                      const on = form.interest === it.value;
                      return (
                        <button key={it.value} type="button" aria-pressed={on} onClick={() => set('interest', on ? '' : it.value)}
                          style={{ minHeight: '44px', padding: '0 16px', borderRadius: '8px', cursor: 'pointer', font: "700 16px 'Red Hat Text', system-ui, sans-serif", border: '1px solid #0B1D3A', background: on ? '#0B1D3A' : 'transparent', color: on ? '#FFFFFF' : '#0B1D3A' }}>
                          {it.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                <Field id="c-message" label="How can we help?" required error={errors.message}>
                  <textarea id="c-message" rows={6} value={form.message} onChange={(e) => set('message', e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-err' : undefined} style={{ ...INPUT, resize: 'vertical' }} />
                </Field>
                {errors._global && <p role="alert" style={{ margin: 0, fontWeight: 700 }}>{errors._global}</p>}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 24px', alignItems: 'center' }}>
                  <button type="submit" disabled={submitting} style={{ ...BTN_DARK, opacity: submitting ? 0.7 : 1 }}>{submitting ? 'Sending' : 'Send message'}</button>
                  <span style={{ color: '#33425C', fontSize: '16px' }}>Your details are kept confidential and never sold.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
      <ProvantFooter />
    </div>
  );
}
