*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --teal: #0F6E56;
  --teal-light: #E1F5EE;
  --teal-mid: #5DCAA5;
  --teal-dark: #085041;
  --amber: #BA7517;
  --amber-light: #FAEEDA;
  --red: #E24B4A;
  --red-light: #FCEBEB;
  --blue: #185FA5;
  --blue-light: #E6F1FB;
  --bg: #f4f6f8;
  --card: #ffffff;
  --border: rgba(0,0,0,0.1);
  --text: #1a1a1a;
  --text-muted: #6b7280;
  --radius: 12px;
  --radius-sm: 8px;
}

body { font-family: 'Heebo', sans-serif; direction: rtl; background: var(--bg); color: var(--text); }

input, select, textarea, button { font-family: 'Heebo', sans-serif; }

.card {
  background: var(--card);
  border: 0.5px solid var(--border);
  border-radius: var(--radius);
  padding: 1.25rem;
  margin-bottom: 1rem;
}

.badge {
  display: inline-flex; align-items: center; gap: 3px;
  font-size: 11px; padding: 2px 9px; border-radius: 999px; font-weight: 500;
}
.b-green { background: #E1F5EE; color: #085041; }
.b-blue  { background: #E6F1FB; color: #0C447C; }
.b-amber { background: #FAEEDA; color: #633806; }
.b-red   { background: #FCEBEB; color: #791F1F; }
.b-gray  { background: #f1efe8; color: #5f5e5a; }
.b-coral { background: #FAECE7; color: #712B13; }

.btn {
  padding: 9px 16px; border-radius: var(--radius-sm); font-size: 13px; font-weight: 500;
  cursor: pointer; border: none; display: inline-flex; align-items: center; gap: 6px; transition: all .15s;
}
.btn-primary { background: var(--teal); color: #fff; }
.btn-primary:hover { background: var(--teal-dark); }
.btn-primary:disabled { background: #ccc; cursor: not-allowed; }
.btn-outline { background: transparent; color: var(--text); border: 0.5px solid var(--border); }
.btn-outline:hover { background: var(--bg); }
.btn-sm {
  padding: 5px 10px; font-size: 12px; border: 0.5px solid var(--border);
  background: transparent; color: var(--text-muted); border-radius: var(--radius-sm);
  cursor: pointer; display: inline-flex; align-items: center; gap: 4px;
}
.btn-sm:hover { background: var(--bg); }
.btn-danger { background: #FCEBEB; color: #791F1F; border: 0.5px solid #F09595; }

.form-group { display: flex; flex-direction: column; gap: 5px; margin-bottom: 12px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.form-grid .full { grid-column: 1 / -1; }
label.lbl { font-size: 12px; color: var(--text-muted); }

input[type=text], input[type=email], input[type=tel],
input[type=date], input[type=number], input[type=time],
select, textarea {
  width: 100%; padding: 8px 10px;
  border: 0.5px solid var(--border); border-radius: var(--radius-sm);
  font-size: 13px; background: #fff; color: var(--text);
}
input:focus, select:focus, textarea:focus { outline: none; border-color: var(--teal); }
textarea { resize: vertical; min-height: 60px; }

table { width: 100%; border-collapse: collapse; font-size: 13px; table-layout: fixed; }
th { text-align: right; padding: 8px 10px; color: var(--text-muted); border-bottom: 0.5px solid var(--border); font-weight: 400; }
td { padding: 9px 10px; border-bottom: 0.5px solid var(--border); color: var(--text); vertical-align: middle; }
tr:last-child td { border-bottom: none; }
tr:hover td { background: var(--bg); }

.stat-card { background: var(--bg); border-radius: var(--radius-sm); padding: 12px 14px; }
.stat-lbl { font-size: 12px; color: var(--text-muted); margin-bottom: 4px; }
.stat-val { font-size: 22px; font-weight: 500; }

.page { max-width: 900px; margin: 0 auto; padding: 1.5rem 1rem; }
