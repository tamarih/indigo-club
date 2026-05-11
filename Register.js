import React, { useState } from 'react';
import { USERS } from '../data';

export default function Users({ role }) {
  const [users, setUsers] = useState(USERS);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'viewer' });

  const setF = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const canEdit = role === 'admin';

  const addUser = () => {
    if (!form.name || !form.email) return;
    setUsers(p => [...p, { id: Date.now(), ...form, active: true }]);
    setForm({ name: '', email: '', role: 'viewer' });
    setShowAdd(false);
  };

  const changeRole = (id, r) => setUsers(p => p.map(u => u.id === id ? { ...u, role: r } : u));
  const toggleActive = (id) => setUsers(p => p.map(u => u.id === id ? { ...u, active: !u.active } : u));
  const del = (id) => setUsers(p => p.filter(u => u.id !== id));

  const roleBadge = (r) => {
    if (r === 'admin')   return <span className="badge b-red">מנהל ראשי</span>;
    if (r === 'manager') return <span className="badge b-blue">מנהל צלילות</span>;
    return <span className="badge b-gray">צופה</span>;
  };

  const avatarColors = ['av-teal', 'av-blue', 'av-coral'];

  return (
    <div className="page">
      <h1 style={{ fontSize: 20, fontWeight: 500, marginBottom: '1.25rem' }}>משתמשים והרשאות</h1>

      {showAdd && canEdit && (
        <div className="card" style={{ borderColor: '#5DCAA5' }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: '#0F6E56', marginBottom: 12 }}><i className="ti ti-user-plus" /> הוספת משתמש חדש</div>
          <div className="form-grid">
            <div className="form-group"><label className="lbl">שם מלא *</label><input value={form.name} onChange={e => setF('name', e.target.value)} placeholder="שם מלא" /></div>
            <div className="form-group"><label className="lbl">דוא"ל *</label><input type="email" value={form.email} onChange={e => setF('email', e.target.value)} placeholder="email@example.com" /></div>
            <div className="form-group full"><label className="lbl">הרשאה</label>
              <select value={form.role} onChange={e => setF('role', e.target.value)}>
                <option value="viewer">צופה בלבד — רואה הרשמות ותשלומים</option>
                <option value="manager">מנהל צלילות — עורך צלילות והרשמות</option>
                <option value="admin">מנהל ראשי — גישה מלאה</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-primary" onClick={addUser}><i className="ti ti-send" /> שלח הזמנה</button>
            <button className="btn-sm" onClick={() => setShowAdd(false)}>ביטול</button>
          </div>
        </div>
      )}

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 14, fontWeight: 500 }}><i className="ti ti-users" style={{ color: '#0F6E56' }} /> משתמשים</div>
          {canEdit && <button className="btn btn-primary" onClick={() => setShowAdd(true)}><i className="ti ti-user-plus" /> הוסף משתמש</button>}
        </div>

        <div style={{ background: '#E1F5EE', border: '0.5px solid #5DCAA5', borderRadius: 8, padding: '10px 14px', marginBottom: 14, fontSize: 13, color: '#085041' }}>
          <strong>רמות הרשאה: </strong>
          <span style={{ marginRight: 10 }}><span className="badge b-red">מנהל ראשי</span> — גישה מלאה כולל הגדרות ומשתמשים</span>
          <span style={{ marginRight: 10 }}><span className="badge b-blue">מנהל צלילות</span> — צלילות והרשמות</span>
          <span><span className="badge b-gray">צופה</span> — קריאה בלבד</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {users.map((u, i) => (
            <div key={u.id} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
              border: '0.5px solid rgba(0,0,0,0.1)', borderRadius: 12,
              opacity: u.active ? 1 : 0.55
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: '50%', flexShrink: 0,
                background: i % 3 === 0 ? '#E1F5EE' : i % 3 === 1 ? '#E6F1FB' : '#FAECE7',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 500,
                color: i % 3 === 0 ? '#085041' : i % 3 === 1 ? '#0C447C' : '#712B13',
              }}>
                {u.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{u.name}</div>
                <div style={{ fontSize: 12, color: '#6b7280' }}>{u.email}</div>
              </div>
              <div>{roleBadge(u.role)}</div>
              {canEdit && (
                <>
                  <select
                    value={u.role} onChange={e => changeRole(u.id, e.target.value)}
                    style={{ fontSize: 12, padding: '4px 8px', width: 'auto' }}
                  >
                    <option value="viewer">צופה</option>
                    <option value="manager">מנהל</option>
                    <option value="admin">ראשי</option>
                  </select>
                  <button className="btn-sm" onClick={() => toggleActive(u.id)}>
                    <i className={`ti ${u.active ? 'ti-eye-off' : 'ti-eye'}`} />
                    {u.active ? 'השבת' : 'הפעל'}
                  </button>
                  <button className="btn-sm btn-danger" onClick={() => del(u.id)}>
                    <i className="ti ti-trash" />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
