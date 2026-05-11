export const SITES = [
  { id: 1, name: 'מערות ראש הנקרה', desc: 'מערות ים מרהיבות עם תעלות וקשתות מחוצבות בניר לבן', type: 'מערה', level: 'ביוני', emoji: '🦑', depth: '5-15', active: true },
  { id: 2, name: 'הצוללת שירה', desc: 'צלילה היסטורית מרתקת בעומק הים', type: 'צוללת', level: 'מתקדם', emoji: '🤿', depth: '18-28', active: true },
  { id: 3, name: 'קניון אכזיב', desc: 'קניון אכזיב. מצוק תת-ימי עשיר בחיים', type: 'קניון', level: 'ביוני', emoji: '🪸', depth: '8-22', active: true },
  { id: 4, name: 'הסטי"ל אח"י כידון', desc: 'אח"י כידון. אתר הנצחה תת-ימי מרגש', type: 'ספינה טרופה', level: 'מתחילים', emoji: '⚓', depth: '28-33', active: true },
  { id: 5, name: 'צלילת רענון', desc: 'לצוללים שלא צללו בשנתיים האחרונות', type: 'אחר', level: 'מתחילים', emoji: '🌊', depth: '5-10', active: true },
  { id: 6, name: 'קניון העוגנים', desc: 'קניון עוגנים עתיקים מתקופות היסטוריות', type: 'קניון', level: 'מתחילים', emoji: '🪸', depth: '10-20', active: true },
  { id: 7, name: 'הגוררת איתנה', desc: 'טרופה קטנה ושלמה בעומק', type: 'ספינה טרופה', level: 'ביוני', emoji: '⚓', depth: '22-30', active: true },
  { id: 8, name: 'מערות שבי ציון', desc: 'מערות ים נסתרות עם אורות מדהימים ועולם ים עשיר', type: 'מערה', level: 'מתחילים', emoji: '🦑', depth: '4-12', active: true },
  { id: 9, name: 'קניון עכו', desc: 'קניון עשיר בחיים תיכוניים ליד העיר העתיקה', type: 'קניון', level: 'מתחילים', emoji: '🪸', depth: '6-18', active: true },
  { id: 10, name: 'אונייה המלט', desc: 'אוניה גדולה עם שוניות עשירות ומגוון ביולוגי', type: 'ספינה טרופה', level: 'מתקדם', emoji: '⚓', depth: '25-35', active: true },
  { id: 11, name: 'הדברה הגדולה', desc: 'חוויית צלילה מרשימה לצוללים מתקדמים', type: 'ספינה טרופה', level: 'מתקדם', emoji: '⚓', depth: '30-40', active: false },
  { id: 12, name: 'הספינה התורכית', desc: 'אתר עתידי עם סיפור היסטורי', type: 'ספינה טרופה', level: 'ביוני', emoji: '⚓', depth: '15-25', active: true },
];

export const DIVES = [
  { id: 'dive-1', name: 'צלילת בוקר — כורסי', date: '2025-06-20', time: '07:00', site: 'כורסי', max: 12, reg: 8,  basePrice: 280, memberPrice: 220, guestPrice: 300, status: 'open' },
  { id: 'dive-2', name: 'צלילת ערב — אכזיב',  date: '2025-06-22', time: '16:30', site: 'אכזיב', max: 10, reg: 10, basePrice: 300, memberPrice: 240, guestPrice: 350, status: 'full' },
  { id: 'dive-3', name: 'כורסי — ערב',         date: '2025-06-25', time: '17:00', site: 'כורסי', max: 12, reg: 5,  basePrice: 280, memberPrice: 220, guestPrice: 300, status: 'open' },
  { id: 'dive-4', name: 'אכזיב — בוקר',        date: '2025-06-28', time: '07:30', site: 'אכזיב', max: 8,  reg: 3,  basePrice: 220, memberPrice: 180, guestPrice: 260, status: 'open' },
];

export const REGISTRATIONS = [
  { id: 1, name: 'ישראל ישראלי',  dive: 'צלילת בוקר — כורסי', diveId: 'dive-1', date: '20/06', level: 'AOW',    status: 'registered', pay: 'paid',    method: 'Bit',    amount: 280 },
  { id: 2, name: 'מיכל כהן',      dive: 'צלילת ערב — אכזיב',  diveId: 'dive-2', date: '22/06', level: 'OW',     status: 'registered', pay: 'pending', method: 'PayBox', amount: 300 },
  { id: 3, name: 'דני לוי',       dive: 'צלילת בוקר — כורסי', diveId: 'dive-1', date: '20/06', level: 'Rescue', status: 'registered', pay: 'paid',    method: 'מזומן',  amount: 220 },
  { id: 4, name: 'שרה גולדברג',   dive: 'כורסי — ערב',        diveId: 'dive-3', date: '25/06', level: 'DM',     status: 'waitlist',   pay: 'pending', method: 'Bit',    amount: 280 },
  { id: 5, name: 'יוסי אברהם',    dive: 'צלילת בוקר — כורסי', diveId: 'dive-1', date: '20/06', level: 'OW',     status: 'registered', pay: 'pending', method: 'מזומן',  amount: 280 },
  { id: 6, name: 'נועה שמיר',     dive: 'אכזיב — בוקר',       diveId: 'dive-4', date: '28/06', level: 'AOW',    status: 'registered', pay: 'paid',    method: 'Bit',    amount: 220 },
  { id: 7, name: 'אמיר פרץ',      dive: 'כורסי — ערב',        diveId: 'dive-3', date: '25/06', level: 'OW',     status: 'cancelled',  pay: 'pending', method: 'PayBox', amount: 300 },
];

export const USERS = [
  { id: 1, name: 'רונית שחר',  email: 'ronit@indigo.co.il', role: 'admin',   active: true  },
  { id: 2, name: 'גיל מזרחי',  email: 'gil@indigo.co.il',   role: 'manager', active: true  },
  { id: 3, name: 'ליאת נחום',  email: 'liat@gmail.com',     role: 'viewer',  active: true  },
  { id: 4, name: 'עמית ברק',   email: 'amit@dive.co.il',    role: 'manager', active: false },
];
