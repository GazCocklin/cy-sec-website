import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import ProvantFooter from './ProvantFooter';
import useProvantPage from './useProvantPage';
import { Band, Tick, TICK, DISPLAY, BTN_BRIGHT, BTN_DARK, BTN_QUIET } from './parts';
import { supabaseUrl } from '@/lib/customSupabaseClient';
import { track, trackEnquiry } from '@/lib/track';
import './provant.css';

// Shaping 2027: ideas Provant is weighing, shown so visitors can say which they
// would use. Nothing here is a promise or a date.
//
// The ideas come from the control room's ideas wall. Only the ones Gaz has put
// live reach this page, and only in their public wording: a title, a short pitch,
// a few points and a design mock-up. The page reads and writes through one server
// function (supabase/functions/ideas-public) and nothing else.
//
// Three things a visitor can do, none of which needs an account:
//   - say they would use an idea (one press, can be undone);
//   - leave an email to be told first, kept against that idea and this page;
//   - suggest something that is not listed.
// No counts are shown here. They are read in the control room.

const API = `${supabaseUrl}/functions/v1/ideas-public`;
const STORE = 'pv-shaping';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// The same test the database applies before it will store a mock-up: nothing that
// can run, load or submit. A mock-up that fails it is not drawn.
const NOT_INERT = /<\s*\/?\s*(script|iframe|object|embed|link|meta|base|form|input|button|textarea|select|img|video|audio|source|a|foreignobject|use|image)\b|\son[a-z]+\s*=|javascript:|@import|url\s*\(|expression\s*\(|&#|\\[0-9a-f]/i;

const WORDS = {
  slow_down: 'That is a lot in a short time. Please try again in an hour.',
  bad_email: 'That does not look like an email address. Check it and try again.',
  bad_text: 'Tell us a little more: between 3 and 300 characters.',
  failed: 'That did not go through. Check your connection and try again.',
};

// What this browser has already said, so a press is remembered on the next visit.
// Nothing is saved until the visitor presses something.
function readStore() {
  try { const s = JSON.parse(window.localStorage.getItem(STORE) || '{}'); return { v: s.v || '', liked: s.liked || [], told: s.told || [] }; }
  catch { return { v: '', liked: [], told: [] }; }
}
function writeStore(s) { try { window.localStorage.setItem(STORE, JSON.stringify(s)); } catch { /* private browsing: the press still counts */ } }
function visitorId(store) {
  if (store.v) return store.v;
  const c = window.crypto;
  const id = c && c.randomUUID ? c.randomUUID() : Array.from(c.getRandomValues(new Uint8Array(16)), (x) => x.toString(16).padStart(2, '0')).join('');
  store.v = id; writeStore(store);
  return id;
}
async function send(body) {
  try {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    return j.result || 'failed';
  } catch { return 'failed'; }
}

// The design mock-up of an idea. It is plain HTML and CSS drawn for this idea, kept
// apart from the page's own styles so neither can disturb the other.
function Mock({ html }) {
  const host = useRef(null);
  const safe = html && !NOT_INERT.test(html);
  useEffect(() => {
    if (!host.current || !safe) return;
    const root = host.current.shadowRoot || host.current.attachShadow({ mode: 'open' });
    root.innerHTML = html;
  }, [html, safe]);
  if (!safe) return null;
  return (
    <figure className="sh-fig">
      <div ref={host} />
      <figcaption>Design mock-up. This is not a live feature and may never be built.</figcaption>
    </figure>
  );
}

function Idea({ idea, flip, store, setStore }) {
  const liked = store.liked.includes(idea.id);
  const told = store.told.includes(idea.id);
  const [email, setEmail] = useState('');
  const [news, setNews] = useState(false);
  const [trap, setTrap] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const points = Array.isArray(idea.points) ? idea.points.filter((p) => typeof p === 'string' && p).slice(0, 4) : [];

  const like = async () => {
    if (busy) return;
    setBusy(true); setNote('');
    const next = { ...store, liked: liked ? store.liked.filter((x) => x !== idea.id) : [...store.liked, idea.id] };
    const result = await send({ kind: liked ? 'unlike' : 'like', idea: idea.id, visitor: visitorId(next) });
    if (result === 'ok') { setStore(next); writeStore(next); if (!liked) track('shaping_like', { idea: idea.id }); }
    else setNote(WORDS[result] || WORDS.failed);
    setBusy(false);
  };
  const tell = async (ev) => {
    ev.preventDefault();
    if (busy) return;
    if (!EMAIL.test(email.trim())) { setNote(WORDS.bad_email); return; }
    setBusy(true); setNote('');
    const next = { ...store, told: [...store.told, idea.id], liked: liked ? store.liked : [...store.liked, idea.id] };
    const visitor = visitorId(next);
    const result = await send({ kind: 'signup', idea: idea.id, email: email.trim(), news, visitor, trap });
    if (result === 'ok') {
      // Asking to be told first is also a vote for the idea.
      if (!liked) await send({ kind: 'like', idea: idea.id, visitor });
      setStore(next); writeStore(next); setEmail('');
      trackEnquiry({ topic: 'other', regarding: 'none', source: 'shaping_2027' });
    } else setNote(WORDS[result] || WORDS.failed);
    setBusy(false);
  };

  return (
    <section className={`sh-idea${flip ? ' flip' : ''}`} aria-labelledby={`sh-${idea.id}`}>
      <div className="sh-wrap sh-two">
        <div className="sh-words">
          {idea.for && <p className="sh-for">For {idea.for}</p>}
          <h2 id={`sh-${idea.id}`}>{idea.title}</h2>
          <p>{idea.pitch}</p>
          {points.length > 0 && (
            <ul className="sh-ticks">
              {points.map((p) => <li key={p}><Tick h={19} style={{ marginTop: '6px' }} /><span>{p}</span></li>)}
            </ul>
          )}
          <div className="sh-say">
            <div className="sh-row">
              <button type="button" className={`sh-like${liked ? ' on' : ''}`} aria-pressed={liked} disabled={busy} onClick={like} style={liked ? BTN_QUIET : BTN_DARK}>
                {liked && <Tick h={15} style={{ marginRight: '9px' }} />}{liked ? 'Counted. Thank you' : 'I would use this'}
              </button>
            </div>
            {told ? (
              <p className="sh-done" role="status">Done. You will hear from us first when there is something to try.</p>
            ) : (
              <form className="sh-row" onSubmit={tell} noValidate>
                <label className="sh-hide" htmlFor={`sh-email-${idea.id}`}>Email address</label>
                <input id={`sh-email-${idea.id}`} type="email" autoComplete="email" maxLength={254} placeholder="you@example.co.uk" value={email} onChange={(e) => { setEmail(e.target.value); if (note) setNote(''); }} />
                <input className="sh-hide" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
                <button type="submit" disabled={busy} style={BTN_QUIET}>Tell me first</button>
              </form>
            )}
            {note && <p className="sh-note" role="alert">{note}</p>}
            {!told && (
              <>
                <label className="sh-opt"><input type="checkbox" checked={news} onChange={(e) => setNews(e.target.checked)} /><span>Also send me occasional Provant Learn news.</span></label>
                <p className="sh-fine">We email you about this idea only, unless you tick the box. To be removed at any time, write to privacy@provant.co.uk. <Link to="/privacy-policy">Privacy</Link></p>
              </>
            )}
          </div>
        </div>
        <Mock html={idea.mock} />
      </div>
    </section>
  );
}

export default function ProvantShapingPage() {
  useProvantPage();
  // null while the list is on its way, an array once it has arrived, false if it could not be read.
  const [ideas, setIdeas] = useState(null);
  const [store, setStore] = useState({ v: '', liked: [], told: [] });
  const [wish, setWish] = useState('');
  const [wishTrap, setWishTrap] = useState('');
  const [wishState, setWishState] = useState('');
  const [wishBusy, setWishBusy] = useState(false);

  useEffect(() => {
    setStore(readStore());
    let live = true;
    fetch(API).then((r) => r.json()).then((j) => { if (live) setIdeas(Array.isArray(j.ideas) ? j.ideas : false); }).catch(() => { if (live) setIdeas(false); });
    return () => { live = false; };
  }, []);

  const suggest = async (ev) => {
    ev.preventDefault();
    if (wishBusy || !wish.trim()) return;
    setWishBusy(true); setWishState('');
    const next = { ...store };
    const result = await send({ kind: 'suggest', text: wish.trim(), visitor: visitorId(next), trap: wishTrap });
    if (result === 'ok') { setStore(next); setWish(''); setWishState('ok'); track('shaping_suggest', {}); }
    else setWishState(WORDS[result] || WORDS.failed);
    setWishBusy(false);
  };

  return (
    <div className="pv sh" style={{ background: '#FFFFFF', color: '#33425C', fontFamily: "'Red Hat Text', system-ui, sans-serif", fontSize: '18px', lineHeight: 1.55 }}>
      <Seo
        title="Shaping 2027: tell us what to build | Provant"
        description="Ideas Provant is weighing for 2027, each with a design mock-up. None is a promise. Say which you would use, or ask to be told first."
        path="/shaping-2027"
        shareTitle="Shaping 2027: tell us what to build"
      />

      <Band id="tf-shaping">
        <div className="sh-wrap sh-open">
          <h1 style={{ margin: 0, fontFamily: DISPLAY, fontWeight: 900, lineHeight: 0.96, letterSpacing: '-0.04em', fontSize: 'clamp(44px, 6.6vw, 92px)', maxWidth: '13ch' }}>What we build in 2027 is not settled yet.</h1>
          <p>These are ideas we are weighing for Provant. None of them is a promise or a date. Tell us which ones you would use, and those are the ones we plan first.</p>
          <div className="sh-how">
            <span><b>Say you would use it.</b> One press, no account.</span>
            <span><b>Ask to be told first.</b> Leave an email and you hear before anyone else.</span>
          </div>
        </div>
      </Band>

      {Array.isArray(ideas) && ideas.map((idea, n) => <Idea key={idea.id} idea={idea} flip={n % 2 === 1} store={store} setStore={setStore} />)}
      {ideas === null && <section className="sh-idea"><div className="sh-wrap sh-quiet"><p>Fetching the ideas.</p></div></section>}
      {ideas === false && <section className="sh-idea"><div className="sh-wrap sh-quiet"><p><b>The ideas could not be loaded just now.</b> Refresh the page to try again.</p></div></section>}
      {Array.isArray(ideas) && ideas.length === 0 && (
        <section className="sh-idea"><div className="sh-wrap sh-quiet">
          <h2>Nothing is up for a vote yet.</h2>
          <p>The first ideas will be here soon. Until then, tell us below what you wish Provant did.</p>
        </div></section>
      )}

      <section className="sh-close">
        <svg className="sh-wmk" aria-hidden="true" viewBox="-2 -742 701 742"><path fill="#102648" d={TICK} /></svg>
        <div className="sh-wrap">
          <h2>Is the thing you need missing?</h2>
          <p>Tell us in a line. It goes straight to the person who decides what gets built.</p>
          {wishState === 'ok' ? (
            <p className="sh-sent" role="status">Sent. Thank you.</p>
          ) : (
            <form className="sh-row" onSubmit={suggest} noValidate>
              <label className="sh-hide" htmlFor="sh-wish">Your suggestion</label>
              <input id="sh-wish" type="text" maxLength={300} placeholder="I wish Provant did..." value={wish} onChange={(e) => { setWish(e.target.value); if (wishState) setWishState(''); }} />
              <input className="sh-hide" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={wishTrap} onChange={(e) => setWishTrap(e.target.value)} />
              <button type="submit" disabled={wishBusy} style={BTN_BRIGHT}>Send it</button>
            </form>
          )}
          {wishState && wishState !== 'ok' && <p className="sh-note" role="alert">{wishState}</p>}
          <p className="sh-fine">Please do not include personal details. We read every suggestion and cannot reply to them.</p>
        </div>
      </section>

      <ProvantFooter />
    </div>
  );
}
