import React, { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  LayoutDashboard, Users, Mail, Bug, Lightbulb, Settings2, ShoppingBag,
  ChevronLeft, ChevronRight, ArrowLeft, Activity,
  Clock, CheckCircle2, AlertCircle, Inbox,
  TrendingUp, Shield, Trash2, Tag, Package, Layers, BookOpen,
  MessageSquare, Check, Copy, ExternalLink, RotateCw,
} from 'lucide-react';

// ─── Status helpers ────────────────────────────────────────────────────────────
const LEAD_STAGES      = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost'];
// Stage is stored as 'New' by the sign-up trigger and 'new' elsewhere; compare without regard to case.
const normStage = (s) => (s || 'new').toString().toLowerCase().replace(/ /g, '_');
const CONTACT_STATUSES = ['new', 'in_progress', 'resolved', 'archived'];
const FEEDBACK_STATUSES = ['new', 'reviewing', 'in_progress', 'done', 'wont_fix'];

const stageBadgeVariant = (stage) => ({
  new:         'bg-cyan-50 text-cyan-700 border-cyan-200',
  contacted:   'bg-amber-50 text-amber-700 border-amber-200',
  qualified:   'bg-purple-50 text-purple-700 border-purple-200',
  proposal:    'bg-blue-50 text-blue-700 border-blue-200',
  won:         'bg-green-50 text-green-700 border-green-200',
  lost:        'bg-red-50 text-red-700 border-red-200',
  in_progress: 'bg-amber-50 text-amber-700 border-amber-200',
  resolved:    'bg-green-50 text-green-700 border-green-200',
  archived:    'bg-slate-50 text-slate-500 border-slate-200',
  reviewing:   'bg-purple-50 text-purple-700 border-purple-200',
  done:        'bg-green-50 text-green-700 border-green-200',
  wont_fix:    'bg-red-50 text-red-700 border-red-200',
  completed:   'bg-green-50 text-green-700 border-green-200',
}[stage] || 'bg-slate-50 text-slate-500 border-slate-200');

const StagePill = ({ label }) => (
  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${stageBadgeVariant(label?.toLowerCase().replace(/ /g, '_'))}`}>
    <span className={`w-1.5 h-1.5 rounded-full ${
      stageBadgeVariant(label?.toLowerCase().replace(/ /g, '_')).includes('green') ? 'bg-green-500' :
      stageBadgeVariant(label?.toLowerCase().replace(/ /g, '_')).includes('amber') ? 'bg-amber-500' :
      stageBadgeVariant(label?.toLowerCase().replace(/ /g, '_')).includes('red') ? 'bg-red-500' :
      stageBadgeVariant(label?.toLowerCase().replace(/ /g, '_')).includes('cyan') ? 'bg-cyan-500' :
      stageBadgeVariant(label?.toLowerCase().replace(/ /g, '_')).includes('purple') ? 'bg-purple-500' : 'bg-blue-500'
    }`} />
    {label}
  </span>
);

// ─── Lead ranking helpers ──────────────────────────────────────────────────────
// sale_likelihood is worked out in the database (generated column on public.leads):
// a hand-set override wins, otherwise the stage plus up to ten points from the
// research ratings. It is an estimate for ordering, not a forecast.
const LEAD_SEGMENTS = [
  { value: 'training', label: 'Training' },
  { value: 'consulting-regional', label: 'Consulting, regional' },
  { value: 'consulting-telford', label: 'Consulting, Telford' },
];
const LEAD_ROUTES = [
  { value: 'direct', label: 'Direct' },
  { value: 'partner', label: 'Partner' },
  { value: 'associate', label: 'Associate' },
  { value: 'subcontract', label: 'Subcontract' },
  { value: 'referral', label: 'Referral' },
  { value: 'licence', label: 'Licence' },
];
const routeLabel = (v) => (LEAD_ROUTES.find(r => r.value === v) || {}).label || null;
const segmentLabel = (v) => (LEAD_SEGMENTS.find(s => s.value === v) || {}).label || (v ? v : 'Sign-up or enquiry');
const byLikelihood = (a, b) =>
  ((b.sale_likelihood ?? -1) - (a.sale_likelihood ?? -1)) ||
  ((b.research_score ?? -1) - (a.research_score ?? -1)) ||
  (new Date(b.created_at) - new Date(a.created_at));
const safeUrl = (u) => (typeof u === 'string' && /^https:\/\//i.test(u) ? u : null);
const LikelihoodCell = ({ row }) => {
  const v = row.sale_likelihood;
  if (v == null) return <span className="text-slate-400">—</span>;
  return (
    <div className="min-w-[84px]" title={row.likelihood_override != null ? 'Set by hand' : 'Worked out from stage and research ratings'}>
      <p className="font-bold text-slate-800 tabular-nums">{v}%{row.likelihood_override != null && <span className="ml-1 text-[10px] font-semibold text-slate-400">set</span>}</p>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1"><div className="h-full bg-[#0891B2]" style={{ width: `${Math.max(2, Math.min(100, v))}%` }} /></div>
    </div>
  );
};
const LeadBlock = ({ label, children }) => (
  <div>
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{label}</p>
    <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 leading-relaxed">{children}</div>
  </div>
);

// ─── Detail Drawer ─────────────────────────────────────────────────────────────
const DetailDrawer = ({ item, type, onClose, onUpdate, onDelete }) => {
  const [note, setNote] = useState('');
  const [stage, setStage] = useState(type === 'lead' ? normStage(item?.stage) : (item?.stage || item?.status || 'new'));
  const [nextAction, setNextAction] = useState(item?.next_action || '');
  const [nextActionDate, setNextActionDate] = useState(item?.next_action_date || '');
  const [override, setOverride] = useState(item?.likelihood_override ?? '');
  const [route, setRoute] = useState(item?.route || '');
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  if (!item) return null;

  const stageOptions = type === 'lead' ? LEAD_STAGES
    : type === 'contact' ? CONTACT_STATUSES
    : FEEDBACK_STATUSES;

  const handleSave = async () => {
    setSaving(true);
    const table = type === 'lead' ? 'leads' : type === 'contact' ? 'contact_submissions' : 'fl_feedback';
    const field = type === 'lead' ? 'stage' : 'status';
    const updates = { [field]: stage, updated_at: new Date().toISOString() };
    if (type === 'contact' && note) {
      const existing = Array.isArray(item.admin_notes) ? item.admin_notes : [];
      updates.admin_notes = [...existing, { text: note, ts: new Date().toISOString() }];
    }
    if (type === 'lead') {
      updates.next_action = nextAction.trim() || null;
      updates.next_action_date = nextActionDate || null;
      const o = override === '' ? null : Math.round(Number(override));
      updates.likelihood_override = (o != null && o >= 0 && o <= 100) ? o : null;
      updates.route = route || null;
    }
    if (type === 'lead' && note) {
      updates.notes = (item.notes ? item.notes + '\n' : '') + `[${new Date().toLocaleDateString('en-GB')}] ${note}`;
    }
    if (table === 'fl_feedback') {
      await supabase.rpc('update_feedback_status', { feedback_id: item.id, new_status: stage });
    } else {
      await supabase.from(table).update(updates).eq('id', item.id);
    }
    setSaving(false); setNote(''); onUpdate(item.id, updates);
  };

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(item.id);
    setDeleting(false);
    onClose();
  };

  const fmt = (d) => d ? new Date(d).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '—';

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="flex-1 bg-black/30 backdrop-blur-[2px]" onClick={onClose} />
      <div className="w-[480px] bg-white shadow-2xl flex flex-col overflow-hidden border-l border-gray-200">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-start bg-gradient-to-r from-slate-50 to-blue-50">
          <div>
            <p className="text-lg font-bold text-slate-800">{item.name || item.user_email || 'Unknown'}</p>
            {type === 'lead' && item.company && item.company !== item.name && <p className="text-sm font-semibold text-slate-600 mt-0.5">{item.company}</p>}
            {type === 'lead' && item.contact_role && <p className="text-xs text-slate-500 mt-0.5">{item.contact_role}</p>}
            <p className="text-sm text-slate-500 mt-0.5">{fmt(item.created_at)}</p>
            {type === 'contact' && (
              <div className="mt-2">
                <CountdownBadge createdAt={item.created_at} status={item.status} verbose={true} />
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            {!deleteConfirm ? (
              <button onClick={() => setDeleteConfirm(true)} title="Delete this entry"
                className="text-slate-300 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5">
                <span className="text-xs font-semibold text-red-600">Delete?</span>
                <button onClick={handleDelete} disabled={deleting}
                  className="text-xs font-bold text-white bg-red-500 hover:bg-red-600 px-2 py-0.5 rounded transition-colors disabled:opacity-50">
                  {deleting ? '…' : 'Yes'}
                </button>
                <button onClick={() => setDeleteConfirm(false)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-700 px-1">No</button>
              </div>
            )}
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none p-1 mt-0.5">✕</button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4 bg-slate-50 rounded-xl p-4 border border-slate-100">
            {[
              ['Email', item.email], ['Company', item.company],
              ['Phone', item.phone], ['Source', item.source],
              ['Interest', Array.isArray(item.interest) ? item.interest.join(', ') : item.interest],
              ['Deal Value', item.deal_value ? `£${Number(item.deal_value).toLocaleString()}` : null],
              ['Sale likelihood', type === 'lead' && item.sale_likelihood != null ? `${item.sale_likelihood}%${item.likelihood_override != null ? ' (set by hand)' : ''}` : null],
              ['Research score', type === 'lead' && item.research_score != null ? `${item.research_score} of 100 (need ${item.need_score}, reply ${item.reply_score})` : null],
              ['List', type === 'lead' && item.segment ? segmentLabel(item.segment) : null],
              ['Route', type === 'lead' ? routeLabel(item.route) : null],
              ['Buyer type', item.buyer_type], ['Area', item.location || item.area],
              ['Sector', item.sector], ['Staff', item.staff],
              ['Company number', item.company_number],
              ['Page', item.page_url], ['Browser', item.browser],
            ].filter(([, v]) => v).map(([label, value]) => (
              <div key={label}>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{label}</p>
                <p className="text-sm text-slate-700 break-all">{value}</p>
              </div>
            ))}
          </div>
          {type === 'lead' && safeUrl(item.website) && (
            <a href={safeUrl(item.website)} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#0E7490] underline underline-offset-2 break-all">{item.website.replace(/^https:\/\//i, '')}</a>
          )}
          {type === 'lead' && item.opening_question && <LeadBlock label="First question">{item.opening_question}</LeadBlock>}
          {type === 'lead' && item.offer && <LeadBlock label="What we could deliver">{item.offer}</LeadBlock>}
          {type === 'lead' && item.qualify && <LeadBlock label="Check before proposing">{item.qualify}</LeadBlock>}
          {type === 'lead' && item.evidence && <LeadBlock label="Evidence">{item.evidence}{item.need_text ? ` ${item.need_text}` : ''}</LeadBlock>}
          {type === 'lead' && item.outlook && <LeadBlock label="Why they might reply or decline">{item.outlook}</LeadBlock>}
          {type === 'lead' && Array.isArray(item.sources) && item.sources.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Sources</p>
              <ul className="space-y-1">
                {item.sources.map((src, i) => (
                  <li key={i} className="text-sm">
                    {safeUrl(src.url)
                      ? <a href={safeUrl(src.url)} target="_blank" rel="noopener noreferrer" className="text-[#0E7490] underline underline-offset-2">{src.label}</a>
                      : <span className="text-slate-600">{src.label}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {item.message && (
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Message</p>
              <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-xl px-4 py-3 text-sm text-slate-700 leading-relaxed">{item.message}</div>
            </div>
          )}
          {(item.notes || (Array.isArray(item.admin_notes) && item.admin_notes.length > 0)) && (
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Notes</p>
              <div className="space-y-2">
                {type === 'lead' && item.notes?.split('\n').filter(Boolean).map((n, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600">{n}</div>
                ))}
                {type === 'contact' && (item.admin_notes || []).map((n, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm">
                    <span className="text-slate-400 text-xs mr-2">{new Date(n.ts).toLocaleDateString('en-GB')}</span>
                    <span className="text-slate-600">{n.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Update Status</p>
            <select value={stage} onChange={e => setStage(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              {stageOptions.map(s => (
                <option key={s} value={s}>{s.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
              ))}
            </select>
            {type === 'lead' && (
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Next action</p>
                <input type="text" value={nextAction} onChange={e => setNextAction(e.target.value)}
                  placeholder="e.g. Email James Pickard"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <input type="date" value={nextActionDate} onChange={e => setNextActionDate(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pt-1">Route to a sale</p>
                <select value={route} onChange={e => setRoute(e.target.value)} aria-label="Route to a sale"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Not set</option>
                  {LEAD_ROUTES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                </select>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pt-1">Sale likelihood, per cent</p>
                <input type="number" min="0" max="100" step="1" value={override} onChange={e => setOverride(e.target.value)}
                  placeholder="Leave blank to work it out from the stage"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            )}
            {type !== 'feedback' && (
              <textarea value={note} onChange={e => setNote(e.target.value)}
                placeholder="Add a note…" rows={3}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500" />
            )}
            <Button onClick={handleSave} disabled={saving} size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              {saving ? 'Saving…' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Shared UI ─────────────────────────────────────────────────────────────────
const StatRow = ({ stats }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
    {stats.map(({ label, value, icon: Icon, color, bgColor }) => (
      <Card key={label} className="border border-gray-200 shadow-sm">
        <CardContent className="pt-4 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{label}</p>
              <p className="text-3xl font-extrabold text-slate-800" style={{ letterSpacing: '-0.03em' }}>{value}</p>
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${bgColor}`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
);

const DataTable = ({ columns, rows, onRowClick }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-slate-50 border-b border-gray-200">
          {columns.map(col => (
            <th key={col.key} className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr><td colSpan={columns.length} className="px-4 py-12 text-center text-slate-400">No records found</td></tr>
        ) : rows.map((row, i) => (
          <tr key={row.id || i} onClick={() => onRowClick?.(row)}
            className={`border-b border-gray-100 transition-colors ${onRowClick ? 'cursor-pointer hover:bg-slate-50' : ''}`}>
            {columns.map(col => (
              <td key={col.key} className="px-4 py-3 text-slate-600 align-middle">
                {col.render ? col.render(row[col.key], row) : (row[col.key] || '—')}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const FilterBar = ({ search, onSearch, filters, activeFilter, onFilter, placeholder }) => (
  <div className="px-4 py-3 border-b border-gray-100 bg-slate-50/70 flex flex-wrap gap-3 items-center">
    <div className="relative flex-1 min-w-[180px]">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
      <Input value={search} onChange={e => onSearch(e.target.value)}
        placeholder={placeholder || 'Search…'} className="pl-7 h-8 text-sm bg-white border-slate-200" />
    </div>
    <div className="flex gap-1 flex-wrap">
      {filters.map(f => (
        <button key={f.value} onClick={() => onFilter(f.value)}
          className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
            activeFilter === f.value ? 'bg-blue-600 text-white border-blue-600' : 'text-slate-500 border-transparent hover:border-slate-300 hover:text-slate-700'
          }`}>{f.label}</button>
      ))}
    </div>
  </div>
);

const fmt = (d) => d ? new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

// ─── Business day countdown ────────────────────────────────────────────────────
function calcBusinessDeadline(createdAt) {
  const d = new Date(createdAt);
  d.setDate(d.getDate() + 1);
  if (d.getDay() === 6) d.setDate(d.getDate() + 2); // Sat → Mon
  if (d.getDay() === 0) d.setDate(d.getDate() + 1); // Sun → Mon
  return d;
}

const CountdownBadge = ({ createdAt, status, verbose = false }) => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    if (['resolved', 'archived'].includes(status)) return;
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, [status]);

  if (['resolved', 'archived'].includes(status))
    return <span className="text-xs text-slate-300">—</span>;

  const deadline = calcBusinessDeadline(createdAt);
  const respondBy = deadline.toLocaleString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short',
    hour: '2-digit', minute: '2-digit',
  });
  const diff = deadline - now;

  if (diff <= 0) return (
    <div className="flex flex-col gap-0.5">
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-100 text-red-700 border border-red-200 whitespace-nowrap w-fit">
        <AlertCircle className="w-3 h-3" /> Overdue
      </span>
      <span className="text-[10px] text-slate-400 whitespace-nowrap">Was due {respondBy}</span>
    </div>
  );

  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const colour = h >= 8 ? 'bg-green-50 text-green-700 border-green-200'
               : h >= 2 ? 'bg-amber-50 text-amber-700 border-amber-200'
               :           'bg-red-50 text-red-700 border-red-200';

  if (verbose) return (
    <div className={`rounded-xl border p-3 ${colour}`}>
      <div className="flex items-center gap-1.5 mb-1">
        <Clock className="w-3.5 h-3.5" />
        <span className="text-sm font-bold">{h}h {m}m remaining</span>
      </div>
      <p className="text-[11px] opacity-80">Respond by {respondBy}</p>
    </div>
  );

  return (
    <div className="flex flex-col gap-0.5">
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ${colour} whitespace-nowrap w-fit`}>
        <Clock className="w-3 h-3" />
        {h}h {m}m
      </span>
      <span className="text-[10px] text-slate-400 whitespace-nowrap">by {respondBy}</span>
    </div>
  );
};

// ─── Leads view ────────────────────────────────────────────────────────────────
const LeadsView = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [segment, setSegment] = useState('all');
  const [routeFilter, setRouteFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase.from('leads').select('*').order('created_at', { ascending: false });
    setLeads((data || []).slice().sort(byLikelihood)); setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  const filtered = leads.filter(l =>
    (stageFilter === 'all' || normStage(l.stage) === stageFilter) &&
    (segment === 'all' || (segment === 'none' ? !l.segment : l.segment === segment)) &&
    (routeFilter === 'all' || l.route === routeFilter) &&
    (!search || [l.name, l.email, l.company, l.area, l.sector, l.contact_role].some(v => v?.toLowerCase().includes(search.toLowerCase())))
  );
  const handleUpdate = async (id, updates) => {
    setLeads(p => p.map(l => l.id === id ? { ...l, ...updates } : l));
    setSelected(p => p?.id === id ? { ...p, ...updates } : p);
    // The likelihood is worked out in the database, so read the saved row back.
    const { data } = await supabase.from('leads').select('*').eq('id', id).maybeSingle();
    if (data) {
      setLeads(p => p.map(l => l.id === id ? data : l).sort(byLikelihood));
      setSelected(p => p?.id === id ? data : p);
    }
  };
  const handleDelete = async (id) => {
    await supabase.rpc('admin_delete_lead', { p_id: id });
    setLeads(p => p.filter(l => l.id !== id));
    setSelected(null);
  };

  const stageCounts = LEAD_STAGES.reduce((acc, s) => { acc[s] = leads.filter(l => normStage(l.stage) === s).length; return acc; }, {});
  const stats = [
    { label: 'Total Leads', value: leads.length, icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { label: 'New', value: stageCounts.new || 0, icon: Clock, color: 'text-cyan-600', bgColor: 'bg-cyan-50' },
    { label: 'In Progress', value: (stageCounts.contacted || 0) + (stageCounts.qualified || 0) + (stageCounts.proposal || 0), icon: AlertCircle, color: 'text-amber-600', bgColor: 'bg-amber-50' },
    { label: 'Won', value: stageCounts.won || 0, icon: CheckCircle2, color: 'text-green-600', bgColor: 'bg-green-50' },
  ];
  const cols = [
    { key: 'name', label: 'Name', render: (v, r) => <div><p className="font-semibold text-slate-800">{v}</p><p className="text-xs text-slate-400">{r.email || r.phone || 'No contact route yet'}</p></div> },
    { key: 'company', label: 'Company', render: (v, r) => <div><p className="text-slate-700">{v || '—'}</p>{(r.area || r.sector || r.route) && <p className="text-xs text-slate-400">{[r.area, r.sector, r.route && r.route !== 'direct' ? routeLabel(r.route) : null].filter(Boolean).join(' · ')}</p>}</div> },
    { key: 'sale_likelihood', label: 'Likelihood', render: (_, r) => <LikelihoodCell row={r} /> },
    { key: 'stage', label: 'Stage', render: v => <StagePill label={normStage(v)} /> },
    { key: 'next_action', label: 'Next action', render: (v, r) => v ? <div><p className="text-slate-700">{v}</p>{r.next_action_date && <p className="text-xs text-slate-400">{fmt(r.next_action_date)}</p>}</div> : <span className="text-slate-400">—</span> },
    { key: 'deal_value', label: 'Value', render: v => v ? <span className="font-bold text-slate-700">£{Number(v).toLocaleString()}</span> : '—' },
    { key: 'created_at', label: 'Received', render: fmt },
  ];
  const filterOptions = [
    { value: 'all', label: `All (${leads.length})` },
    ...LEAD_STAGES.map(s => ({ value: s, label: `${s.charAt(0).toUpperCase() + s.slice(1)} (${stageCounts[s] || 0})` })),
  ];

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0891B2]" /></div>;
  return (
    <div>
      <StatRow stats={stats} />
      <Card className="border border-gray-200 shadow-sm overflow-hidden">
        <FilterBar search={search} onSearch={setSearch} filters={filterOptions} activeFilter={stageFilter} onFilter={setStageFilter} placeholder="Search leads…" />
        <div className="flex flex-wrap items-center gap-3 px-4 py-2 border-b border-gray-100 bg-white text-sm">
          <label htmlFor="lead-segment" className="text-xs font-semibold text-slate-500">List</label>
          <select id="lead-segment" value={segment} onChange={e => setSegment(e.target.value)}
            className="border border-slate-200 rounded-lg px-2 py-1 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="all">All lists ({leads.length})</option>
            {LEAD_SEGMENTS.map(s => <option key={s.value} value={s.value}>{s.label} ({leads.filter(l => l.segment === s.value).length})</option>)}
            <option value="none">Sign-ups and enquiries ({leads.filter(l => !l.segment).length})</option>
          </select>
          <label htmlFor="lead-route" className="text-xs font-semibold text-slate-500">Route</label>
          <select id="lead-route" value={routeFilter} onChange={e => setRouteFilter(e.target.value)}
            className="border border-slate-200 rounded-lg px-2 py-1 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="all">All routes</option>
            {LEAD_ROUTES.map(r => <option key={r.value} value={r.value}>{r.label} ({leads.filter(l => l.route === r.value).length})</option>)}
          </select>
          <span className="text-xs text-slate-400">Showing {filtered.length}, most likely first. Likelihood is an estimate from the stage and the research ratings.</span>
        </div>
        <DataTable columns={cols} rows={filtered} onRowClick={setSelected} />
      </Card>
      {selected && <DetailDrawer item={selected} type="lead" onClose={() => setSelected(null)} onUpdate={handleUpdate} onDelete={handleDelete} />}
    </div>
  );
};

// ─── Contacts view ─────────────────────────────────────────────────────────────
const ContactsView = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase.from('contact_submissions').select('*').order('created_at', { ascending: false });
      setItems(data || []); setLoading(false);
    })();
  }, []);

  const filtered = items.filter(l =>
    (statusFilter === 'all' || l.status === statusFilter) &&
    (!search || [l.name, l.email, l.company].some(v => v?.toLowerCase().includes(search.toLowerCase())))
  );
  const handleUpdate = (id, updates) => {
    setItems(p => p.map(l => l.id === id ? { ...l, ...updates } : l));
    setSelected(p => p?.id === id ? { ...p, ...updates } : p);
  };
  const handleDelete = async (id) => {
    await supabase.rpc('admin_delete_contact_submission', { p_id: id });
    setItems(p => p.filter(l => l.id !== id));
    setSelected(null);
  };

  const counts = CONTACT_STATUSES.reduce((acc, s) => { acc[s] = items.filter(l => l.status === s).length; return acc; }, {});
  const stats = [
    { label: 'Total', value: items.length, icon: Mail, color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { label: 'New', value: counts.new || 0, icon: Clock, color: 'text-cyan-600', bgColor: 'bg-cyan-50' },
    { label: 'In Progress', value: counts.in_progress || 0, icon: AlertCircle, color: 'text-amber-600', bgColor: 'bg-amber-50' },
    { label: 'Resolved', value: counts.resolved || 0, icon: CheckCircle2, color: 'text-green-600', bgColor: 'bg-green-50' },
  ];
  const cols = [
    { key: 'name', label: 'Name', render: (v, r) => <div><p className="font-semibold text-slate-800">{v}</p><p className="text-xs text-slate-400">{r.email}</p></div> },
    { key: 'company', label: 'Company', render: v => <span className="text-slate-700">{v || '—'}</span> },
    { key: 'message', label: 'Message', render: v => v ? v.slice(0, 60) + (v.length > 60 ? '…' : '') : '—' },
    { key: 'status', label: 'Status', render: v => <StagePill label={v || 'new'} /> },
    { key: '_due', label: 'Response Due', render: (_, r) => <CountdownBadge createdAt={r.created_at} status={r.status} /> },
    { key: 'created_at', label: 'Received', render: fmt },
  ];
  const filterOptions = [
    { value: 'all', label: 'All' },
    ...CONTACT_STATUSES.map(s => ({ value: s, label: s.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) })),
  ];

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0891B2]" /></div>;
  return (
    <div>
      <StatRow stats={stats} />
      <Card className="border border-gray-200 shadow-sm overflow-hidden">
        <FilterBar search={search} onSearch={setSearch} filters={filterOptions} activeFilter={statusFilter} onFilter={setStatusFilter} placeholder="Search contacts…" />
        <DataTable columns={cols} rows={filtered} onRowClick={setSelected} />
      </Card>
      {selected && <DetailDrawer item={selected} type="contact" onClose={() => setSelected(null)} onUpdate={handleUpdate} onDelete={handleDelete} />}
    </div>
  );
};

// ─── Feedback view ─────────────────────────────────────────────────────────────
const FeedbackView = ({ feedbackType }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase.from('fl_feedback').select('*').eq('type', feedbackType).order('created_at', { ascending: false });
      setItems(data || []); setLoading(false);
    })();
  }, [feedbackType]);

  const filtered = items.filter(l =>
    (statusFilter === 'all' || l.status === statusFilter) &&
    (!search || [l.user_email, l.message, l.page_url].some(v => v?.toLowerCase().includes(search.toLowerCase())))
  );
  const handleUpdate = (id, updates) => {
    setItems(p => p.map(l => l.id === id ? { ...l, ...updates } : l));
    setSelected(p => p?.id === id ? { ...p, ...updates } : p);
  };
  const handleDelete = async (id) => {
    await supabase.rpc('admin_delete_feedback', { p_id: id });
    setItems(p => p.filter(l => l.id !== id));
    setSelected(null);
  };

  const counts = FEEDBACK_STATUSES.reduce((acc, s) => { acc[s] = items.filter(i => i.status === s).length; return acc; }, {});
  const isFault = feedbackType === 'fault';
  const stats = [
    { label: isFault ? 'Total Issues' : 'Total Features', value: items.length, icon: isFault ? Bug : Lightbulb, color: isFault ? 'text-red-600' : 'text-purple-600', bgColor: isFault ? 'bg-red-50' : 'bg-purple-50' },
    { label: 'New', value: counts.new || 0, icon: Clock, color: 'text-cyan-600', bgColor: 'bg-cyan-50' },
    { label: 'In Progress', value: counts.in_progress || 0, icon: AlertCircle, color: 'text-amber-600', bgColor: 'bg-amber-50' },
    { label: 'Done', value: counts.done || 0, icon: CheckCircle2, color: 'text-green-600', bgColor: 'bg-green-50' },
  ];
  const cols = [
    { key: 'user_email', label: 'User', render: v => <span className="font-medium text-slate-800">{v || 'Anonymous'}</span> },
    { key: 'message', label: 'Message', render: v => <span className="text-slate-600">{v ? v.slice(0, 80) + (v.length > 80 ? '…' : '') : '—'}</span> },
    { key: 'page_url', label: 'Page', render: v => v ? <span className="font-mono text-[11px] text-slate-400">{v.replace(/^https?:\/\/[^/]+/, '').slice(0, 40)}</span> : '—' },
    { key: 'status', label: 'Status', render: v => <StagePill label={(v || 'new').replace(/_/g, ' ')} /> },
    { key: 'created_at', label: 'Submitted', render: fmt },
  ];
  const filterOptions = [
    { value: 'all', label: `All (${items.length})` },
    ...FEEDBACK_STATUSES.map(s => ({ value: s, label: `${s.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} (${counts[s] || 0})` })),
  ];

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0891B2]" /></div>;
  return (
    <div>
      <StatRow stats={stats} />
      <Card className="border border-gray-200 shadow-sm overflow-hidden">
        <FilterBar search={search} onSearch={setSearch} filters={filterOptions} activeFilter={statusFilter} onFilter={setStatusFilter} placeholder={`Search ${isFault ? 'issues' : 'features'}…`} />
        <DataTable columns={cols} rows={filtered} onRowClick={setSelected} />
      </Card>
      {selected && <DetailDrawer item={selected} type="feedback" onClose={() => setSelected(null)} onUpdate={handleUpdate} onDelete={handleDelete} />}
    </div>
  );
};

// ─── Dashboard ─────────────────────────────────────────────────────────────────
const DashboardView = ({ setView }) => {
  const [stats, setStats] = useState({ leads: 0, contacts: 0, issues: 0, features: 0, newLeads: 0, openIssues: 0, recentActivity: [] });
  const [loading, setLoading] = useState(true);
  const [drawerItem, setDrawerItem] = useState(null);
  const [drawerType, setDrawerType] = useState(null);
  const [allLeads, setAllLeads] = useState([]);
  const [allContacts, setAllContacts] = useState([]);
  const [allFeedback, setAllFeedback] = useState([]);

  const load = async () => {
    const [leads, contacts, issues, features] = await Promise.all([
      supabase.from('leads').select('*').order('created_at', { ascending: false }),
      supabase.from('contact_submissions').select('*').order('created_at', { ascending: false }),
      supabase.from('fl_feedback').select('*').eq('type', 'fault').order('created_at', { ascending: false }),
      supabase.from('fl_feedback').select('*').eq('type', 'feature').order('created_at', { ascending: false }),
    ]);
    const allFb = [...(issues.data || []), ...(features.data || [])];
    setAllLeads(leads.data || []);
    setAllContacts(contacts.data || []);
    setAllFeedback(allFb);
    const allActivity = [
      ...(leads.data || []).slice(0, 5).map(r => ({ ...r, _type: 'lead' })),
      ...(contacts.data || []).slice(0, 3).map(r => ({ ...r, _type: 'contact' })),
      ...(issues.data || []).slice(0, 3).map(r => ({ ...r, _type: 'issue' })),
      ...(features.data || []).slice(0, 3).map(r => ({ ...r, _type: 'feature' })),
    ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 10);
    setStats({
      leads: leads.data?.length || 0, contacts: contacts.data?.length || 0,
      issues: issues.data?.length || 0, features: features.data?.length || 0,
      newLeads: (leads.data || []).filter(l => normStage(l.stage) === 'new').length,
      openIssues: (issues.data || []).filter(i => ['new', 'in_progress'].includes(i.status)).length,
      recentActivity: allActivity,
    });
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleActivityClick = (item) => {
    let full, type;
    if (item._type === 'lead') { full = allLeads.find(l => l.id === item.id); type = 'lead'; }
    else if (item._type === 'contact') { full = allContacts.find(l => l.id === item.id); type = 'contact'; }
    else { full = allFeedback.find(l => l.id === item.id); type = 'feedback'; }
    if (full) { setDrawerItem(full); setDrawerType(type); }
  };

  const handleDrawerUpdate = (id, updates) => {
    setDrawerItem(p => p?.id === id ? { ...p, ...updates } : p);
  };

  const handleDrawerDelete = async (id) => {
    if (drawerType === 'lead') await supabase.rpc('admin_delete_lead', { p_id: id });
    else if (drawerType === 'contact') await supabase.rpc('admin_delete_contact_submission', { p_id: id });
    else await supabase.rpc('admin_delete_feedback', { p_id: id });
    setDrawerItem(null);
    setDrawerType(null);
    await load();
  };

  const fmtAgo = (d) => {
    const diff = Date.now() - new Date(d).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0891B2]" /></div>;

  const topStats = [
    { label: 'Total Leads', value: stats.leads, icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { label: 'Contact Forms', value: stats.contacts, icon: Mail, color: 'text-cyan-600', bgColor: 'bg-cyan-50' },
    { label: 'Open Issues', value: stats.openIssues, icon: Bug, color: 'text-red-600', bgColor: 'bg-red-50' },
    { label: 'Feature Requests', value: stats.features, icon: Lightbulb, color: 'text-purple-600', bgColor: 'bg-purple-50' },
  ];
  const quickLinks = [
    { label: 'CRM Leads', sub: `${stats.newLeads} new`, view: 'leads', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
    { label: 'Contact Forms', sub: `${stats.contacts} total`, view: 'contacts', icon: Mail, color: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-100' },
    { label: 'Bug Reports', sub: `${stats.openIssues} open`, view: 'issues', icon: Bug, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
    { label: 'Feature Requests', sub: `${stats.features} total`, view: 'features', icon: Lightbulb, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
  ];
  const typeConfig = {
    lead: { label: 'CRM Lead', color: 'text-blue-600', bg: 'bg-blue-50', icon: '👤' },
    contact: { label: 'Contact Form', color: 'text-cyan-600', bg: 'bg-cyan-50', icon: '✉️' },
    issue: { label: 'Issue', color: 'text-red-600', bg: 'bg-red-50', icon: '🐛' },
    feature: { label: 'Feature Request', color: 'text-purple-600', bg: 'bg-purple-50', icon: '💡' },
  };

  return (
    <div className="space-y-6">
      <StatRow stats={topStats} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickLinks.map(lnk => (
          <button key={lnk.view} onClick={() => setView(lnk.view)}
            className={`${lnk.bg} border ${lnk.border} rounded-xl p-4 text-left hover:-translate-y-0.5 hover:shadow-md transition-all`}>
            <lnk.icon className={`w-6 h-6 ${lnk.color} mb-2`} />
            <p className="font-bold text-slate-800 text-sm">{lnk.label}</p>
            <p className={`text-xs font-semibold mt-0.5 ${lnk.color}`}>{lnk.sub}</p>
          </button>
        ))}
      </div>
      <Card className="border border-gray-200 shadow-sm overflow-hidden">
        <CardHeader className="bg-slate-50 border-b border-gray-100 py-3 px-5">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-bold text-slate-700">Recent Activity</CardTitle>
            <span className="text-xs text-slate-400">Click any row to open · Last 10 entries</span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {stats.recentActivity.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
              <Inbox className="w-12 h-12 mb-3 opacity-30" /><p>No recent activity</p>
            </div>
          ) : stats.recentActivity.map((item, i) => {
            const tc = typeConfig[item._type];
            return (
              <div key={i} onClick={() => handleActivityClick(item)}
                className="flex items-center gap-3 px-5 py-3 border-b border-gray-50 last:border-0 hover:bg-slate-50/60 cursor-pointer transition-colors group">
                <div className={`w-9 h-9 rounded-lg ${tc.bg} flex items-center justify-center text-base flex-shrink-0`}>{tc.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-slate-800">{item.name || item.user_email || 'Anonymous'}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tc.bg} ${tc.color} uppercase tracking-wider`}>{tc.label}</span>
                  </div>
                  <p className="text-xs text-slate-400 truncate mt-0.5">{item.email || item.message?.slice(0, 80)}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-slate-400">{fmtAgo(item.created_at)}</span>
                  <span className="text-slate-300 group-hover:text-blue-400 transition-colors text-sm">→</span>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
      {drawerItem && (
        <DetailDrawer
          item={drawerItem}
          type={drawerType}
          onClose={() => { setDrawerItem(null); setDrawerType(null); }}
          onUpdate={handleDrawerUpdate}
          onDelete={handleDrawerDelete}
        />
      )}
    </div>
  );
};

// ─── Pricing / Pack Inspector view ────────────────────────────────────────────

const PricingView = () => {
  const [packs, setPacks]         = useState([]);
  const [banks, setBanks]         = useState([]);
  const [attempts, setAttempts]   = useState([]);
  const [mcqBanks, setMcqBanks]   = useState([]);
  const [mcqSessions, setMcqSessions] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [showUnassigned, setShowUnassigned] = useState(false);

  useEffect(() => {
    (async () => {
      const [pr, br, ar, mr, ms] = await Promise.all([
        supabase.from('pbq_packs').select('*').order('certification, title'),
        supabase.from('pbq_banks').select('*').order('certification, difficulty, title'),
        supabase.from('pbq_attempts').select('bank_id, score_percentage, completed_at'),
        supabase.from('mcq_banks').select('*').order('sort_order'),
        supabase.from('mcq_sessions').select('bank_id, score, total_questions, mode'),
      ]);
      setPacks(pr.data || []);
      setBanks(br.data || []);
      setAttempts(ar.data || []);
      setMcqBanks(mr.data || []);
      setMcqSessions(ms.data || []);
      setLoading(false);
    })();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-10 w-10 border-b-2" style={{borderColor:'#0891B2'}} /></div>;

  // Group packs by certification (exclude bundle)
  const bundle = packs.find(p => p.certification === 'CompTIA');
  const certPacks = packs.filter(p => p.certification !== 'CompTIA');
  const allPackBankIds = new Set(packs.flatMap(p => p.bank_ids || []));
  const unassigned = banks.filter(b => !allPackBankIds.has(b.id) && b.certification !== 'Platform Tutorial');

  // Per-bank attempt stats
  const attemptsByBank = {};
  for (const a of attempts) {
    if (!attemptsByBank[a.bank_id]) attemptsByBank[a.bank_id] = { count: 0, scores: [] };
    attemptsByBank[a.bank_id].count++;
    if (a.score_percentage != null) attemptsByBank[a.bank_id].scores.push(Number(a.score_percentage));
  }

  // MCQ session stats
  const mcqStatsByBank = {};
  for (const s of mcqSessions) {
    if (!mcqStatsByBank[s.bank_id]) mcqStatsByBank[s.bank_id] = { total: 0, study: 0, exam: 0 };
    mcqStatsByBank[s.bank_id].total++;
    if (s.mode === 'study') mcqStatsByBank[s.bank_id].study++;
    else mcqStatsByBank[s.bank_id].exam++;
  }

  // Group packs by cert name
  const CERT_ORDER = ['CompTIA Network+', 'CompTIA Security+', 'CompTIA CySA+'];
  const CERT_THEME = {
    'CompTIA Network+':  { accent: '#10b981', bg: 'bg-emerald-50',  badge: 'bg-emerald-100 text-emerald-700', border: 'border-emerald-200', code: 'N10-009' },
    'CompTIA Security+': { accent: '#0891B2', bg: 'bg-[#e0f2f9]',   badge: 'bg-[#b3e0f0] text-[#0E5F8A]',   border: 'border-[#b3e0f0]',  code: 'SY0-701' },
    'CompTIA CySA+':     { accent: '#0B1D3A', bg: 'bg-[#e8f4fb]',   badge: 'bg-[#b3cfe0] text-[#0B1D3A]',   border: 'border-[#b3cfe0]',  code: 'CS0-004' },
  };
  const DIFF_LABEL  = { taster:'Taster', beginner:'Easy', intermediate:'Inter.', advanced:'Hard', expert:'Expert' };
  const DIFF_COLOUR = {
    taster:       'bg-slate-100 text-slate-500',
    beginner:     'bg-green-100 text-green-700',
    intermediate: 'bg-blue-100 text-blue-700',
    advanced:     'bg-amber-100 text-amber-700',
    expert:       'bg-[#0B1D3A]/10 text-[#0B1D3A]',
  };

  const packsByCert = {};
  for (const p of certPacks) {
    if (!packsByCert[p.certification]) packsByCert[p.certification] = [];
    packsByCert[p.certification].push(p);
  }

  // Classify packs: Pack 1, Pack 2, Complete
  const classifyPack = (title) => {
    if (title.includes('Complete')) return { order: 3, label: 'Complete', type: 'complete' };
    if (title.includes('Pack 2')) return { order: 2, label: 'Pack 2', type: 'pack' };
    return { order: 1, label: 'Pack 1', type: 'pack' };
  };

  const activePacks = certPacks.filter(p => p.is_active);
  const totalPBQRevenue = activePacks.reduce((s, p) => s + (Number(p.price_gbp) || 0), 0);
  const totalMCQRevenue = mcqBanks.reduce((s, b) => s + (Number(b.price_gbp) || 0), 0);

  return (
    <div className="space-y-6">

      {/* ── Summary strip ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'PBQ Packs', value: activePacks.length, sub: `£${totalPBQRevenue.toFixed(0)} total value`, icon: Package, color: 'text-[#0891B2]', bg: 'bg-[#e0f2f9]' },
          { label: 'MCQ Banks', value: mcqBanks.length, sub: `£${totalMCQRevenue.toFixed(0)} total value`, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'PBQ Labs', value: banks.filter(b => b.certification !== 'Platform Tutorial').length, sub: `${attempts.length} attempts`, icon: Layers, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'MCQ Questions', value: mcqBanks.reduce((s, b) => s + (b.question_count || 0), 0), sub: `${mcqSessions.length} sessions`, icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map(({ label, value, sub, icon: Icon, color, bg }) => (
          <Card key={label} className="border border-gray-200 shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
                  <p className="text-2xl font-extrabold text-slate-800" style={{ letterSpacing: '-0.03em' }}>{value}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{sub}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${bg}`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ── PBQ Packs header ── */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#e0f2f9] border border-[#b3e0f0] rounded-lg">
          <Package className="w-3.5 h-3.5" style={{color:'#0891B2'}} />
          <span className="text-xs font-bold uppercase tracking-wider" style={{color:'#0891B2'}}>PBQ Packs</span>
        </div>
        <div className="flex-1 h-px bg-slate-100" />
      </div>

      {/* ── Per-certification PBQ sections ── */}
      {CERT_ORDER.map(certName => {
        const theme = CERT_THEME[certName];
        const certPackList = (packsByCert[certName] || [])
          .map(p => ({ ...p, ...classifyPack(p.title) }))
          .sort((a, b) => a.order - b.order);

        if (!certPackList.length) return null;
        return (
          <div key={certName}>
            <div className="flex items-center gap-3 mb-3">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${theme.badge}`}>{theme.code}</span>
              <p className="text-sm font-bold text-slate-700">{certName}</p>
              <div className="flex-1 h-px bg-slate-100" />
            </div>

            <div className="grid gap-4" style={{gridTemplateColumns: `repeat(${certPackList.length}, 1fr)`}}>
              {certPackList.map(pack => {
                const packBanks = (pack.bank_ids || []).map(id => banks.find(b => b.id === id)).filter(Boolean)
                  .sort((a, b) => ['taster','beginner','intermediate','advanced','expert'].indexOf(a.difficulty) - ['taster','beginner','intermediate','advanced','expert'].indexOf(b.difficulty));

                return (
                  <div key={pack.id}
                    className={`rounded-xl border-2 overflow-hidden shadow-sm ${theme.border}`}
                    style={{ borderLeftColor: theme.accent, borderLeftWidth: 4 }}>
                    {/* Pack header */}
                    <div className={`px-4 py-3 ${theme.bg}`}>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${theme.badge}`}>{pack.label}</span>
                            {!pack.is_active && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-100 text-red-600">Inactive</span>}
                            {pack.type === 'complete' && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">COMPLETE</span>}
                          </div>
                          <p className="font-bold text-slate-800 text-sm mt-1 leading-tight">{pack.title}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-xl font-extrabold text-slate-800" style={{letterSpacing:'-0.03em'}}>&pound;{pack.price_gbp}</p>
                          <p className="text-[10px] text-slate-500">{packBanks.length} labs</p>
                        </div>
                      </div>
                    </div>

                    {/* Lab rows */}
                    <div className="divide-y divide-slate-50">
                      {packBanks.map(bank => {
                        const stats = attemptsByBank[bank.id];
                        const avgScore = stats?.scores.length
                          ? Math.round(stats.scores.reduce((a,b) => a+b, 0) / stats.scores.length)
                          : null;
                        return (
                          <div key={bank.id} className="flex items-center gap-2 px-3 py-2 hover:bg-slate-50 transition-colors">
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 ${DIFF_COLOUR[bank.difficulty] || 'bg-slate-100 text-slate-500'}`}>
                              {DIFF_LABEL[bank.difficulty] || bank.difficulty}
                            </span>
                            <p className="text-xs text-slate-700 truncate flex-1">{bank.title}</p>
                            {stats ? (
                              <div className="flex items-center gap-1.5 flex-shrink-0">
                                <span className="text-[9px] text-slate-400">{stats.count}x</span>
                                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${avgScore >= 70 ? 'bg-green-100 text-green-700' : avgScore >= 50 ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>
                                  {avgScore}%
                                </span>
                              </div>
                            ) : (
                              <span className="text-[9px] text-slate-300 flex-shrink-0">{bank.time_limit_minutes}m</span>
                            )}
                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${bank.is_published ? 'bg-green-400' : 'bg-slate-300'}`} />
                          </div>
                        );
                      })}
                    </div>

                    {/* Footer — Stripe ID */}
                    <div className="px-3 py-2 bg-slate-50 border-t border-slate-100">
                      <p className="text-[9px] text-slate-400 font-mono truncate">{pack.stripe_price_id || 'no stripe id'}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* ── Bundle + Unassigned ── */}
      <div className="grid grid-cols-2 gap-4">
        {bundle && (
          <div className={`rounded-xl border px-4 py-3 flex items-center gap-4 ${bundle.is_active ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-slate-50 opacity-60'}`}>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${bundle.is_active ? 'bg-amber-200 text-amber-800' : 'bg-slate-200 text-slate-500'}`}>BUNDLE</span>
                {!bundle.is_active && <span className="text-[10px] font-bold text-red-500">ARCHIVED</span>}
                <p className="text-sm font-bold text-slate-800 truncate">{bundle.title}</p>
              </div>
              <p className="text-[10px] text-slate-500 mt-0.5 font-mono">{bundle.stripe_price_id}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xl font-extrabold text-slate-800" style={{letterSpacing:'-0.03em'}}>&pound;{bundle.price_gbp}</p>
              <p className="text-[10px] text-slate-500">{(bundle.bank_ids||[]).length} labs</p>
            </div>
          </div>
        )}
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <button onClick={() => setShowUnassigned(p => !p)}
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${unassigned.length > 0 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                {unassigned.length} unassigned
              </span>
              <p className="text-sm font-semibold text-slate-700">Unassigned banks</p>
            </div>
            <span className="text-slate-400 text-xs">{showUnassigned ? '\u25b2' : '\u25bc'}</span>
          </button>
          {showUnassigned && unassigned.length > 0 && (
            <div className="border-t border-slate-100 divide-y divide-slate-50 max-h-40 overflow-y-auto">
              {unassigned.map(bank => (
                <div key={bank.id} className="flex items-center gap-2 px-4 py-2">
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 ${DIFF_COLOUR[bank.difficulty] || 'bg-slate-100 text-slate-500'}`}>
                    {DIFF_LABEL[bank.difficulty] || bank.difficulty}
                  </span>
                  <p className="text-xs text-slate-600 truncate flex-1">{bank.title}</p>
                  <span className="text-[10px] text-slate-400 flex-shrink-0">{bank.certification?.replace('CompTIA ', '')}</span>
                </div>
              ))}
            </div>
          )}
          {showUnassigned && unassigned.length === 0 && (
            <div className="px-4 py-3 border-t border-slate-100 text-xs text-green-600 font-semibold">All banks assigned \u2713</div>
          )}
        </div>
      </div>

      {/* ── MCQ Question Banks header ── */}
      <div className="flex items-center gap-3 pt-2">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-lg">
          <BookOpen className="w-3.5 h-3.5 text-blue-600" />
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">MCQ Question Banks</span>
        </div>
        <div className="flex-1 h-px bg-slate-100" />
      </div>

      {/* ── MCQ Bank cards ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {mcqBanks.map(bank => {
          const pct = bank.target_count > 0 ? Math.round((bank.question_count / bank.target_count) * 100) : 0;
          const stats = mcqStatsByBank[bank.id];
          const certShort = bank.certification?.replace('CompTIA ', '') || bank.certification;
          const theme = CERT_THEME[`CompTIA ${bank.certification}`] || CERT_THEME['CompTIA Security+'];
          return (
            <Card key={bank.id} className="border border-gray-200 shadow-sm overflow-hidden">
              <div className={`px-4 py-3 ${theme.bg}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${theme.badge}`}>{bank.exam_code}</span>
                      {bank.is_published && <span className="w-1.5 h-1.5 rounded-full bg-green-400" />}
                      {!bank.is_published && <span className="text-[9px] text-slate-400">Draft</span>}
                      {bank.is_for_sale && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-green-100 text-green-700">On Sale</span>}
                    </div>
                    <p className="font-bold text-slate-800 text-sm leading-tight">{certShort}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xl font-extrabold text-slate-800" style={{letterSpacing:'-0.03em'}}>&pound;{bank.price_gbp}</p>
                  </div>
                </div>
              </div>
              <CardContent className="pt-3 pb-4 space-y-3">
                {/* Question progress */}
                <div>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="font-bold text-slate-500 uppercase tracking-wider">Questions</span>
                    <span className="font-bold text-slate-700">{bank.question_count} / {bank.target_count}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all"
                      style={{ width: `${Math.min(pct, 100)}%`, background: pct >= 80 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#cbd5e1' }} />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">{pct}% complete</p>
                </div>

                {/* Exam config */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-slate-50 rounded-lg px-2 py-1.5">
                    <p className="text-sm font-extrabold text-slate-800">{bank.exam_time_minutes}m</p>
                    <p className="text-[9px] text-slate-400">Time</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg px-2 py-1.5">
                    <p className="text-sm font-extrabold text-slate-800">{bank.exam_question_count}Q</p>
                    <p className="text-[9px] text-slate-400">Per Exam</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg px-2 py-1.5">
                    <p className="text-sm font-extrabold text-slate-800">{bank.exam_pass_threshold}</p>
                    <p className="text-[9px] text-slate-400">Pass</p>
                  </div>
                </div>

                {/* Sessions */}
                {stats ? (
                  <div className="flex items-center gap-3 text-[10px]">
                    <span className="text-slate-400">{stats.total} sessions</span>
                    <span className="text-blue-500">{stats.study} study</span>
                    <span className="text-purple-500">{stats.exam} exam</span>
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-300">No sessions yet</p>
                )}

                {/* Stripe ID */}
                <p className="text-[9px] text-slate-400 font-mono truncate">{bank.stripe_price_id || 'no stripe id'}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 text-[10px] text-slate-400 flex-wrap">
        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-400" />Published</span>
        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-slate-300" />Draft</span>
        {['Easy','Inter.','Hard','Expert'].map((d,i) => (
          <span key={d} className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${['bg-green-100 text-green-700','bg-blue-100 text-blue-700','bg-amber-100 text-amber-700','bg-[#0B1D3A]/10 text-[#0B1D3A]'][i]}`}>{d}</span>
        ))}
        <span className="ml-auto">xN = attempt count \u00b7 % = avg score</span>
      </div>

      {/* ── FortifyOne section ── */}
      <div className="flex items-center gap-3 pt-2">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[#e8f4fb] border border-[#b0d8ef] rounded-lg">
          <Shield className="w-3.5 h-3.5" style={{color:'#0E5F8A'}} />
          <span className="text-xs font-bold uppercase tracking-wider" style={{color:'#0E5F8A'}}>FortifyOne \u2014 Subscriptions</span>
        </div>
        <div className="flex-1 h-px bg-slate-100" />
      </div>
      <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-8 text-center">
        <Shield className="w-8 h-8 text-slate-300 mx-auto mb-3" />
        <p className="text-sm font-semibold text-slate-400 mb-1">No FortifyOne products configured yet</p>
        <p className="text-xs text-slate-400">FortifyOne subscription tiers will appear here once added to the platform.</p>
      </div>

    </div>
  );
};


// ─── Lab Analytics view ────────────────────────────────────────────────────────
const LabAnalyticsView = () => {
  const [stats, setStats]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [{ data: attempts }, { data: banks }] = await Promise.all([
        supabase.from('pbq_attempts').select('bank_id, score_percentage, time_taken_seconds, completed_at, user_id'),
        supabase.from('pbq_banks').select('id, title, certification, difficulty, time_limit_minutes'),
      ]);
      const bankMap = Object.fromEntries((banks || []).map(b => [b.id, b]));
      const byBank = {};
      for (const a of (attempts || [])) {
        if (!byBank[a.bank_id]) byBank[a.bank_id] = { attempts: 0, users: new Set(), scores: [], times: [] };
        byBank[a.bank_id].attempts++;
        byBank[a.bank_id].users.add(a.user_id);
        if (a.score_percentage != null) byBank[a.bank_id].scores.push(Number(a.score_percentage));
        if (a.time_taken_seconds != null) byBank[a.bank_id].times.push(a.time_taken_seconds);
      }
      const rows = Object.entries(byBank).map(([bankId, d]) => {
        const bank = bankMap[bankId] || {};
        const avg = d.scores.length ? Math.round(d.scores.reduce((a,b)=>a+b,0)/d.scores.length) : null;
        const passes = d.scores.filter(s => s >= 70).length;
        const avgTime = d.times.length ? Math.round(d.times.reduce((a,b)=>a+b,0)/d.times.length / 60) : null;
        return { bankId, title: bank.title, cert: bank.certification, difficulty: bank.difficulty, attempts: d.attempts, users: d.users.size, avg, passes, passRate: d.scores.length ? Math.round(passes/d.scores.length*100) : null, avgTime };
      }).sort((a,b) => b.attempts - a.attempts);
      setStats(rows);
      setLoading(false);
    })();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{borderColor:'#0891B2'}} /></div>;

  const totalAttempts = stats.reduce((s,r) => s+r.attempts, 0);
  const overallAvg = stats.flatMap(r => r.avg != null ? [r.avg] : []);
  const overallAvgScore = overallAvg.length ? Math.round(overallAvg.reduce((a,b)=>a+b,0)/overallAvg.length) : null;

  const DIFF_COLOUR = { taster:'bg-slate-100 text-slate-500', beginner:'bg-green-100 text-green-700', intermediate:'bg-blue-100 text-blue-700', advanced:'bg-amber-100 text-amber-700', expert:'bg-[#0B1D3A]/10 text-[#0B1D3A]' };
  const DIFF_LABEL  = { taster:'Taster', beginner:'Easy', intermediate:'Inter.', advanced:'Hard', expert:'Expert' };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total attempts', value: totalAttempts, icon: TrendingUp, color: 'text-[#0891B2]', bg: 'bg-[#e0f2f9]' },
          { label: 'Avg score', value: overallAvgScore != null ? `${overallAvgScore}%` : '—', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Labs attempted', value: stats.length, icon: Layers, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label} className="border border-gray-200 shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{label}</p>
                  <p className="text-3xl font-extrabold text-slate-800" style={{letterSpacing:'-0.03em'}}>{value}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${bg}`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Per-lab table */}
      <Card className="border border-gray-200 shadow-sm overflow-hidden">
        <CardHeader className="bg-slate-50 border-b border-gray-100 py-3 px-5">
          <CardTitle className="text-sm font-bold text-slate-700">Per-lab performance</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Lab','Cert','Difficulty','Attempts','Avg score','Pass rate','Avg time'].map(h => (
                  <th key={h} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-4 py-3 text-left whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stats.map((row, i) => (
                <tr key={row.bankId} className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors">
                  <td className="px-4 py-2.5">
                    <p className="font-medium text-slate-800 text-xs leading-snug max-w-[240px] truncate">{row.title || row.bankId}</p>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-[10px] text-slate-500 whitespace-nowrap">{row.cert?.replace('CompTIA ', '') || '—'}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${DIFF_COLOUR[row.difficulty] || 'bg-slate-100 text-slate-500'}`}>
                      {DIFF_LABEL[row.difficulty] || row.difficulty || '—'}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-sm font-bold text-slate-700">{row.attempts}</span>
                    {row.users > 1 && <span className="text-[10px] text-slate-400 ml-1">({row.users} users)</span>}
                  </td>
                  <td className="px-4 py-2.5">
                    {row.avg != null ? (
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden flex-shrink-0">
                          <div className="h-full rounded-full" style={{width:`${row.avg}%`, background: row.avg >= 70 ? '#10b981' : row.avg >= 50 ? '#f59e0b' : '#cbd5e1'}} />
                        </div>
                        <span className={`text-xs font-bold ${row.avg >= 70 ? 'text-green-600' : row.avg >= 50 ? 'text-amber-600' : 'text-slate-500'}`}>{row.avg}%</span>
                      </div>
                    ) : <span className="text-slate-300">—</span>}
                  </td>
                  <td className="px-4 py-2.5">
                    {row.passRate != null ? (
                      <span className={`text-xs font-bold ${row.passRate >= 70 ? 'text-green-600' : row.passRate >= 30 ? 'text-amber-600' : 'text-slate-400'}`}>
                        {row.passRate}%
                      </span>
                    ) : <span className="text-slate-300">—</span>}
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-xs text-slate-500">{row.avgTime != null ? `${row.avgTime}m` : '—'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
      <p className="text-[10px] text-slate-400">Pass threshold: 70%. Avg time calculated from attempts where time was recorded.</p>
    </div>
  );
};

// ─── Config view ───────────────────────────────────────────────────────────────
const ConfigView = () => {
  const sections = [
    {
      title: 'Platform & Hosting', icon: Shield, color: 'text-cyan-600', bg: 'bg-cyan-50',
      items: [
        { label: 'Cy-Sec Site', value: 'cy-sec.co.uk \u2192 Vercel (auto-deploy from GitHub main branch on push)' },
        { label: 'Cy-Sec Repo', value: 'github.com/GazCocklin/cy-sec-website \u2014 React + Vite + Tailwind + shadcn/ui' },
        { label: 'FortifyLearn', value: 'fortifylearn.co.uk \u2192 Vercel \u2014 React 18 SPA, Vite build from source' },
        { label: 'FL Repo', value: 'github.com/GazCocklin/fortify-learn (main + staging branches)' },
        { label: 'FortifyOne', value: 'fortifyone.co.uk \u2192 Hostinger' },
        { label: 'Supabase', value: 'kmnbtnfgeadvvkwsdyml.supabase.co \u2014 shared across Cy-Sec + FortifyLearn (single auth)' },
        { label: 'Admin Login', value: 'cy-sec.co.uk/admin/login \u2014 allowed: gazc@cy-sec.co.uk, aimeec@cy-sec.co.uk' },
        { label: 'Store URL', value: 'cy-sec.co.uk/store \u2014 PBQ packs + MCQ banks purchased here (Apple compliance)' },
      ],
    },
    {
      title: 'Edge Functions', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50',
      items: [
        { label: 'send-welcome-email', value: 'v9 \u2014 new user signup, auto-detects entitlements, PBQ/MCQ/Both template variants' },
        { label: 'send-fl-feedback-email', value: 'Feedback FAB \u2192 emails admin (info@cy-sec.co.uk) + student confirmation' },
        { label: 'send-contact-confirmation', value: 'Contact form confirmation email' },
        { label: 'create-checkout-session', value: 'Stripe checkout for pack/MCQ purchases \u2014 requires user JWT' },
        { label: 'stripe-webhook', value: 'Handles completed/refunded/expired Stripe sessions \u2192 fl_entitlements' },
        { label: 'admin-stats', value: 'Per-user completions, avg scores, review signal \u2014 powers FL Learners view' },
        { label: 'red-team-agent', value: 'PBQ quality audit via Groq \u2014 pg_net trigger on pbq_questions insert' },
        { label: 'mcq-red-team-agent', value: 'MCQ quality audit via Groq \u2014 pg_net trigger on mcq_questions insert' },
      ],
    },
    {
      title: 'Supabase \u2014 Key Patterns', icon: Settings2, color: 'text-blue-600', bg: 'bg-blue-50',
      items: [
        { label: 'fl_feedback UPDATE', value: 'Must use RPC: supabase.rpc("update_feedback_status", { feedback_id, new_status }). Direct .update() silently fails due to RLS.' },
        { label: 'fl_feedback trigger', value: 'on_fl_feedback_insert fires send-fl-feedback-email edge function via pg_net.' },
        { label: 'Entitlements', value: 'fl_entitlements stores product_key per user. PBQ: netplus_pack, secplus_pack, etc. MCQ: mcq_netplus, mcq_secplus, mcq_cysa. Bundle: "bundle" key.' },
        { label: 'Checkout flow', value: 'create-checkout-session edge function. Cancel: cy-sec.co.uk/store \u00b7 Success: fortifylearn.co.uk/?payment=success' },
        { label: 'Dark mode', value: 'isDark from useAuth(). T = isDark ? DARK : LIGHT from theme.js. Card wrappers MUST be inside component (module-level = white-screen crash).' },
      ],
    },
    {
      title: 'Exam Engine Content State', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50',
      items: [
        { label: 'Network+', value: 'netplus_exam \u2014 800/1,000 study + 0/1,000 exam MCQs + 50/50 PBQs authored. Stripe \u00a324.99 (price_1TPg3lPp3j8eGdItU9xzSbv9).' },
        { label: 'Security+', value: 'secplus_exam \u2014 100/1,000 study + 0/1,000 exam MCQs + 0/50 PBQs. Coming-soon flag on store. Stripe \u00a324.99 (price_1TPg3wPp3j8eGdItQWHGJEoq).' },
        { label: 'CySA+', value: 'cysa_exam \u2014 0/1,000 study + 0/1,000 exam MCQs + 0/50 PBQs. Coming-soon flag on store. Stripe \u00a324.99 (price_1TPg46Pp3j8eGdItEgYjGLQu).' },
        { label: 'Pool structure', value: '2,000 MCQs total per cert: 1,000 study (with reasoning panels for Study Mode) + 1,000 exam (clean MCQs for Exam Mode). Authoring tracked separately so progress is honest about each pool.' },
        { label: 'MCQ banks (legacy)', value: 'mcq_netplus / mcq_secplus / mcq_cysa retired as standalone SKUs 25-Apr-2026. is_for_sale=false. MCQ pool serves Exam Engine Study Mode + Exam Mode internally.' },
        { label: 'Prep Bundle', value: '\u00a339.99 per cert (3 items: Foundation Labs + Advanced Labs + Exam Engine). Saves \u00a324.98 vs \u00a364.97 \u00e0 la carte. New Stripe prices live.' },
      ],
    },
    {
      title: 'Outstanding Items', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50',
      items: [
        { label: 'Privacy Policy', value: 'Company number and registered address filled. ICO registration number pending \u2014 update once registered.' },
        { label: 'MCQ Screenshots', value: 'Welcome email MCQ screenshots need swapping in send-welcome-email edge function.' },
        { label: 'MCQ Unlock Btns', value: 'Exam Engine MCQ Unlock buttons \u2014 paywall vs coming-soon decision pending.' },
        { label: 'GitHub Pro', value: 'Upgrade pending for branch protection (merge blocking on main).' },
      ],
    },
    {
      title: 'Content & Brand Rules', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50',
      items: [
        { label: 'Wordmark', value: "Always 'Cy-Sec' \u2014 never CY-SEC or cy-sec" },
        { label: 'Tone', value: "Direct, practitioner-led. No jargon for jargon's sake." },
        { label: 'CompTIA', value: 'Always "Authorised" (UK spelling). Cy-Sec is a CompTIA Authorised Partner.' },
        { label: 'eSentire', value: 'Managed security partner \u2014 not a Cy-Sec product. Do not present as owned.' },
        { label: 'Store rules', value: 'Always show 12-month access. Never mention iOS or Apple on store page.' },
        { label: 'Cy-Sec colours', value: '#1A56DB (primary blue) \u00b7 #0A1E3F (navy)' },
        { label: 'FL colours', value: '#0891B2 (teal accent) \u00b7 #0B1D3A (dark bg) \u00b7 #F1F5F9 (surface)' },
        { label: 'Cy-Sec fonts', value: 'Bricolage Grotesque (headings) \u00b7 system-ui (body)' },
        { label: 'FL fonts', value: 'system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif' },
        { label: 'CompTIA logos', value: '/public/logos/comptia-network-plus.svg \u00b7 comptia-security-plus.svg \u00b7 comptia-cysa-plus.svg' },
      ],
    },
    {
      title: 'Business & Owner', icon: Users, color: 'text-slate-600', bg: 'bg-slate-100',
      items: [
        { label: 'Company', value: 'Cy-Sec Awareness and Consultancy Ltd' },
        { label: 'Owner', value: 'Gary Cocklin (Gaz) \u2014 Senior Executive Security Consultant & vCISO' },
        { label: 'Certifications', value: 'CISSP-ISSAP \u00b7 CISM \u00b7 CRISC \u00b7 CGEIT \u00b7 CCSP \u00b7 AAISM \u00b7 CITP MBCS' },
      ],
    },
  ];

  return (
    <div className="space-y-4">
      {sections.map(section => (
        <Card key={section.title} className="border border-gray-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50 border-b border-gray-100 py-3 px-5">
            <CardTitle className="flex items-center gap-2 text-base">
              <div className={`w-7 h-7 rounded-lg ${section.bg} flex items-center justify-center`}>
                <section.icon className={`w-4 h-4 ${section.color}`} />
              </div>
              {section.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {section.items.map((item, i) => (
              <div key={i} className={`grid grid-cols-[200px_1fr] gap-4 px-5 py-3 ${i < section.items.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <span className={`text-[11px] font-bold uppercase tracking-wider ${section.color} font-mono pt-0.5`}>{item.label}</span>
                <span className="text-sm text-slate-600 leading-relaxed">{item.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};


// ─── FortifyLearn Learner Activity view ───────────────────────────────────────
// admin-stats authenticates the caller's own Supabase session and checks
// profiles.role server-side. Never put a shared secret here: everything in
// src/ is compiled into the public JS bundle and this repo is public.
const FL_ADMIN_ENDPOINT = 'https://kmnbtnfgeadvvkwsdyml.supabase.co/functions/v1/admin-stats';

const REVIEW_CONFIG = {
  ask:  { label: '\u2605 Ask for review', classes: 'bg-green-100 text-green-700' },
  warm: { label: 'Warming up',          classes: 'bg-amber-100 text-amber-700' },
  cold: { label: 'Inactive',            classes: 'bg-slate-100 text-slate-500' },
};

const FortifyLearnActivityView = () => {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [expanded, setExpanded] = useState({});

  const load = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token;
      if (!token) throw new Error('Session expired \u2014 sign in again to load learner activity.');
      const res  = await fetch(FL_ADMIN_ENDPOINT, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (res.status === 401) throw new Error('Not authorised \u2014 this account has no admin role.');
      if (!res.ok) throw new Error(json.error || res.status);
      setData(json);
    } catch (e) { setError(e.message); }
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  const toggle = (id) => setExpanded(p => ({ ...p, [id]: !p[id] }));

  const fmtDate = (iso) => {
    if (!iso) return 'never';
    const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    if (d === 0) return 'today'; if (d === 1) return 'yesterday';
    if (d < 7) return d + 'd ago'; if (d < 30) return Math.floor(d / 7) + 'w ago';
    return Math.floor(d / 30) + 'mo ago';
  };
  const fmtShort = (iso) => iso ? new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : '';
  const fmtTime  = (s) => { if (!s) return '\u2014'; const m = Math.floor(s / 60); return m < 60 ? m + 'm' : Math.floor(m / 60) + 'h ' + (m % 60) + 'm'; };
  const initials = (n) => (n || '?').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const avBg     = (e) => ['bg-cyan-100 text-cyan-700', 'bg-blue-100 text-blue-700', 'bg-emerald-100 text-emerald-700'][(e?.charCodeAt(0) || 0) % 3];

  const DIFF_PILL  = { taster: 'bg-slate-100 text-slate-500', beginner: 'bg-green-100 text-green-700', intermediate: 'bg-blue-100 text-blue-700', hard: 'bg-amber-100 text-amber-700', expert: 'bg-[#0B1D3A]/10 text-[#0B1D3A]' };
  const DIFF_LABEL = { taster: 'Taster', beginner: 'Easy', intermediate: 'Inter.', hard: 'Hard', expert: 'Expert' };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{borderColor:'#0891B2'}} /></div>;
  if (error)   return <div className="p-8 text-red-600 text-sm">Error loading data: {error}</div>;
  if (!data)   return null;

  const { summary, users } = data;
  const summaryStats = [
    { label: 'Learners',         value: summary.total_users,       icon: Users,        color: 'text-blue-600',   bgColor: 'bg-blue-50'   },
    { label: 'Lab completions',  value: summary.total_completions, icon: CheckCircle2, color: 'text-green-600',  bgColor: 'bg-green-50'  },
    { label: 'Active this week', value: summary.active_this_week,  icon: TrendingUp,   color: 'text-amber-600',  bgColor: 'bg-amber-50'  },
    { label: 'Ready to ask',     value: summary.ready_for_review,  icon: Lightbulb,    color: 'text-purple-600', bgColor: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-400">
          Updated {data.generated_at ? new Date(data.generated_at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '\u2014'}
        </p>
        <button onClick={load}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 border border-gray-200 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 transition-colors">
          Refresh
        </button>
      </div>

      <StatRow stats={summaryStats} />

      <div className="space-y-2">
        {users.map((u) => {
          const rc   = REVIEW_CONFIG[u.review_signal] || REVIEW_CONFIG.cold;
          const open = expanded[u.id];
          return (
            <Card key={u.id} className="border border-gray-200 shadow-sm overflow-hidden">
              <button onClick={() => toggle(u.id)}
                className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50/70 transition-colors text-left">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${avBg(u.email)}`}>
                  {initials(u.full_name)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-slate-800 truncate">{u.full_name || u.email}</p>
                  <p className="text-xs text-slate-400 truncate">{u.email}</p>
                </div>
                <div className="flex items-center gap-5 flex-shrink-0">
                  <div className="text-center hidden sm:block">
                    <p className="text-base font-extrabold text-slate-800" style={{letterSpacing:'-0.02em'}}>{u.completions}</p>
                    <p className="text-[10px] text-slate-400">labs done</p>
                  </div>
                  <div className="text-center hidden sm:block">
                    <p className="text-base font-extrabold text-slate-800" style={{letterSpacing:'-0.02em'}}>
                      {u.avg_score_pct != null ? `${u.avg_score_pct}%` : '\u2014'}
                    </p>
                    <p className="text-[10px] text-slate-400">avg score</p>
                  </div>
                  <div className="text-center hidden md:block">
                    <p className="text-sm font-semibold text-slate-600">{fmtDate(u.last_activity)}</p>
                    <p className="text-[10px] text-slate-400">last active</p>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap ${rc.classes}`}>
                    {rc.label}
                  </span>
                  <span className={`text-slate-400 text-xs inline-block transition-transform ${open ? 'rotate-180' : ''}`}>▼</span>
                </div>
              </button>

              {open && (
                <div className="border-t border-gray-100 px-5 py-4">
                  {u.entitlements && u.entitlements.length > 0 ? (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {u.entitlements.map(e => (
                        <span key={e} className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                          style={{background:'rgba(8,145,178,0.1)', color:'#0891B2'}}>
                          {e.replace(/_/g, ' ')}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 mb-4">No paid entitlements</p>
                  )}

                  {u.recent_labs && u.recent_labs.length > 0 ? (
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100">
                          {['Lab', 'Level', 'Score', 'Time', 'Date'].map(h => (
                            <th key={h} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-2 text-left whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {u.recent_labs.map((lab, i) => {
                          const pct = Math.round(lab.score_pct || 0);
                          const bc  = pct >= 80 ? '#10b981' : pct >= 50 ? '#f59e0b' : '#cbd5e1';
                          return (
                            <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors">
                              <td className="px-3 py-2 text-xs text-slate-700 max-w-[240px] truncate">{lab.bank_title}</td>
                              <td className="px-3 py-2">
                                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${DIFF_PILL[lab.difficulty] || 'bg-slate-100 text-slate-500'}`}>
                                  {DIFF_LABEL[lab.difficulty] || lab.difficulty}
                                </span>
                              </td>
                              <td className="px-3 py-2">
                                <div className="flex items-center gap-2">
                                  <div className="w-14 h-1.5 bg-slate-100 rounded-full overflow-hidden flex-shrink-0">
                                    <div className="h-full rounded-full" style={{width: pct + '%', background: bc}} />
                                  </div>
                                  <span className="text-xs font-bold" style={{color: bc}}>{pct}%</span>
                                </div>
                              </td>
                              <td className="px-3 py-2 text-xs text-slate-500">{fmtTime(lab.time_seconds)}</td>
                              <td className="px-3 py-2 text-xs text-slate-400">{fmtShort(lab.completed_at)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  ) : (
                    <p className="text-xs text-slate-400">No completions yet.</p>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <p className="text-[10px] text-slate-400">
        \u2605 Ask for review = 3+ completions, active \u22647 days, avg \u226560%. Warming up = active \u226414 days.
      </p>
    </div>
  );
};

// ─── Nav ───────────────────────────────────────────────────────────────────────

const PACK_LABELS = {
  netplus_pack:     'Network+ PBQ Pack 1',
  netplus_pack_2:   'Network+ PBQ Pack 2',
  netplus_complete: 'Network+ Complete',
  secplus_pack:     'Security+ PBQ Pack 1',
  secplus_pack_2:   'Security+ PBQ Pack 2',
  secplus_complete: 'Security+ Complete',
  cysa_pack:        'CySA+ PBQ Pack 1',
  cysa_pack_2:      'CySA+ PBQ Pack 2',
  cysa_complete:    'CySA+ Complete',
  // Legacy — retained for backwards display of any pre-deprecation bundle purchases
  bundle:           'All Access Bundle (legacy)',
};

function formatPacks(keys) {
  if (!keys || !keys.length) return '—';
  if (keys.includes('bundle')) return 'All Access Bundle';
  return keys.filter(k => k !== 'bundle').map(k => PACK_LABELS[k] || k).join(', ');
}

const PurchasesView = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    supabase.rpc('get_purchase_history').then(({ data, error }) => {
      if (!error) setPurchases(data || []);
      setLoading(false);
    });
  }, []);

  const totalRevenue = purchases.reduce((s, p) => s + Number(p.amount_paid_gbp || 0), 0);

  if (loading) return <div className="p-8 text-slate-400 text-sm">Loading purchases…</div>;

  if (!purchases.length) return (
    <div className="p-16 text-center">
      <ShoppingBag className="w-12 h-12 text-slate-200 mx-auto mb-3" />
      <p className="text-slate-400 text-sm">No purchases yet</p>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4 max-w-md">
        <Card>
          <CardContent className="pt-5 pb-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Revenue</p>
            <p className="text-3xl font-extrabold" style={{ color: '#0891B2' }}>£{totalRevenue.toFixed(2)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5 pb-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Orders</p>
            <p className="text-3xl font-extrabold text-slate-800">{purchases.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Purchases table */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle className="text-sm font-bold text-slate-700">Purchase History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Date','Customer','Pack(s)','Amount'].map(h => (
                  <th key={h} className={`text-xs font-bold text-slate-400 uppercase tracking-wider px-5 py-3 ${h === 'Amount' ? 'text-right' : 'text-left'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {purchases.map((p, i) => (
                <tr key={p.stripe_session_id || i} className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-3 text-slate-500 text-xs whitespace-nowrap">
                    {p.purchased_at ? new Date(p.purchased_at).toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' }) : '—'}
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-medium text-slate-800">{p.customer_email || '—'}</p>
                    {p.customer_name && <p className="text-xs text-slate-400 mt-0.5">{p.customer_name}</p>}
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(8,145,178,0.1)', color: '#0891B2' }}>
                      {formatPacks(p.product_keys)}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right font-bold text-slate-800">
                    {p.amount_paid_gbp ? `£${Number(p.amount_paid_gbp).toFixed(2)}` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};

// ─── MCQ Red Team Reports view ────────────────────────────────────────────────
const SUPABASE_FN_BASE = 'https://kmnbtnfgeadvvkwsdyml.supabase.co/functions/v1';
const STATUS_PILL = { pass: 'bg-green-100 text-green-700', warn: 'bg-amber-100 text-amber-700', fail: 'bg-red-100 text-red-700', error: 'bg-slate-100 text-slate-500', pending: 'bg-blue-100 text-blue-700' };
const OPT_LETTERS = ['A','B','C','D'];

const MCQRedTeamView = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState({});
  const [rerunning, setRerunning] = useState({});
  const [showArchived, setShowArchived] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    let q = supabase.from('mcq_red_team_reports').select('*').order('triggered_at', { ascending: false }).limit(100);
    if (!showArchived) q = q.eq('is_archived', false);
    const { data } = await q;
    setReports(data || []);
    setLoading(false);
  }, [showArchived]);
  useEffect(() => { load(); }, [load]);

  const toggle = (id) => setExpanded(p => ({ ...p, [id]: !p[id] }));

  const rerun = async (r) => {
    if (!window.confirm(`Re-run Red Team audit for "${r.question_title || r.question_id}"?`)) return;
    setRerunning(p => ({ ...p, [r.id]: true }));
    try {
      await supabase.from('mcq_red_team_reports').update({ is_archived: true }).eq('question_id', r.question_id).eq('is_archived', false);
      await fetch(`${SUPABASE_FN_BASE}/mcq-red-team-agent`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: r.question_id, bank_id: r.bank_id })
      });
      setTimeout(load, 8000);
    } catch (e) { alert('Re-run failed: ' + e.message); }
    setRerunning(p => ({ ...p, [r.id]: false }));
  };

  const fmtTime = (iso) => iso ? new Date(iso).toLocaleString('en-GB', { day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit' }) : '';

  const archiveReport = async (r) => {
    if (!window.confirm(`Archive this report?`)) return;
    await supabase.from('mcq_red_team_reports').update({ is_archived: true }).eq('id', r.id);
    load();
  };

  const unarchiveReport = async (r) => {
    await supabase.from('mcq_red_team_reports').update({ is_archived: false }).eq('id', r.id);
    load();
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{borderColor:'#0891B2'}} /></div>;

  const counts = { pass:0, warn:0, fail:0, error:0, pending:0 };
  reports.forEach(r => { counts[r.status] = (counts[r.status]||0)+1; });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex gap-3 text-xs font-semibold">
          <span className="px-2 py-1 rounded bg-green-50 text-green-700">{counts.pass} Pass</span>
          <span className="px-2 py-1 rounded bg-amber-50 text-amber-700">{counts.warn} Warn</span>
          <span className="px-2 py-1 rounded bg-red-50 text-red-700">{counts.fail} Fail</span>
          <span className="px-2 py-1 rounded bg-slate-50 text-slate-500">{counts.error+counts.pending} Other</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowArchived(p => !p)} className={`flex items-center gap-1.5 text-xs font-semibold border px-3 py-1.5 rounded-lg transition-colors ${showArchived ? 'bg-slate-800 text-white border-slate-800 hover:bg-slate-700' : 'text-slate-500 border-gray-200 bg-white hover:bg-slate-50'}`}>{showArchived ? 'Hide Archived' : 'Show Archived'}</button>
          <button onClick={load} className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 border border-gray-200 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50">Refresh</button>
        </div>
      </div>

      {reports.length === 0 && <p className="text-sm text-slate-400 text-center py-12">No MCQ Red Team reports yet.</p>}

      <div className="space-y-2">
        {reports.map(r => {
          const open = expanded[r.id];
          const opts = r.options_snapshot || {};
          const findings = Array.isArray(r.findings) ? r.findings : [];
          return (
            <Card key={r.id} className={`border border-gray-200 shadow-sm overflow-hidden ${r.is_archived ? 'opacity-50' : ''}`}>
              <div onClick={() => toggle(r.id)} className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50/70 transition-colors text-left cursor-pointer select-none">
                <span className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded ${STATUS_PILL[r.status]||STATUS_PILL.pending}`}>{r.status}</span>
                <span className="text-xs font-bold text-slate-600 tabular-nums w-8">{r.score ?? '—'}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{r.question_title || r.question_id}</p>
                  <p className="text-[11px] text-slate-400">{r.certification} · {r.difficulty} · {fmtTime(r.triggered_at)}{r.is_archived ? ' · Archived' : ''}</p>
                </div>
              </div>

              {open && (
                <div className="px-5 pb-4 space-y-3 border-t border-gray-100 pt-3">
                  <div className="flex items-center justify-between">
                    {r.summary ? <p className="text-sm text-slate-700 font-medium flex-1">{r.summary}</p> : <div />}
                    <div className="flex gap-2 flex-shrink-0 ml-3">
                      {r.is_archived
                        ? <button onClick={() => unarchiveReport(r)} className="px-4 py-1.5 text-xs font-bold text-slate-600 rounded-lg border border-gray-200 bg-white hover:bg-slate-50 transition-colors">Unarchive</button>
                        : <button onClick={() => archiveReport(r)} className="px-4 py-1.5 text-xs font-bold text-slate-600 rounded-lg border border-gray-200 bg-white hover:bg-slate-50 transition-colors">Archive</button>
                      }
                      <button onClick={() => rerun(r)} disabled={rerunning[r.id]}
                        className="px-4 py-1.5 text-xs font-bold text-white rounded-lg bg-[#0891B2] hover:bg-[#0E7490] disabled:opacity-50 transition-colors">
                        {rerunning[r.id] ? 'Running...' : 'Re-run Audit'}
                      </button>
                    </div>
                  </div>

                  {r.question_text_snapshot && (
                    <div className="rounded-lg bg-slate-50 p-3 space-y-2">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Question</p>
                      <p className="text-sm text-slate-800">{r.question_text_snapshot}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2">
                        {OPT_LETTERS.map(letter => (
                          <div key={letter} className={`text-xs px-2.5 py-1.5 rounded border ${r.correct_snapshot === letter ? 'bg-green-50 border-green-300 font-bold text-green-800' : 'bg-white border-gray-200 text-slate-600'}`}>
                            <span className="font-bold mr-1.5">{letter})</span>{opts[letter] || '—'}
                          </div>
                        ))}
                      </div>
                      {r.reasoning_snapshot && (
                        <div className="mt-2">
                          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Explanation</p>
                          <p className="text-xs text-slate-600 leading-relaxed">{r.reasoning_snapshot}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {r.agent_answer && (
                    <div className="rounded-lg bg-blue-50/60 p-3">
                      <p className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-1">Agent Answer: <span className="text-blue-800">{Array.isArray(r.agent_answer) ? r.agent_answer.join(', ') : r.agent_answer}</span> {r.correct_snapshot && r.agent_answer !== r.correct_snapshot && <span className="text-red-600 ml-1">(disagrees with key: {r.correct_snapshot})</span>}</p>
                      {r.agent_reasoning && <p className="text-xs text-blue-700 leading-relaxed">{r.agent_reasoning}</p>}
                    </div>
                  )}

                  {findings.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Findings ({findings.length})</p>
                      {findings.map((f, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs">
                          <span className={`px-1.5 py-0.5 rounded font-bold uppercase text-[10px] flex-shrink-0 ${f.severity === 'critical' ? 'bg-red-100 text-red-700' : f.severity === 'major' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>{f.severity}</span>
                          <div><span className="font-semibold text-slate-700">[{f.category}]</span> {f.finding}{f.recommendation && <span className="text-slate-400"> — {f.recommendation}</span>}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {r.narrative && (
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Narrative</p>
                      <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap">{r.narrative}</p>
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// ─── PBQ Red Team Reports view ────────────────────────────────────────────────
const PBQRedTeamView = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState({});
  const [rerunning, setRerunning] = useState({});
  const [showArchived, setShowArchived] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    let q = supabase.from('red_team_reports').select('*').order('triggered_at', { ascending: false }).limit(100);
    if (!showArchived) q = q.eq('is_archived', false);
    const { data } = await q;
    setReports(data || []);
    setLoading(false);
  }, [showArchived]);
  useEffect(() => { load(); }, [load]);

  const toggle = (id) => setExpanded(p => ({ ...p, [id]: !p[id] }));

  const rerun = async (r) => {
    if (!window.confirm(`Re-run Red Team audit for "${r.question_title || r.question_id}"?`)) return;
    setRerunning(p => ({ ...p, [r.id]: true }));
    try {
      await supabase.from('red_team_reports').update({ is_archived: true }).eq('question_id', r.question_id).eq('is_archived', false);
      const { data: q } = await supabase.from('pbq_questions').select('*').eq('id', r.question_id).single();
      if (!q) { alert('Question not found'); setRerunning(p => ({ ...p, [r.id]: false })); return; }
      await fetch(`${SUPABASE_FN_BASE}/red-team-agent`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(q)
      });
      setTimeout(load, 8000);
    } catch (e) { alert('Re-run failed: ' + e.message); }
    setRerunning(p => ({ ...p, [r.id]: false }));
  };

  const fmtTime = (iso) => iso ? new Date(iso).toLocaleString('en-GB', { day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit' }) : '';

  const archiveReport = async (r) => {
    if (!window.confirm(`Archive this report?`)) return;
    await supabase.from('red_team_reports').update({ is_archived: true }).eq('id', r.id);
    load();
  };

  const unarchiveReport = async (r) => {
    await supabase.from('red_team_reports').update({ is_archived: false }).eq('id', r.id);
    load();
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{borderColor:'#0891B2'}} /></div>;

  const counts = { pass:0, warn:0, fail:0, error:0, pending:0 };
  reports.forEach(r => { counts[r.status] = (counts[r.status]||0)+1; });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex gap-3 text-xs font-semibold">
          <span className="px-2 py-1 rounded bg-green-50 text-green-700">{counts.pass} Pass</span>
          <span className="px-2 py-1 rounded bg-amber-50 text-amber-700">{counts.warn} Warn</span>
          <span className="px-2 py-1 rounded bg-red-50 text-red-700">{counts.fail} Fail</span>
          <span className="px-2 py-1 rounded bg-slate-50 text-slate-500">{counts.error+counts.pending} Other</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowArchived(p => !p)} className={`flex items-center gap-1.5 text-xs font-semibold border px-3 py-1.5 rounded-lg transition-colors ${showArchived ? 'bg-slate-800 text-white border-slate-800 hover:bg-slate-700' : 'text-slate-500 border-gray-200 bg-white hover:bg-slate-50'}`}>{showArchived ? 'Hide Archived' : 'Show Archived'}</button>
          <button onClick={load} className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 border border-gray-200 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50">Refresh</button>
        </div>
      </div>

      {reports.length === 0 && <p className="text-sm text-slate-400 text-center py-12">No PBQ Red Team reports yet.</p>}

      <div className="space-y-2">
        {reports.map(r => {
          const open = expanded[r.id];
          const findings = Array.isArray(r.findings) ? r.findings : [];
          return (
            <Card key={r.id} className={`border border-gray-200 shadow-sm overflow-hidden ${r.is_archived ? 'opacity-50' : ''}`}>
              <div onClick={() => toggle(r.id)} className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50/70 transition-colors text-left cursor-pointer select-none">
                <span className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded ${STATUS_PILL[r.status]||STATUS_PILL.pending}`}>{r.status}</span>
                <span className="text-xs font-bold text-slate-600 tabular-nums w-8">{r.score ?? '—'}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{r.question_title || r.question_id}</p>
                  <p className="text-[11px] text-slate-400">{r.certification} · {r.difficulty} · {fmtTime(r.triggered_at)}{r.is_archived ? ' · Archived' : ''}</p>
                </div>
              </div>

              {open && (
                <div className="px-5 pb-4 space-y-3 border-t border-gray-100 pt-3">
                  <div className="flex items-center justify-between">
                    {r.summary ? <p className="text-sm text-slate-700 font-medium flex-1">{r.summary}</p> : <div />}
                    <div className="flex gap-2 flex-shrink-0 ml-3">
                      {r.is_archived
                        ? <button onClick={() => unarchiveReport(r)} className="px-4 py-1.5 text-xs font-bold text-slate-600 rounded-lg border border-gray-200 bg-white hover:bg-slate-50 transition-colors">Unarchive</button>
                        : <button onClick={() => archiveReport(r)} className="px-4 py-1.5 text-xs font-bold text-slate-600 rounded-lg border border-gray-200 bg-white hover:bg-slate-50 transition-colors">Archive</button>
                      }
                      <button onClick={() => rerun(r)} disabled={rerunning[r.id]}
                        className="px-4 py-1.5 text-xs font-bold text-white rounded-lg bg-[#0891B2] hover:bg-[#0E7490] disabled:opacity-50 transition-colors">
                        {rerunning[r.id] ? 'Running...' : 'Re-run Audit'}
                      </button>
                    </div>
                  </div>

                  {findings.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Findings ({findings.length})</p>
                      {findings.map((f, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs">
                          <span className={`px-1.5 py-0.5 rounded font-bold uppercase text-[10px] flex-shrink-0 ${f.severity === 'critical' ? 'bg-red-100 text-red-700' : f.severity === 'major' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>{f.severity}</span>
                          <div><span className="font-semibold text-slate-700">[{f.category}]</span> {f.finding}{f.recommendation && <span className="text-slate-400"> — {f.recommendation}</span>}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {r.narrative && (
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Narrative</p>
                      <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap">{r.narrative}</p>
                    </div>
                  )}

                  {r.recommended_next && (
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Recommended Next</p>
                      <p className="text-xs text-slate-600">{r.recommended_next}</p>
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// ─── SEO Outreach ──────────────────────────────────────────────────────────────
const SEO_DRAFT_STATUSES = ['new', 'used', 'used_edited', 'skipped', 'expired'];

const seoStatusLabel = (s) => ({
  new:         'New',
  used:        'Used',
  used_edited: 'Used (edited)',
  skipped:     'Skipped',
  expired:     'Expired',
}[s] || s);

const SeoStatusPill = ({ status }) => {
  const cls = {
    new:         'bg-cyan-50 text-cyan-700 border-cyan-200',
    used:        'bg-green-50 text-green-700 border-green-200',
    used_edited: 'bg-green-50 text-green-700 border-green-200',
    skipped:     'bg-slate-50 text-slate-500 border-slate-200',
    expired:     'bg-amber-50 text-amber-700 border-amber-200',
  }[status] || 'bg-slate-50 text-slate-500 border-slate-200';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${cls}`}>
      {seoStatusLabel(status)}
    </span>
  );
};

const seoAge = (iso) => {
  if (!iso) return '—';
  const hours = Math.floor((Date.now() - new Date(iso).getTime()) / 36e5);
  if (hours < 1) return 'just now';
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

const SeoOutreachView = () => {
  const [drafts, setDrafts]   = useState([]);
  const [runs, setRuns]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('new');
  const [expanded, setExpanded] = useState({});
  const [copied, setCopied]     = useState(null);
  const [variantById, setVariantById] = useState({});
  const [saving, setSaving]     = useState({});
  const [error, setError]       = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    const [draftRes, runRes] = await Promise.all([
      supabase.from('seo_reddit_drafts').select('*')
        .order('priority', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(200),
      supabase.from('seo_scan_runs').select('*')
        .order('started_at', { ascending: false })
        .limit(5),
    ]);
    if (draftRes.error) setError(draftRes.error.message);
    setDrafts(draftRes.data || []);
    setRuns(runRes.data || []);
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  const toggle = (id) => setExpanded(p => ({ ...p, [id]: !p[id] }));

  const copyDraft = async (d, body) => {
    try {
      await navigator.clipboard.writeText(body || '');
      setCopied(d.id);
      setTimeout(() => setCopied(c => (c === d.id ? null : c)), 2000);
    } catch {
      setError('Clipboard blocked by the browser — select the draft text and copy manually.');
    }
  };

  // Direct .update() on this table silently returns zero rows under RLS, exactly
  // as fl_feedback does (see Configuration → Supabase Key Patterns). Always go
  // through the security-definer RPC, which also enforces is_admin().
  const setStatus = async (d, status) => {
    setSaving(p => ({ ...p, [d.id]: true }));
    setError('');
    const { data, error: rpcError } = await supabase.rpc('admin_set_seo_draft_status', {
      p_id: d.id, p_status: status,
    });
    if (rpcError) {
      setError(`Could not save status: ${rpcError.message}`);
    } else if (data) {
      const row = Array.isArray(data) ? data[0] : data;
      setDrafts(p => p.map(x => (x.id === d.id ? { ...x, ...row } : x)));
    }
    setSaving(p => ({ ...p, [d.id]: false }));
  };

  const counts = SEO_DRAFT_STATUSES.reduce((acc, s) => {
    acc[s] = drafts.filter(d => d.status === s).length;
    return acc;
  }, {});
  const posted = (counts.used || 0) + (counts.used_edited || 0);
  const lastRun = runs[0];

  const stats = [
    { label: 'Awaiting Review', value: counts.new || 0,   icon: Inbox,         color: 'text-cyan-600',  bgColor: 'bg-cyan-50' },
    { label: 'Posted',          value: posted,            icon: CheckCircle2,  color: 'text-green-600', bgColor: 'bg-green-50' },
    { label: 'Skipped',         value: counts.skipped || 0, icon: Trash2,      color: 'text-slate-500', bgColor: 'bg-slate-50' },
    { label: 'Last Scan',       value: lastRun ? seoAge(lastRun.started_at) : '—', icon: TrendingUp, color: 'text-[#0891B2]', bgColor: 'bg-cyan-50' },
  ];

  const filtered = statusFilter === 'all'
    ? drafts
    : drafts.filter(d => d.status === statusFilter);

  const filterOptions = [
    { value: 'all', label: `All (${drafts.length})` },
    ...SEO_DRAFT_STATUSES.map(s => ({ value: s, label: `${seoStatusLabel(s)} (${counts[s] || 0})` })),
  ];

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{ borderColor: '#0891B2' }} /></div>;

  return (
    <div className="space-y-5">
      <StatRow stats={stats} />

      {error && (
        <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg px-4 py-3 text-sm">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex gap-2 flex-wrap">
          {filterOptions.map(o => (
            <button key={o.value} onClick={() => setStatusFilter(o.value)}
              className={`text-xs font-semibold border px-3 py-1.5 rounded-lg transition-colors ${
                statusFilter === o.value
                  ? 'bg-[#0B1D3A] text-white border-[#0B1D3A]'
                  : 'text-slate-500 border-gray-200 bg-white hover:bg-slate-50'
              }`}>{o.label}</button>
          ))}
        </div>
        <button onClick={load}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 border border-gray-200 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50">
          <RotateCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {lastRun && (
        <p className="text-[11px] text-slate-400">
          Last scan {fmt(lastRun.started_at)} · status {lastRun.status} · {lastRun.posts_seen} posts seen ·{' '}
          {lastRun.candidates} candidates · {lastRun.drafts_created} drafts created
          {lastRun.error ? ` · error: ${lastRun.error}` : ''}
        </p>
      )}

      {filtered.length === 0 && (
        <p className="text-sm text-slate-400 text-center py-12">
          No drafts with this status. Scans run weekdays at 08:06 and 16:06 UTC.
        </p>
      )}

      <div className="space-y-2">
        {filtered.map(d => {
          const open = expanded[d.id];
          const variant = variantById[d.id] || 'undisclosed';
          const showDisclosed = !!d.draft_body_disclosed && variant === 'disclosed';
          const draftBody = showDisclosed ? d.draft_body_disclosed : d.draft_body;
          return (
            <Card key={d.id} className="border border-gray-200 shadow-sm overflow-hidden">
              <button onClick={() => toggle(d.id)} className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-mono text-[11px] font-semibold text-[#0891B2]">r/{d.subreddit}</span>
                      <SeoStatusPill status={d.status} />
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">P{d.priority}</span>
                      {d.disclosure_eligible && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border bg-amber-50 text-amber-700 border-amber-200">
                          Disclosure eligible
                        </span>
                      )}
                    </div>
                    <p className="font-medium text-slate-800 truncate">{d.post_title || '(untitled post)'}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {d.post_score ?? 0} points · {d.post_comments ?? 0} comments · posted {seoAge(d.post_created_at)} · drafted {fmt(d.created_at)}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-slate-400 shrink-0 mt-1 transition-transform ${open ? 'rotate-90' : ''}`} />
                </div>
              </button>

              {open && (
                <CardContent className="pt-0 pb-4 space-y-4 border-t border-gray-100">
                  {d.gap && (
                    <div className="pt-4">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Why this thread</p>
                      <p className="text-sm text-slate-600">{d.gap}</p>
                    </div>
                  )}

                  {d.post_excerpt && (
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Post excerpt</p>
                      <p className="text-sm text-slate-500 italic">{d.post_excerpt}</p>
                    </div>
                  )}

                  {d.existing_replies && (
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Existing replies</p>
                      <p className="text-sm text-slate-500">{d.existing_replies}</p>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-3 flex-wrap mb-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Draft reply</p>
                      {d.draft_body_disclosed && (
                        <div className="flex gap-1">
                          {[{ value: 'undisclosed', label: 'Undisclosed' }, { value: 'disclosed', label: 'Disclosed' }].map(o => (
                            <button key={o.value} onClick={() => setVariantById(p => ({ ...p, [d.id]: o.value }))}
                              className={`text-[11px] font-semibold border px-2.5 py-1 rounded-lg transition-colors ${
                                variant === o.value
                                  ? 'bg-[#0891B2] text-white border-[#0891B2]'
                                  : 'text-slate-500 border-gray-200 bg-white hover:bg-slate-50'
                              }`}>{o.label}</button>
                          ))}
                        </div>
                      )}
                    </div>
                    <pre className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">{draftBody}</pre>
                    {showDisclosed && (
                      <p className="text-[11px] text-slate-400 mt-1">Names FortifyLearn. Check the venue rules before posting.</p>
                    )}
                  </div>

                  {showDisclosed && d.disclosure_note && (
                    <div className="bg-sky-50 border border-sky-200 rounded-lg px-3 py-2">
                      <p className="text-[10px] font-bold text-sky-700 uppercase tracking-widest mb-1">Disclosure note</p>
                      <p className="text-sm text-sky-800">{d.disclosure_note}</p>
                    </div>
                  )}

                  {d.draft_note && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                      <p className="text-[10px] font-bold text-amber-700 uppercase tracking-widest mb-1">Note</p>
                      <p className="text-sm text-amber-800">{d.draft_note}</p>
                    </div>
                  )}

                  {d.posted_comment_url && (
                    <p className="text-[11px] text-slate-400">
                      Posted comment: {d.comment_score ?? 0} points · {d.comment_replies ?? 0} replies
                      {d.op_replied ? ' · OP replied' : ''}
                      {d.last_checked_at ? ` · checked ${seoAge(d.last_checked_at)}` : ''}
                    </p>
                  )}

                  <div className="flex items-center gap-2 flex-wrap pt-1">
                    <button onClick={() => copyDraft(d, draftBody)}
                      className="flex items-center gap-1.5 text-xs font-semibold text-white px-3 py-1.5 rounded-lg bg-[#0891B2] hover:bg-[#0E5F8A] transition-colors">
                      {copied === d.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied === d.id ? 'Copied' : 'Copy draft'}
                    </button>
                    <a href={d.post_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 border border-gray-200 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50">
                      <ExternalLink className="w-3.5 h-3.5" /> Open thread
                    </a>
                    {d.posted_comment_url && (
                      <a href={d.posted_comment_url} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 border border-gray-200 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50">
                        <ExternalLink className="w-3.5 h-3.5" /> View comment
                      </a>
                    )}
                    <span className="flex-1" />
                    {['used', 'used_edited', 'skipped', 'new'].filter(s => s !== d.status).map(s => (
                      <button key={s} onClick={() => setStatus(d, s)} disabled={saving[d.id]}
                        className="text-xs font-semibold text-slate-600 border border-gray-200 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 disabled:opacity-50">
                        {saving[d.id] ? 'Saving…' : `Mark ${seoStatusLabel(s)}`}
                      </button>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

const NAV_GROUPS = [
  {
    label: null,
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'CRM & Sales',
    items: [
      { id: 'leads',     label: 'Leads',         icon: Users },
      { id: 'contacts',  label: 'Contact Forms',  icon: Mail },
      { id: 'purchases', label: 'Purchases',      icon: ShoppingBag },
    ],
  },
  {
    label: 'Support',
    items: [
      { id: 'issues',   label: 'Bug Reports',       icon: Bug },
      { id: 'features', label: 'Feature Requests',   icon: Lightbulb },
    ],
  },
  {
    label: 'FortifyLearn',
    items: [
      { id: 'fl_activity', label: 'Learner Activity', icon: BookOpen },
      { id: 'analytics',   label: 'Lab Analytics',    icon: TrendingUp },
      { id: 'pricing',     label: 'Packs & Pricing',  icon: Tag },
    ],
  },
  {
    label: 'Quality',
    items: [
      { id: 'mcq_redteam', label: 'MCQ Red Team', icon: Activity },
      { id: 'pbq_redteam', label: 'PBQ Red Team', icon: Shield },
    ],
  },
  {
    label: 'Marketing',
    items: [
      { id: 'seo_outreach', label: 'SEO Outreach', icon: MessageSquare },
    ],
  },
  {
    label: null,
    items: [
      { id: 'config', label: 'Configuration', icon: Settings2 },
    ],
  },
];

const PAGE_META = {
  dashboard:   { title: 'Dashboard',                    section: 'Overview' },
  leads:       { title: 'CRM Leads',                    section: 'CRM & Sales' },
  contacts:    { title: 'Contact Forms',                section: 'CRM & Sales' },
  purchases:   { title: 'Purchase History',             section: 'CRM & Sales' },
  issues:      { title: 'Bug Reports & Issues',         section: 'Support' },
  features:    { title: 'Feature Requests',             section: 'Support' },
  fl_activity: { title: 'Learner Activity',             section: 'FortifyLearn' },
  analytics:   { title: 'Lab Analytics',                section: 'FortifyLearn' },
  pricing:     { title: 'Packs & Pricing',              section: 'FortifyLearn' },
  mcq_redteam: { title: 'MCQ Red Team Reports',         section: 'Quality' },
  pbq_redteam: { title: 'PBQ Red Team Reports',         section: 'Quality' },
  seo_outreach: { title: 'SEO Outreach',                section: 'Marketing' },
  config:      { title: 'Platform Configuration',       section: 'Configuration' },
};

// ─── Root ──────────────────────────────────────────────────────────────────────
export default function AdminHomePage() {
  const [view, setViewRaw] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [history, setHistory] = useState(['dashboard']);
  const [historyIdx, setHistoryIdx] = useState(0);
  const navigatingRef = useRef(false);

  // Navigation with history tracking
  const setView = useCallback((id) => {
    if (id === history[historyIdx]) return;
    const newHistory = [...history.slice(0, historyIdx + 1), id];
    setHistory(newHistory);
    setHistoryIdx(newHistory.length - 1);
    setViewRaw(id);
  }, [history, historyIdx]);

  const canGoBack = historyIdx > 0;
  const canGoForward = historyIdx < history.length - 1;
  const goBack = useCallback(() => {
    if (!canGoBack) return;
    const newIdx = historyIdx - 1;
    setHistoryIdx(newIdx);
    setViewRaw(history[newIdx]);
  }, [canGoBack, historyIdx, history]);
  const goForward = useCallback(() => {
    if (!canGoForward) return;
    const newIdx = historyIdx + 1;
    setHistoryIdx(newIdx);
    setViewRaw(history[newIdx]);
  }, [canGoForward, historyIdx, history]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); goBack(); }
      if (e.altKey && e.key === 'ArrowRight') { e.preventDefault(); goForward(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goBack, goForward]);

  const meta = PAGE_META[view] || PAGE_META.dashboard;

  const renderView = () => {
    switch (view) {
      case 'dashboard': return <DashboardView setView={setView} />;
      case 'leads':     return <LeadsView />;
      case 'contacts':  return <ContactsView />;
      case 'issues':    return <FeedbackView feedbackType="fault" />;
      case 'features':  return <FeedbackView feedbackType="feature" />;
      case 'pricing':   return <PricingView />;
      case 'config':    return <ConfigView />;
      case 'analytics': return <LabAnalyticsView />;
      case 'purchases':   return <PurchasesView />;
      case 'fl_activity': return <FortifyLearnActivityView />;
      case 'mcq_redteam': return <MCQRedTeamView />;
      case 'pbq_redteam': return <PBQRedTeamView />;
      case 'seo_outreach': return <SeoOutreachView />;
      default:          return <DashboardView setView={setView} />;
    }
  };

  return (
    <div className="flex min-h-screen font-sans" style={{ background: '#F4F7FA', fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      {/* ── Sidebar ── */}
      <div
        className={`${sidebarOpen ? 'w-60' : 'w-[52px]'} flex-shrink-0 flex flex-col transition-all duration-200`}
        style={{ background: '#0A1E3F', borderRight: '1px solid rgba(255,255,255,0.06)' }}
      >
        {/* Logo + collapse */}
        <div className={`flex items-center gap-3 ${sidebarOpen ? 'px-5 py-5 justify-between' : 'px-2 py-5 justify-center'}`}
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          {sidebarOpen ? (
            <div className="flex items-center gap-3">
              <img src="/logos/cysec-favicon.svg" alt="Cy-Sec" style={{ width: 30, height: 30, borderRadius: 6, flexShrink: 0 }} />
              <div>
                <p className="text-[15px] font-extrabold text-white leading-tight" style={{ letterSpacing: '-0.03em', fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}>Cy-Sec</p>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] leading-tight" style={{ color: '#5B9BD5' }}>Admin Console</p>
              </div>
            </div>
          ) : (
            <img src="/logos/cysec-favicon.svg" alt="Cy-Sec" style={{ width: 28, height: 28, borderRadius: 6 }} />
          )}
          <button onClick={() => setSidebarOpen(p => !p)}
            className="text-white/30 hover:text-white/70 p-1 rounded transition-colors flex-shrink-0"
            title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}>
            {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation groups */}
        <nav className="flex-1 py-2 overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
          {NAV_GROUPS.map((group, gi) => (
            <div key={gi} className={gi > 0 ? 'mt-1' : ''}>
              {/* Section label */}
              {group.label && sidebarOpen && (
                <p className="px-5 pt-4 pb-1.5 text-[9px] font-bold uppercase tracking-[0.18em]"
                  style={{ color: 'rgba(255,255,255,0.25)' }}>{group.label}</p>
              )}
              {group.label && !sidebarOpen && (
                <div className="mx-auto my-2 w-5 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
              )}
              {/* Items */}
              <div className={sidebarOpen ? 'px-3 space-y-0.5' : 'px-1 space-y-0.5'}>
                {group.items.map(item => {
                  const active = view === item.id;
                  return (
                    <button key={item.id} onClick={() => setView(item.id)}
                      title={!sidebarOpen ? item.label : undefined}
                      className={`w-full flex items-center gap-2.5 rounded-lg transition-all
                        ${sidebarOpen ? 'px-3 py-[7px]' : 'px-2 py-[7px] justify-center'}
                        ${active
                          ? 'bg-white/[0.12] text-white font-semibold'
                          : 'text-white/50 hover:bg-white/[0.06] hover:text-white/80'
                        }`}
                      style={active ? { boxShadow: 'inset 3px 0 0 #5B9BD5' } : {}}>
                      <item.icon className={`w-[15px] h-[15px] flex-shrink-0 ${active ? 'text-[#5B9BD5]' : ''}`} />
                      {sidebarOpen && <span className="text-[13px] whitespace-nowrap">{item.label}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        {sidebarOpen && (
          <div className="px-5 py-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                style={{ background: 'rgba(91,155,213,0.2)', color: '#5B9BD5' }}>GC</div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white/80 truncate">Gary Cocklin</p>
                <p className="text-[10px] text-white/25 truncate">CISSP-ISSAP · CISM</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="bg-white border-b border-gray-200/80 shadow-sm">
          <div className="px-7 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Back / Forward */}
              <div className="flex items-center gap-0.5">
                <button onClick={goBack} disabled={!canGoBack}
                  title="Go back (Alt+←)"
                  className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors
                    ${canGoBack
                      ? 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                      : 'text-slate-200 cursor-default'
                    }`}>
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={goForward} disabled={!canGoForward}
                  title="Go forward (Alt+→)"
                  className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors
                    ${canGoForward
                      ? 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                      : 'text-slate-200 cursor-default'
                    }`}>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Breadcrumb + title */}
              <div>
                <div className="flex items-center gap-1.5 mb-0.5">
                  {meta.section !== 'Overview' && (
                    <>
                      <span className="text-[11px] font-medium text-slate-400">{meta.section}</span>
                      <span className="text-[11px] text-slate-300">/</span>
                    </>
                  )}
                  <span className="text-[11px] font-semibold text-slate-500">{meta.title}</span>
                </div>
                <h1 className="text-lg font-extrabold text-slate-800" style={{ letterSpacing: '-0.03em', fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}>
                  {meta.title}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400 hidden sm:block">
                {new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
              <a href="/"
                className="flex items-center gap-1.5 text-[13px] font-medium text-slate-500 border border-gray-200 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 hover:text-slate-700 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Back to site</span>
              </a>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-7">
          {renderView()}
        </div>
      </div>
    </div>
  );
}
