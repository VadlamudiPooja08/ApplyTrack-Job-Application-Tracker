import { useCallback, useEffect, useMemo, useState } from 'react';
import { Plus, Search, BriefcaseBusiness, RefreshCw, Filter, Target, Bell, ChevronDown } from 'lucide-react';
import { api } from './services/api.js';
import Stats from './components/Stats.jsx';
import ApplicationTable from './components/ApplicationTable.jsx';
import ApplicationForm from './components/ApplicationForm.jsx';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const refresh = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [list, summary] = await Promise.all([api.list(search, status), api.stats()]);
      setApplications(list.applications); setStats(summary);
    } catch (err) { setError(`${err.message} Check that the backend and MongoDB are running.`); }
    finally { setLoading(false); }
  }, [search, status]);
  useEffect(() => { const timer = setTimeout(refresh, 250); return () => clearTimeout(timer); }, [refresh]);
  const recentCount = useMemo(() => applications.filter(a => a.appliedDate && (Date.now() - new Date(a.appliedDate)) < 7 * 86400000).length, [applications]);
  async function save(payload) {
    if (editing) await api.update(editing._id, payload); else await api.create(payload);
    setEditing(null); await refresh();
  }
  async function remove(app) {
    if (!window.confirm(`Delete the ${app.role} application at ${app.company}?`)) return;
    try { await api.remove(app._id); await refresh(); } catch (err) { setError(err.message); }
  }
  function openEdit(app) { setEditing(app); setFormOpen(true); }
  function closeForm() { setFormOpen(false); setEditing(null); }
  return <div className="app-shell">
    <aside className="sidebar"><div className="brand"><div className="brand-mark"><BriefcaseBusiness size={20}/></div><span>Apply<span className="brand-light">Track</span></span></div><div className="side-label">WORKSPACE</div><div className="nav-item active"><Target size={17}/> Overview</div><div className="side-note"><div className="note-icon"><Bell size={16}/></div><strong>Stay organised</strong><p>Keep every opportunity and follow-up in one place.</p></div><div className="sidebar-footer"><div className="profile-avatar">P</div><div><strong>My workspace</strong><span>Job seeker</span></div><ChevronDown size={15}/></div></aside>
    <main className="main"><header className="topbar"><div><p className="eyebrow">YOUR CAREER WORKSPACE</p><h1>Job applications</h1></div><button className="btn btn-primary" onClick={() => { setEditing(null); setFormOpen(true); }}><Plus size={17}/> Add application</button></header>
      <section className="welcome"><div><span className="welcome-tag">YOUR NEXT OPPORTUNITY STARTS HERE</span><h2>Make your job search <em>count.</em></h2><p>Track your progress, stay on top of interviews, and move closer to your next role.</p></div><div className="welcome-art"><div className="art-circle"><BriefcaseBusiness size={48}/></div><div className="art-dot dot-one"/><div className="art-dot dot-two"/></div></section>
      <Stats stats={stats}/>
      <section className="section-head"><div><h2>All applications</h2><p>{stats.total || 0} opportunities tracked · {recentCount} shown in the last 7 days</p></div><button className="icon-btn refresh" onClick={refresh} title="Refresh"><RefreshCw size={17}/></button></section>
      <section className="toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company, role or location..."/></div><div className="filter-box"><Filter size={16}/><select value={status} onChange={e => setStatus(e.target.value)}><option value="">All statuses</option>{['Wishlist','Applied','Interview','Offer','Rejected'].map(s => <option key={s}>{s}</option>)}</select></div></section>
      {error && <div className="alert page-alert">{error}<button onClick={refresh}>Retry</button></div>}
      <section className="applications-panel">{loading ? <div className="loading"><span className="spinner"/> Loading applications...</div> : <ApplicationTable applications={applications} onEdit={openEdit} onDelete={remove}/>}</section>
      <footer className="footer">ApplyTrack <span>·</span> A simple way to organise your career journey</footer>
    </main>
    {formOpen && <ApplicationForm initial={editing} onClose={closeForm} onSave={save}/>}
  </div>;
}
