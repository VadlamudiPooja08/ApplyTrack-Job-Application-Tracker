import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { company: '', role: '', status: 'Wishlist', appliedDate: new Date().toISOString().slice(0, 10), location: '', jobType: 'Full-time', jobUrl: '', contactEmail: '', notes: '' };

export default function ApplicationForm({ initial, onClose, onSave }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (initial) setForm({ ...empty, ...initial, appliedDate: initial.appliedDate ? new Date(initial.appliedDate).toISOString().slice(0, 10) : empty.appliedDate });
  }, [initial]);
  const change = e => setForm(current => ({ ...current, [e.target.name]: e.target.value }));
  async function submit(e) {
    e.preventDefault(); setError(''); setSaving(true);
    try { await onSave(form); onClose(); }
    catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="modal-head"><div><p className="eyebrow">APPLICATION DETAILS</p><h2 id="form-title">{initial ? 'Edit application' : 'Add an application'}</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={20}/></button></div>
      {error && <div className="alert">{error}</div>}
      <form onSubmit={submit} className="form-grid">
        <label>Company name *<input name="company" value={form.company} onChange={change} required maxLength="100" placeholder="e.g. Infosys"/></label>
        <label>Job role *<input name="role" value={form.role} onChange={change} required maxLength="100" placeholder="e.g. Java Developer"/></label>
        <label>Status<select name="status" value={form.status} onChange={change}>{['Wishlist','Applied','Interview','Offer','Rejected'].map(s => <option key={s}>{s}</option>)}</select></label>
        <label>Applied date<input type="date" name="appliedDate" value={form.appliedDate} onChange={change}/></label>
        <label>Location<input name="location" value={form.location} onChange={change} placeholder="e.g. Hyderabad"/></label>
        <label>Job type<select name="jobType" value={form.jobType} onChange={change}>{['Full-time','Part-time','Internship','Contract',''].map(s => <option key={s} value={s}>{s || 'Not specified'}</option>)}</select></label>
        <label className="full">Job posting URL<input type="url" name="jobUrl" value={form.jobUrl} onChange={change} placeholder="https://..."/></label>
        <label className="full">Contact email<input type="email" name="contactEmail" value={form.contactEmail} onChange={change} placeholder="recruiter@company.com"/></label>
        <label className="full">Notes<textarea name="notes" value={form.notes} onChange={change} rows="3" maxLength="2000" placeholder="Interview date, follow-up reminders, preparation notes..."/></label>
        <div className="form-actions full"><button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : initial ? 'Save changes' : 'Add application'}</button></div>
      </form>
    </section>
  </div>;
}
