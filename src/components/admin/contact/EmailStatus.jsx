import React from 'react';

// Whether each of an enquiry's two emails was accepted by the email provider, as recorded
// on the enquiry by send-contact-confirmation since 24 Dec 2026 (columns confirmation_email
// and notification_email: 'sent' or 'failed'; email_error holds the provider's reason).
//
// "Accepted" means the provider took the email for sending, not that it reached an inbox.
// A blank on an enquiry from before the columns existed is "Not recorded". A blank on a
// newer enquiry means the email function has not reported: "Pending" for the first few
// minutes, then "No report", which is worth a look because the function may not have run.
const TRACKED_FROM = Date.parse('2026-12-24T11:21:00Z');
const PENDING_FOR_MS = 5 * 60 * 1000;

export function emailState(value, createdAt) {
  if (value === 'sent') return { key: 'accepted', label: 'Accepted', dot: '#16A34A' };
  if (value === 'failed') return { key: 'failed', label: 'Failed', dot: '#DC2626' };
  const at = Date.parse(createdAt);
  if (!(at >= TRACKED_FROM)) return { key: 'untracked', label: 'Not recorded', dot: '#CBD5E1' };
  if (Date.now() - at < PENDING_FOR_MS) return { key: 'pending', label: 'Pending', dot: '#CBD5E1' };
  return { key: 'noreport', label: 'No report', dot: '#D97706' };
}

const Dot = ({ color }) => <span aria-hidden="true" style={{ width: 9, height: 9, borderRadius: '50%', background: color, display: 'inline-block', flex: 'none' }} />;

// compact: the two dots with short names, for a row in the list.
// full: both lines spelled out, with the provider's reason when one failed.
export default function EmailStatus({ submission, compact = false, onDark = false }) {
  const parts = [
    ['Customer confirmation', 'Confirmation', emailState(submission.confirmation_email, submission.created_at)],
    ['Internal notification', 'Notice', emailState(submission.notification_email, submission.created_at)],
  ];
  if (compact) {
    return (
      <div className="flex items-center gap-3 mt-1" style={{ fontSize: 11, color: onDark ? '#DBEAFE' : '#64748B' }}>
        {parts.map(([long, short, s]) => (
          <span key={long} title={`${long}: ${s.label}`} className="inline-flex items-center gap-1">
            <Dot color={s.dot} /><span>{short}</span><span className="sr-only">: {s.label}</span>
          </span>
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-2 text-sm">
      {parts.map(([long, , s]) => (
        <div key={long} className="flex items-center justify-between gap-3">
          <span className="text-gray-600">{long}</span>
          <span className="inline-flex items-center gap-2 font-medium text-slate-800"><Dot color={s.dot} />{s.label}</span>
        </div>
      ))}
      {submission.email_error && <p className="text-xs text-red-700 bg-red-50 border border-red-100 rounded p-2 break-words">{submission.email_error}</p>}
      {parts.some(([, , s]) => s.key === 'noreport') && <p className="text-xs text-amber-800 bg-amber-50 border border-amber-100 rounded p-2">The email function did not report on this enquiry. Check that the notification reached support@provant.co.uk, and reply to the enquirer directly.</p>}
    </div>
  );
}
