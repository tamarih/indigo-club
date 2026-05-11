import React, { useState } from 'react';
import { DIVES, SITES } from '../data';

function DiveForm({ dive, onSave, onCancel }) {
  const [form, setForm] = useState(dive || { name:'', date:'', time:'', site:'', max:12, basePrice:280, memberPrice:220, guestPrice:300, status:'open' });
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  return (
    <div className="card" style={{ borderColor: '#5DCAA5' }}>
      <div style={{ fontSize: 14, fontWeight: 500, color: '#0F6E56', marginBottom: 12 }}>
        <i className="ti ti-plus" /> {dive ? 'עריכת צלילה' : 'צלילה חדשה'}
      </div>
      <div className="form-grid">
        <div className="form-group full"><label className="lbl">שם הצלילה *</label><input value={form.name} onChange={e => set('name', e.target.value)} placeholder='צלילת בוקר — כורסי' /></div>
        <div className="form-group"><label className="lbl">תאריך</label><input type="date" value={form.date} onChange={e => set('date', e.target.value)} /></div>
        <div className="form-group"><label className="lbl">שעה</label><input type="time" value={form.time} onChange={e => set('time', e.target.value)} /></div>
        <div className="form-group"><label className="lbl">אתר</label>
          <select value={form.site} onChange={e => set('site', e.target.value)}>
            <option value="">בחר אתר</option>
            {SITES.filter(s => s.active).map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
          </select>
        </div>
        <div className="form-group"><label className="lbl">מקסימום משתתפים</label><input type="number" value={form.max} onChange={e => set('max', +e.target.value)} /></div>
        <div className="form-group"><label className="lbl">מחיר רגיל (₪)</label><input type="number" value={form.basePrice} onChange={e => set('basePrice', +e.target.value)} /></div>
        <div className="form-group"><label className="lbl">מחיר חבר (₪)</label><input type="number" value={form.memberPrice} onChange={e => set('memberPrice', +e.target.value)} /></div>
        <div className="form-group"><label className="lbl">מחיר אורח (₪)</label><input type="number" value={form.guestPrice} onChange={e => set('guestPrice', +e.target.value)} /></div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn btn-primary" onClick={() => { if (!form.name) return; onSave(form); }}>
          <i className="ti ti-device-floppy" /> שמור
        </button>
        <button className="btn-sm" onClick={onCancel}>ביטול</button>
      </div>
    </div>
  );
}

export function Dives({ role }) {
  const [dives, setDives] = useState(DIVES);
  const [editingId, setEditingId] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [nextId, setNextId] = useState(200);
  const canEdit = role !== 'viewer';

  const save = (form) => {
    if (editingId) {
      setDives(p => p.map(d => d.id === editingId ? { ...d, ...form } : d));
      setEditingId(null);
    } else {
      setDives(p => [...p, { ...form, id: 'dive-' + nextId, reg: 0 }]);
      setNextId(n => n + 1);
      setShowAdd(false);
    }
  };

  return (
    <div className="page">
      <h1 style={{ fontSize: 20, fontWeight: 500, marginBottom: '1.25rem' }}>ניהול צלילות</h1>
      {showAdd && <DiveForm onSave={save} onCancel={() => setShowAdd(false)} />}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 14, fontWeight: 500 }}><i className="ti ti-scuba-diving" style={{ color: '#0F6E56' }} /> צלילות</div>
          {canEdit && <button className="btn btn-primary" onClick={() => { setShowAdd(true); setEditingId(null); }}><i className="ti ti-plus" /> צלילה חדשה</button>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {dives.map(d => (
            <div key={d.id} style={{ border: '0.5px solid rgba(0,0,0,0.1)', borderRadius: 12, overflow: 'hidden' }}>
              {editingId === d.id
                ? <DiveForm dive={d} onSave={save} onCancel={() => setEditingId(null)} />
                : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{d.name}</div>
                      <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>{d.date} • {d.time} • {d.site}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                        <div style={{ width: 80, height: 5, background: '#f4f6f8', borderRadius: 999, overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${Math.round(d.reg / d.max * 100)}%`, background: d.status === 'full' ? '#E24B4A' : '#0F6E56', borderRadius: 999 }} />
                        </div>
                        <span style={{ fontSize: 12, color: '#6b7280' }}>{d.reg}/{d.max}</span>
                        <span className={`badge ${d.status === 'full' ? 'b-red' : 'b-green'}`}>{d.status === 'full' ? 'מלא' : 'פתוח'}</span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'left', flexShrink: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: '#0F6E56' }}>₪{d.basePrice}</div>
                      <div style={{ fontSize: 11, color: '#6b7280' }}>חבר ₪{d.memberPrice}</div>
                    </div>
                    {canEdit && (
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn-sm" onClick={() => { setEditingId(d.id); setShowAdd(false); }}><i className="ti ti-edit" /> ערוך</button>
                        <a href={`/register/${d.id}`} target="_blank" rel="noreferrer" className="btn-sm" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <i className="ti ti-external-link" /> טופס
                        </a>
                      </div>
                    )}
                  </div>
                )
              }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dives;
