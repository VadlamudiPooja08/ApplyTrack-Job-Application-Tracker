import { BriefcaseBusiness, Send, CalendarCheck, Trophy } from 'lucide-react';
const cards = [
  { key: 'total', label: 'Total applications', icon: BriefcaseBusiness, tone: 'violet' },
  { key: 'Applied', label: 'Applied', icon: Send, tone: 'blue' },
  { key: 'Interview', label: 'Interviews', icon: CalendarCheck, tone: 'orange' },
  { key: 'Offer', label: 'Offers', icon: Trophy, tone: 'green' }
];
export default function Stats({ stats }) {
  return <div className="stats-grid">{cards.map(({ key, label, icon: Icon, tone }) => <article className="stat-card" key={key}><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div><p>{label}</p><strong>{stats[key] || 0}</strong></div></article>)}</div>;
}
