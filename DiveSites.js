import React, { useState } from 'react';
import { REGISTRATIONS, DIVES } from '../data';

export default function Registrations({ role }) {
  const [regs, setRegs] = useState(REGISTRATIONS);
  const [search, setSearch] = useState('');
  const [filterDive, setFilterDive] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPay, setFilterPay] = useState('');

  const markPaid = (id) => {
    setRegs(prev => prev.map(r => r.id === id ? { ...r, pay: 'paid' } : r));
  };

  const filtered = regs.filter(r => {
    const q = search.toLowerCase();
    return (
      (!q || r.name.includes(q) || r.dive.includes(q)) &&
      (!filterDive || r.dive === filterDive) &&
      (!filterStatus || r.status === filterStatus) &&
      (!filterPay || r.pay === filterPay)
    );
  });

  const paid    = regs.filter(r => r.pay === 'paid').length;
  const pending = regs.filter(r => r.pay === 'pending').length;
  const revenue = regs.filter(r => r.pay === 'paid').reduce((s, r) => s + r.amount, 0);

  return (
    <div className="page">
      <h1 style={{ fontSize: 20, fontWeight: 500, marginBottom: '1.25rem' }}>הרשמות</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: '1.25rem' }}>
        {[
          { label: 'סה"כ', val: regs.length, color: '#1a1a1a' },
          { label: 'שילמו', val: paid, color: '#0F6E56' },
          { label: 'ממתינים', val: pending, color: '#BA7517' },
          { label: 'הכנסות', val: `₪${revenue.toLocaleString()}`, color: '#1a1a1a' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-lbl">{s.label}</div>
            <div className="stat-val" style={{ color: s.color }}>{s.val}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          <input
            type="text" placeholder="חיפוש לפי שם..." value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: 180 }}
          />
          <select value={filterDive} onChange={e => setFilterDive(e.target.value)} style={{ width: 'auto', fontSize: 12, padding: '5px 8px' }}>
            <option value="">כל הצלילות</option>
            {DIVES.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ width: 'auto', fontSize: 12, padding: '5px 8px' }}>
            <option value="">כל הסטטוסים</option>
            <option value="registered">נרשם</option>
            <option value="waitlist">המתנה</option>
            <option value="cancelled">בוטל</option>
          </select>
          <select value={filterPay} onChange={e => setFilterPay(e.target.value)} style={{ width: 'auto', fontSize: 12, padding: '5px 8px' }}>
            <option value="">כל התשלומים</option>
            <option value="paid">שולם</option>
            <option value="pending">ממתין</option>
          </select>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ tableLayout: 'auto' }}>
            <thead>
              <tr>
                <th>שם</th>
                <th>צלילה</th>
                <th>דרגה</th>
                <th>סטטוס</th>
                <th>תשלום</th>
                <th>אמצעי</th>
                <th>סכום</th>
                {role !== 'viewer' && <th></th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 30, height: 30, borderRadius: '50%', background: '#E1F5EE',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 500, color: '#085041', flexShrink: 0
                      }}>
                        {r.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                      </div>
                      {r.name}
                    </div>
                  </td>
                  <td style={{ color: '#6b7280', fontSize: 12 }}>{r.dive}</td>
                  <td><span className="badge b-blue">{r.level}</span></td>
                  <td>
                    {r.status === 'registered' && <span className="badge b-green">נרשם</span>}
                    {r.status === 'waitlist'   && <span className="badge b-amber">המתנה</span>}
                    {r.status === 'cancelled'  && <span className="badge b-gray">בוטל</span>}
                  </td>
                  <td>
                    {r.pay === 'paid'    && <span className="badge b-green">שולם</span>}
                    {r.pay === 'pending' && <span className="badge b-amber">ממתין</span>}
                  </td>
                  <td style={{ fontSize: 12, color: '#6b7280' }}>{r.method}</td>
                  <td style={{ fontWeight: 500, color: '#0F6E56' }}>₪{r.amount}</td>
                  {role !== 'viewer' && (
                    <td>
                      {r.pay === 'pending' && (
                        <button className="btn-sm" onClick={() => markPaid(r.id)}>
                          <i className="ti ti-check" /> סמן שולם
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
