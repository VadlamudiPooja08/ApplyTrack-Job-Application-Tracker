import { useState } from 'react';
import { Building2, MapPin, MoreHorizontal, Pencil, Trash2, ExternalLink } from 'lucide-react';

export default function ApplicationTable({ applications, onEdit, onDelete }) {
  const [menu, setMenu] = useState(null);
  if (!applications.length) return <div className="empty"><div className="empty-icon"><Building2 size={25}/></div><h3>No applications found</h3><p>Add your first job application or change your search filters.</p></div>;
  return <div className="table-wrap"><table><thead><tr><th>COMPANY & ROLE</th><th>DATE APPLIED</th><th>STATUS</th><th>JOB TYPE</th><th></th></tr></thead><tbody>
    {applications.map(app => <tr key={app._id}><td><div className="company-cell"><div className="company-avatar">{app.company?.[0]?.toUpperCase()}</div><div><strong>{app.company}</strong><span>{app.role}</span>{app.location && <small><MapPin size={11}/> {app.location}</small>}</div></div></td><td>{app.appliedDate ? new Date(app.appliedDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}</td><td><span className={`status status-${app.status.toLowerCase()}`}>{app.status}</span></td><td>{app.jobType || '—'}</td><td className="actions"><button className="icon-btn" aria-label="Application actions" onClick={() => setMenu(menu === app._id ? null : app._id)}><MoreHorizontal size={19}/></button>{menu === app._id && <div className="action-menu"><button onClick={() => { onEdit(app); setMenu(null); }}><Pencil size={14}/> Edit</button>{app.jobUrl && <a href={app.jobUrl} target="_blank" rel="noreferrer"><ExternalLink size={14}/> Open job</a>}<button className="danger-text" onClick={() => { onDelete(app); setMenu(null); }}><Trash2 size={14}/> Delete</button></div>}</td></tr>)}
  </tbody></table></div>;
}
