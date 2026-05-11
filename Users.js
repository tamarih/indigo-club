import React, { useState } from 'react';

export default function Settings({ role }) {
  const [saved, setSaved] = useState(false);
  const [cfg, setCfg] = useState({
    clubName: 'אינדיגו מרכז צלילה וים', phone: '', email: 'info@indigo.co.il',
    bitLink: '', payboxLink: '', phonePayment: '',
    basePrice: 280, memberPrice: 220, guestPrice: 300,
  });
  const set = (k, v) => setCfg(p => ({ ...p, [k]: v }));

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  if (role !== 'admin') return (
    <div className="page">
      <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
        <i className="ti ti-lock" style={{ fontSize: 36, color: '#6b7280', display: 'block', marginBottom: 12 }} />
        <div style={{ fontSize: 15, color: '#6b7280' }}>גישה להגדרות מותרת למנהל ראשי בלבד</div>
      </div>
    </div>
  );

  return (
    <div className="page">
      <h1 style={{ fontSize: 20, fontWeight: 500, marginBottom: '1.25rem' }}>הגדרות</h1>

      <div className="card">
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          <i className="ti ti-building" style={{ color: '#0F6E56' }} /> פרטי המועדון
        </div>
        <div className="form-grid">
          <div className="form-group full"><label className="lbl">שם המועדון</label><input value={cfg.clubName} onChange={e => set('clubName', e.target.value)} /></div>
          <div className="form-group"><label className="lbl">טלפון</label><input value={cfg.phone} onChange={e => set('phone', e.target.value)} placeholder="050-0000000" /></div>
          <div className="form-group"><label className="lbl">דוא"ל</label><input type="email" value={cfg.email} onChange={e => set('email', e.target.value)} /></div>
        </div>
      </div>

      <div className="card">
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          <i className="ti ti-credit-card" style={{ color: '#0F6E56' }} /> קישורי תשלום
        </div>
        <div className="form-grid">
          <div className="form-group"><label className="lbl">קישור Bit</label><input value={cfg.bitLink} onChange={e => set('bitLink', e.target.value)} placeholder="https://bit.ly/..." /></div>
          <div className="form-group"><label className="lbl">קישור PayBox</label><input value={cfg.payboxLink} onChange={e => set('payboxLink', e.target.value)} placeholder="https://payboxapp.com/..." /></div>
          <div className="form-group"><label className="lbl">טלפון לתשלום מזומן</label><input value={cfg.phonePayment} onChange={e => set('phonePayment', e.target.value)} placeholder="050-0000000" /></div>
        </div>
      </div>

      <div className="card">
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          <i className="ti ti-currency-shekel" style={{ color: '#0F6E56' }} /> מחירי ברירת מחדל
        </div>
        <div className="form-grid">
          <div className="form-group"><label className="lbl">מחיר רגיל (₪)</label><input type="number" value={cfg.basePrice} onChange={e => set('basePrice', +e.target.value)} /></div>
          <div className="form-group"><label className="lbl">מחיר חבר מועדון (₪)</label><input type="number" value={cfg.memberPrice} onChange={e => set('memberPrice', +e.target.value)} /></div>
          <div className="form-group"><label className="lbl">מחיר אורח (₪)</label><input type="number" value={cfg.guestPrice} onChange={e => set('guestPrice', +e.target.value)} /></div>
        </div>
      </div>

      <button className="btn btn-primary" onClick={save}>
        <i className="ti ti-device-floppy" />
        {saved ? 'נשמר!' : 'שמור הגדרות'}
      </button>
    </div>
  );
}
