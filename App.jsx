import { useState, useEffect, useRef } from "react";

// ── Palette & Theme ─────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --navy:   #0B1120;
  --navy2:  #131C2E;
  --navy3:  #1A2540;
  --blue:   #2563EB;
  --blue2:  #3B82F6;
  --cyan:   #06B6D4;
  --gold:   #F59E0B;
  --red:    #EF4444;
  --green:  #10B981;
  --muted:  #64748B;
  --line:   rgba(255,255,255,0.07);
  --text:   #E2E8F0;
  --text2:  #94A3B8;
  --card:   rgba(255,255,255,0.04);
  --card2:  rgba(255,255,255,0.07);
  --radius: 14px;
  --font-head: 'Syne', sans-serif;
  --font-body: 'DM Sans', sans-serif;
}

body { background: var(--navy); color: var(--text); font-family: var(--font-body); font-size: 15px; line-height: 1.6; min-height: 100vh; }

/* scrollbar */
::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: var(--navy2); } ::-webkit-scrollbar-thumb { background: var(--navy3); border-radius: 3px; }

/* Typography */
h1,h2,h3,h4 { font-family: var(--font-head); }
h1 { font-size: clamp(2rem,5vw,3.2rem); font-weight: 800; line-height: 1.1; }
h2 { font-size: clamp(1.4rem,3vw,2rem); font-weight: 700; }
h3 { font-size: 1.1rem; font-weight: 600; }

/* Inputs */
input, select, textarea {
  background: var(--card2); border: 1px solid var(--line); color: var(--text);
  border-radius: 10px; padding: 10px 14px; font-family: var(--font-body); font-size: 14px;
  width: 100%; outline: none; transition: border .2s;
}
input:focus, select:focus { border-color: var(--blue2); }
input::placeholder { color: var(--muted); }
select option { background: var(--navy2); color: var(--text); }

/* Buttons */
.btn { display: inline-flex; align-items: center; gap: 6px; padding: 10px 20px; border-radius: 10px; font-family: var(--font-head); font-weight: 600; font-size: 14px; cursor: pointer; border: none; transition: all .18s; }
.btn-primary { background: var(--blue); color: #fff; }
.btn-primary:hover { background: var(--blue2); transform: translateY(-1px); }
.btn-secondary { background: var(--card2); color: var(--text); border: 1px solid var(--line); }
.btn-secondary:hover { background: var(--navy3); }
.btn-gold { background: var(--gold); color: var(--navy); }
.btn-gold:hover { background: #FBBF24; transform: translateY(-1px); }
.btn-danger { background: rgba(239,68,68,.15); color: var(--red); border: 1px solid rgba(239,68,68,.2); }
.btn-danger:hover { background: rgba(239,68,68,.25); }
.btn-green { background: var(--green); color: var(--navy); }
.btn-sm { padding: 6px 14px; font-size: 12px; }

/* Cards */
.card { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px; }
.card-hover { transition: border .2s, transform .2s; }
.card-hover:hover { border-color: rgba(59,130,246,.35); transform: translateY(-2px); }

/* Badges */
.badge { display: inline-block; padding: 3px 10px; border-radius: 99px; font-size: 11px; font-weight: 600; }
.badge-blue { background: rgba(37,99,235,.2); color: var(--blue2); }
.badge-green { background: rgba(16,185,129,.15); color: var(--green); }
.badge-gold { background: rgba(245,158,11,.15); color: var(--gold); }
.badge-red { background: rgba(239,68,68,.15); color: var(--red); }
.badge-cyan { background: rgba(6,182,212,.15); color: var(--cyan); }

/* Misc */
.divider { border: none; border-top: 1px solid var(--line); margin: 18px 0; }
.muted { color: var(--text2); }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
.grid-4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; }
@media(max-width:700px) { .grid-2,.grid-3,.grid-4 { grid-template-columns: 1fr; } }

/* Nav */
.nav { position: sticky; top: 0; z-index: 100; background: rgba(11,17,32,.85); backdrop-filter: blur(16px); border-bottom: 1px solid var(--line); }
.nav-inner { max-width: 1200px; margin: 0 auto; padding: 0 24px; display: flex; align-items: center; gap: 24px; height: 62px; }
.nav-logo { font-family: var(--font-head); font-weight: 800; font-size: 1.3rem; color: var(--text); display: flex; align-items: center; gap: 8px; cursor: pointer; }
.nav-logo span { color: var(--blue2); }
.nav-tabs { display: flex; gap: 4px; margin-left: auto; }
.nav-tab { padding: 7px 14px; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: pointer; color: var(--text2); transition: all .15s; border: none; background: transparent; font-family: var(--font-body); }
.nav-tab.active, .nav-tab:hover { background: var(--card2); color: var(--text); }
.nav-user { display: flex; align-items: center; gap: 8px; margin-left: 12px; }
.avatar { width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg,var(--blue),var(--cyan)); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; cursor: pointer; }

/* Hero */
.hero { max-width: 1200px; margin: 0 auto; padding: 64px 24px 40px; }
.hero-tag { display: inline-flex; align-items: center; gap: 6px; background: rgba(37,99,235,.12); border: 1px solid rgba(37,99,235,.25); color: var(--blue2); border-radius: 99px; padding: 5px 14px; font-size: 12px; font-weight: 600; margin-bottom: 20px; }
.hero-tag::before { content: '●'; font-size: 8px; animation: pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }

/* Search box */
.search-box { background: var(--navy2); border: 1px solid var(--line); border-radius: 18px; padding: 24px; margin-top: 32px; }
.search-tabs { display: flex; gap: 8px; margin-bottom: 20px; }
.search-tab { padding: 8px 20px; border-radius: 99px; font-size: 13px; font-weight: 600; cursor: pointer; font-family: var(--font-head); border: 1px solid var(--line); background: transparent; color: var(--text2); transition: all .15s; }
.search-tab.active { background: var(--blue); border-color: var(--blue); color: #fff; }
.search-fields { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr auto; gap: 12px; align-items: end; }
@media(max-width:900px) { .search-fields { grid-template-columns: 1fr 1fr; } }
.field-label { font-size: 11px; font-weight: 600; color: var(--text2); text-transform: uppercase; letter-spacing: .06em; margin-bottom: 6px; }

/* Results */
.result-card { background: var(--navy2); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px; display: flex; align-items: center; gap: 20px; margin-bottom: 12px; transition: border .2s; }
.result-card:hover { border-color: rgba(59,130,246,.35); }
.route-time { font-family: var(--font-head); font-size: 1.5rem; font-weight: 700; }
.route-city { font-size: 11px; color: var(--text2); }
.route-line { flex: 1; display: flex; align-items: center; gap: 8px; }
.route-dash { flex: 1; border-top: 2px dashed rgba(255,255,255,.12); }
.route-dur { font-size: 12px; color: var(--cyan); background: rgba(6,182,212,.1); padding: 3px 10px; border-radius: 99px; white-space: nowrap; }
.price-tag { font-family: var(--font-head); font-size: 1.4rem; font-weight: 800; color: var(--gold); }

/* Seat map */
.seat-grid { display: grid; gap: 6px; }
.seat { width: 38px; height: 38px; border-radius: 8px; border: 1.5px solid var(--line); font-size: 11px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all .15s; font-family: var(--font-head); }
.seat.available { background: rgba(16,185,129,.1); border-color: rgba(16,185,129,.3); color: var(--green); }
.seat.available:hover { background: rgba(16,185,129,.25); transform: scale(1.08); }
.seat.booked { background: rgba(239,68,68,.1); border-color: rgba(239,68,68,.2); color: var(--red); cursor: not-allowed; }
.seat.selected { background: var(--blue); border-color: var(--blue2); color: #fff; transform: scale(1.08); }
.seat.premium { background: rgba(245,158,11,.1); border-color: rgba(245,158,11,.3); color: var(--gold); }
.seat.premium.selected { background: var(--gold); color: var(--navy); }

/* Booking steps */
.steps { display: flex; gap: 0; margin-bottom: 28px; }
.step-item { flex: 1; display: flex; align-items: center; gap: 0; }
.step-dot { width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; font-family: var(--font-head); border: 2px solid var(--line); color: var(--muted); background: var(--navy2); flex-shrink: 0; transition: all .3s; }
.step-dot.active { border-color: var(--blue); color: var(--blue2); background: rgba(37,99,235,.15); }
.step-dot.done { border-color: var(--green); background: var(--green); color: #fff; }
.step-label { font-size: 11px; color: var(--text2); margin-left: 8px; font-weight: 500; white-space: nowrap; }
.step-line { flex: 1; height: 2px; background: var(--line); margin: 0 6px; }
.step-line.done { background: var(--green); }

/* Payment */
.payment-card-visual { background: linear-gradient(135deg,#1e3a5f,#0b1120); border: 1px solid rgba(59,130,246,.2); border-radius: 16px; padding: 24px; position: relative; overflow: hidden; }
.payment-card-visual::before { content: ''; position: absolute; top: -40px; right: -40px; width: 120px; height: 120px; background: radial-gradient(circle,rgba(37,99,235,.3),transparent 70%); border-radius: 50%; }

/* Admin */
.admin-sidebar { width: 220px; background: var(--navy2); border-right: 1px solid var(--line); padding: 20px 0; min-height: calc(100vh - 62px); position: sticky; top: 62px; flex-shrink: 0; }
.admin-nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 20px; cursor: pointer; font-size: 13px; font-weight: 500; color: var(--text2); transition: all .15s; border-left: 3px solid transparent; }
.admin-nav-item.active { color: var(--text); background: rgba(255,255,255,.05); border-left-color: var(--blue2); }
.admin-nav-item:hover { color: var(--text); background: rgba(255,255,255,.03); }
.admin-layout { display: flex; }
.admin-content { flex: 1; padding: 28px; min-width: 0; }

/* Table */
.table-wrap { overflow-x: auto; border-radius: var(--radius); border: 1px solid var(--line); }
table { width: 100%; border-collapse: collapse; }
th { background: var(--navy3); padding: 11px 16px; text-align: left; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--text2); }
td { padding: 12px 16px; border-top: 1px solid var(--line); font-size: 13px; }
tr:hover td { background: rgba(255,255,255,.02); }

/* Modal */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.7); backdrop-filter: blur(6px); z-index: 999; display: flex; align-items: center; justify-content: center; padding: 20px; animation: fadeIn .2s; }
@keyframes fadeIn { from{opacity:0} to{opacity:1} }
.modal { background: var(--navy2); border: 1px solid var(--line); border-radius: 18px; padding: 28px; max-width: 500px; width: 100%; max-height: 90vh; overflow-y: auto; animation: slideUp .2s; }
@keyframes slideUp { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }

/* Ticket */
.ticket { background: var(--navy2); border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
.ticket-header { background: linear-gradient(135deg,var(--blue),#1D4ED8); padding: 20px; }
.ticket-body { padding: 20px; }
.ticket-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--line); }
.ticket-row:last-child { border-bottom: none; }
.qr-placeholder { width: 80px; height: 80px; background: #fff; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: var(--navy); font-size: 10px; font-weight: 700; text-align: center; }

/* Stats */
.stat-card { background: var(--navy2); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px; }
.stat-num { font-family: var(--font-head); font-size: 2rem; font-weight: 800; }
.stat-change { font-size: 12px; }

/* Rating stars */
.stars { display: flex; gap: 3px; }
.star { font-size: 16px; cursor: pointer; transition: transform .1s; }
.star:hover { transform: scale(1.2); }

/* Notification */
.toast { position: fixed; bottom: 24px; right: 24px; background: var(--navy3); border: 1px solid var(--line); border-radius: 12px; padding: 14px 20px; font-size: 13px; z-index: 9999; display: flex; align-items: center; gap: 10px; animation: slideUp .2s; min-width: 260px; }

/* Animations */
@keyframes shimmer { 0%{background-position:-200%} 100%{background-position:200%} }
.loading-bar { background: linear-gradient(90deg,var(--navy3) 25%,var(--navy2) 50%,var(--navy3) 75%); background-size: 200%; animation: shimmer 1.5s infinite; border-radius: 6px; }

/* Progress bar */
.progress { height: 4px; background: var(--navy3); border-radius: 99px; overflow: hidden; }
.progress-fill { height: 100%; background: linear-gradient(90deg,var(--blue),var(--cyan)); border-radius: 99px; transition: width .5s; }

/* Train/Bus icon lines */
.transport-icon { width: 44px; height: 44px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }

/* Map placeholder */
.map-placeholder { background: var(--navy3); border-radius: var(--radius); height: 200px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--line); flex-direction: column; gap: 8px; color: var(--text2); font-size: 13px; }

/* AI suggestion */
.ai-card { background: linear-gradient(135deg,rgba(37,99,235,.08),rgba(6,182,212,.06)); border: 1px solid rgba(37,99,235,.2); border-radius: var(--radius); padding: 16px; display: flex; gap: 12px; align-items: flex-start; }
.ai-icon { width: 36px; height: 36px; border-radius: 8px; background: linear-gradient(135deg,var(--blue),var(--cyan)); display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }

/* Auth */
.auth-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; background: radial-gradient(ellipse at top,rgba(37,99,235,.12) 0%,transparent 60%); }
.auth-card { background: var(--navy2); border: 1px solid var(--line); border-radius: 20px; padding: 36px; max-width: 420px; width: 100%; }

/* Print */
@media print {
  body * { visibility: hidden; }
  .ticket, .ticket * { visibility: visible; color: #000 !important; }
  .ticket { position: absolute; left: 0; top: 0; width: 100%; border: solid 1px #ccc !important; background: #fff !important; margin: 0; padding: 0; box-shadow: none; }
  .ticket-header { background: #f8f9fa !important; border-bottom: 2px solid #ccc; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ticket-row { border-bottom: 1px solid #eee; }
  button, .nav, .admin-sidebar, .toast { display: none !important; }
}
`;

// ── Mock Data ────────────────────────────────────────────────────────────────
const CITIES = ["Mumbai","Delhi","Bengaluru","Chennai","Hyderabad","Kolkata","Pune","Ahmedabad","Jaipur","Lucknow","Nagpur","Surat","Kochi","Chandigarh","Bhopal"];

const generateRoutes = (type, from, to, date) => {
  const operators = type === "bus"
    ? ["VRL Travels","SRS Travels","Orange Travels","IntrCity","RedBus Partner"]
    : ["Rajdhani Express","Shatabdi Express","Duronto","Vande Bharat","Tejas Express"];
  const base = type === "bus" ? 450 : 780;
  return Array.from({length: 6}, (_,i) => ({
    id: `${type}-${i}`,
    type,
    operator: operators[i % operators.length],
    from, to, date,
    departure: `${(6+i*2).toString().padStart(2,"0")}:${i%2===0?"00":"30"}`,
    arrival: `${(12+i*2).toString().padStart(2,"0")}:${i%2===0?"30":"00"}`,
    duration: `${6+i}h ${i*10}m`,
    price: base + i*120 + Math.floor(Math.random()*100),
    seats: 20 + Math.floor(Math.random()*30),
    rating: (3.8 + Math.random()*1.2).toFixed(1),
    amenities: type === "bus"
      ? ["AC","WiFi","USB Charging","Blanket"].slice(0, 2+i%3)
      : ["AC","Pantry","WiFi","Bedroll","Bio Toilet"].slice(0, 2+i%3),
    classes: type === "train" ? ["Sleeper","3A","2A","1A"] : null,
    number: type === "train" ? `${12000+i*111}` : null,
  }));
};

const BOOKINGS = [
  { id:"BK001", user:"Rahul Sharma", route:"Mumbai → Delhi", type:"train", date:"2025-06-15", seats:"B1-23", status:"confirmed", amount:1240, pnr:"PNR8823441" },
  { id:"BK002", user:"Priya Nair", route:"Bengaluru → Chennai", type:"bus", date:"2025-06-18", seats:"12,13", status:"confirmed", amount:680, pnr:"PNR9912230" },
  { id:"BK003", user:"Arjun Mehta", route:"Delhi → Jaipur", type:"bus", date:"2025-06-20", seats:"5", status:"cancelled", amount:390, pnr:"PNR7742100" },
  { id:"BK004", user:"Sneha Reddy", route:"Hyderabad → Pune", type:"train", date:"2025-06-22", seats:"C2-14,15", status:"pending", amount:1560, pnr:"PNR6631009" },
];

const REVIEWS = [
  { user:"Ananya K.", rating:5, text:"Seamless booking experience! The seat selection UI is brilliant.", route:"Mumbai → Pune", date:"2025-06-01" },
  { user:"Vikram S.", rating:4, text:"Good service, trains were on time. App was very responsive.", route:"Delhi → Agra", date:"2025-05-28" },
  { user:"Meera T.", rating:5, text:"Love the e-ticket feature. Everything paperless and smooth.", route:"Chennai → Bengaluru", date:"2025-05-25" },
];

const AI_SUGGESTIONS = [
  { title:"Best value route", desc:"Book Mumbai→Pune bus on weekdays — 40% cheaper than weekends. Next best slot: Tuesday 6am.", savings:"Save ₹180" },
  { title:"Price alert", desc:"Delhi→Jaipur train fares drop 25% if booked 7+ days in advance. Current window open.", savings:"Save ₹310" },
  { title:"Alternative route", desc:"Try Mumbai→Nashik→Pune (bus+train combo) — arrives 45 min earlier at same cost.", savings:"Save 45 min" },
];

// ── Utility Components ───────────────────────────────────────────────────────
const Toast = ({ msg, onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, []);
  return (
    <div className="toast">
      <span style={{fontSize:18}}>✅</span>
      <span>{msg}</span>
      <button onClick={onClose} style={{marginLeft:"auto",background:"none",border:"none",color:"var(--text2)",cursor:"pointer",fontSize:18}}>×</button>
    </div>
  );
};

const Stars = ({ value, onChange }) => (
  <div className="stars">
    {[1,2,3,4,5].map(n => (
      <span key={n} className="star" style={{color: n<=value?"var(--gold)":"var(--line)"}} onClick={()=>onChange&&onChange(n)}>★</span>
    ))}
  </div>
);

const Badge = ({ children, type="blue" }) => <span className={`badge badge-${type}`}>{children}</span>;

const StatCard = ({ icon, label, value, change, color="#3B82F6" }) => (
  <div className="stat-card">
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
      <span style={{fontSize:24}}>{icon}</span>
      <span className="stat-change" style={{color:change>0?"var(--green)":"var(--red)"}}>
        {change>0?"+":""}{change}%
      </span>
    </div>
    <div className="stat-num" style={{color}}>{value}</div>
    <div style={{fontSize:12,color:"var(--text2)",marginTop:4}}>{label}</div>
  </div>
);

// ── Seat Map ─────────────────────────────────────────────────────────────────
const SeatMap = ({ type, selectedSeats, onToggle }) => {
  const rows = type === "bus" ? 10 : 8;
  const cols = type === "bus" ? 4 : 8;
  const bookedSet = new Set(["A2","B3","B4","C1","D5","E3","F6","G2","H7"]);
  const premiumSet = new Set(["A1","A2","A3","A4","B1","B2"]);
  const letters = "ABCDEFGHIJKLMNOP";

  return (
    <div>
      <div style={{display:"flex",gap:16,marginBottom:16,flexWrap:"wrap"}}>
        {[["available","Available"],["selected","Selected"],["booked","Booked"],["premium","Premium"]].map(([cls,lbl])=>(
          <div key={cls} style={{display:"flex",alignItems:"center",gap:6}}>
            <div className={`seat ${cls}`} style={{width:24,height:24,fontSize:9,pointerEvents:"none"}}></div>
            <span style={{fontSize:12,color:"var(--text2)"}}>{lbl}</span>
          </div>
        ))}
      </div>
      {type === "bus" && (
        <div style={{background:"var(--navy3)",borderRadius:8,padding:"8px 12px",marginBottom:12,fontSize:12,color:"var(--text2)",display:"flex",alignItems:"center",gap:8}}>
          🚌 <strong>Driver</strong> — Front
          <div style={{marginLeft:"auto",display:"flex",gap:6,alignItems:"center"}}>
            <div style={{width:20,height:20,borderRadius:4,background:"rgba(59,130,246,.3)",border:"1px solid var(--blue)"}}></div>
            <span>Door</span>
          </div>
        </div>
      )}
      <div style={{display:"grid",gridTemplateColumns:`repeat(${cols},1fr)`,gap:6,maxWidth:cols*50}}>
        {Array.from({length:rows},(_,r)=>
          Array.from({length:cols},(_,c)=>{
            const id = `${letters[r]}${c+1}`;
            const isBooked = bookedSet.has(id);
            const isPremium = premiumSet.has(id);
            const isSelected = selectedSeats.includes(id);
            const cls = isBooked?"booked":isSelected?"selected"+(isPremium?" premium":""):isPremium?"premium":"available";
            return (
              <div key={id} className={`seat ${cls}`}
                onClick={()=>!isBooked&&onToggle(id)}
                title={isPremium?"Premium seat":isBooked?"Already booked":"Available"}>
                {id}
              </div>
            );
          })
        )}
      </div>
      <div style={{marginTop:16,padding:12,background:"rgba(245,158,11,.06)",border:"1px solid rgba(245,158,11,.15)",borderRadius:8,fontSize:12}}>
        💺 <strong>Premium seats (A1-B4):</strong> Extra legroom, complimentary snack
      </div>
    </div>
  );
};

// ── Ticket View ──────────────────────────────────────────────────────────────
const TicketView = ({ booking, onClose }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal" style={{maxWidth:520}} onClick={e=>e.stopPropagation()}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <h3>E-Ticket</h3>
        <div style={{display:"flex",gap:8}}>
          <button className="btn btn-secondary btn-sm" onClick={() => window.print()}>📥 Download PDF</button>
          <button className="btn btn-secondary btn-sm">📤 Share</button>
          <button onClick={onClose} style={{background:"none",border:"none",color:"var(--text2)",cursor:"pointer",fontSize:20}}>×</button>
        </div>
      </div>
      <div className="ticket">
        <div className="ticket-header">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div>
              <div style={{fontSize:11,opacity:.8,marginBottom:4}}>BOOKING CONFIRMED</div>
              <div style={{fontFamily:"var(--font-head)",fontWeight:800,fontSize:"1.3rem"}}>{booking.route}</div>
              <div style={{fontSize:13,opacity:.85,marginTop:4}}>{booking.date}</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div className="qr-placeholder">QR<br/>CODE</div>
            </div>
          </div>
        </div>
        <div className="ticket-body">
          {[
            ["PNR Number", booking.pnr],
            ["Passenger", booking.user],
            ["Seat(s)", booking.seats],
            ["Travel Type", booking.type.toUpperCase()],
            ["Status", booking.status.toUpperCase()],
            ["Amount Paid", `₹${booking.amount}`],
          ].map(([k,v])=>(
            <div className="ticket-row" key={k}>
              <span style={{color:"var(--text2)",fontSize:13}}>{k}</span>
              <span style={{fontWeight:600,fontSize:13}}>{v}</span>
            </div>
          ))}
          <div style={{marginTop:16,padding:12,background:"rgba(16,185,129,.08)",border:"1px solid rgba(16,185,129,.2)",borderRadius:8,fontSize:12,color:"var(--green)"}}>
            ✅ Your ticket has been sent to your registered email and SMS.
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ── Auth Page ────────────────────────────────────────────────────────────────
const AuthPage = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name:"", email:"", phone:"", password:"" });
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{fontFamily:"var(--font-head)",fontWeight:800,fontSize:"1.6rem",marginBottom:8}}>
            🚄 Rail<span style={{color:"var(--blue2)"}}>Zap</span>
          </div>
          <div style={{color:"var(--text2)",fontSize:14}}>Book buses & trains across India</div>
        </div>
        <div style={{display:"flex",gap:4,marginBottom:24,background:"var(--navy3)",borderRadius:10,padding:4}}>
          {["login","signup"].map(m=>(
            <button key={m} className="btn" style={{flex:1,justifyContent:"center",borderRadius:8,
              background:mode===m?"var(--blue)":"transparent",
              color:mode===m?"#fff":"var(--text2)",border:"none",padding:"8px"}}
              onClick={()=>setMode(m)}>{m==="login"?"Sign In":"Sign Up"}</button>
          ))}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {mode==="signup" && (
            <div><div className="field-label">Full Name</div><input placeholder="Rahul Sharma" value={form.name} onChange={set("name")}/></div>
          )}
          <div><div className="field-label">Email Address</div><input type="email" placeholder="you@example.com" value={form.email} onChange={set("email")}/></div>
          {mode==="signup" && (
            <div><div className="field-label">Phone Number</div><input placeholder="+91 9876543210" value={form.phone} onChange={set("phone")}/></div>
          )}
          <div><div className="field-label">Password</div><input type="password" placeholder="••••••••" value={form.password} onChange={set("password")}/></div>
        </div>
        {mode==="login" && <div style={{textAlign:"right",marginTop:8}}><a href="#" style={{color:"var(--blue2)",fontSize:13}}>Forgot password?</a></div>}
        <button className="btn btn-primary" style={{width:"100%",justifyContent:"center",marginTop:20,padding:12}}
          onClick={()=>onLogin({ name:form.name||"Rahul Sharma", email:form.email||"rahul@example.com", isAdmin:form.email.includes("admin") })}>
          {mode==="login"?"Sign In →":"Create Account →"}
        </button>
        <div style={{textAlign:"center",marginTop:16,fontSize:13,color:"var(--text2)"}}>
          Or continue as{" "}
          <button style={{background:"none",border:"none",color:"var(--blue2)",cursor:"pointer",fontFamily:"inherit",fontSize:13}}
            onClick={()=>onLogin({name:"Guest User",email:"guest@example.com",isAdmin:false})}>Guest</button>
          {" | "}
          <button style={{background:"none",border:"none",color:"var(--gold)",cursor:"pointer",fontFamily:"inherit",fontSize:13}}
            onClick={()=>onLogin({name:"Admin",email:"admin@railzap.com",isAdmin:true})}>Admin Demo</button>
        </div>
      </div>
    </div>
  );
};

// ── Search Page ──────────────────────────────────────────────────────────────
const SearchPage = ({ onBook }) => {
  const [ttype, setTtype] = useState("train");
  const [from, setFrom] = useState("Mumbai");
  const [to, setTo] = useState("Delhi");
  const [date, setDate] = useState("2025-06-20");
  const [pax, setPax] = useState("1");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState("price");
  const [filterAC, setFilterAC] = useState(false);

  const search = () => {
    if (!from||!to||from===to) return;
    setLoading(true);
    setTimeout(()=>{ setResults(generateRoutes(ttype,from,to,date)); setLoading(false); },1200);
  };

  const sorted = results ? [...results].sort((a,b)=>sortBy==="price"?a.price-b.price:sortBy==="rating"?b.rating-a.rating:a.departure.localeCompare(b.departure)) : null;

  return (
    <div style={{maxWidth:1100,margin:"0 auto",padding:"32px 24px"}}>
      {/* AI suggestions */}
      <div style={{marginBottom:24}}>
        <div style={{fontSize:13,color:"var(--text2)",marginBottom:10,display:"flex",alignItems:"center",gap:6}}>
          <span>🤖</span> AI Route Suggestions
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:10}}>
          {AI_SUGGESTIONS.map((s,i)=>(
            <div className="ai-card" key={i}>
              <div className="ai-icon">✨</div>
              <div>
                <div style={{fontWeight:600,fontSize:13,marginBottom:4}}>{s.title}</div>
                <div style={{fontSize:12,color:"var(--text2)",lineHeight:1.5}}>{s.desc}</div>
                <div style={{marginTop:6}}><Badge type="green">{s.savings}</Badge></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Search box */}
      <div className="search-box">
        <div className="search-tabs">
          {["train","bus"].map(t=>(
            <button key={t} className={`search-tab ${ttype===t?"active":""}`} onClick={()=>{setTtype(t);setResults(null);}}>
              {t==="train"?"🚄 Train":"🚌 Bus"}
            </button>
          ))}
        </div>
        <div className="search-fields">
          <div>
            <div className="field-label">From</div>
            <select value={from} onChange={e=>setFrom(e.target.value)}>
              {CITIES.map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <div className="field-label">To</div>
            <select value={to} onChange={e=>setTo(e.target.value)}>
              {CITIES.filter(c=>c!==from).map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <div className="field-label">Date</div>
            <input type="date" value={date} onChange={e=>setDate(e.target.value)} min="2025-06-01"/>
          </div>
          <div>
            <div className="field-label">Passengers</div>
            <select value={pax} onChange={e=>setPax(e.target.value)}>
              {[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}
            </select>
          </div>
          <button className="btn btn-gold" style={{whiteSpace:"nowrap",padding:"10px 24px"}} onClick={search}>
            🔍 Search
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div style={{marginTop:24}}>
          {[1,2,3].map(i=>(
            <div key={i} className="loading-bar" style={{height:90,marginBottom:12,borderRadius:14}}></div>
          ))}
        </div>
      )}

      {/* Results */}
      {sorted && !loading && (
        <div style={{marginTop:24}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16,flexWrap:"wrap"}}>
            <div style={{fontWeight:600}}>{sorted.length} results — {from} → {to}</div>
            <div style={{marginLeft:"auto",display:"flex",gap:8,alignItems:"center"}}>
              <span style={{fontSize:12,color:"var(--text2)"}}>Sort:</span>
              {["price","rating","departure"].map(s=>(
                <button key={s} className={`btn btn-sm ${sortBy===s?"btn-primary":"btn-secondary"}`} onClick={()=>setSortBy(s)}>
                  {s.charAt(0).toUpperCase()+s.slice(1)}
                </button>
              ))}
              <button className={`btn btn-sm ${filterAC?"btn-primary":"btn-secondary"}`} onClick={()=>setFilterAC(v=>!v)}>
                ❄️ AC only
              </button>
            </div>
          </div>
          {sorted.filter(r=>!filterAC||r.amenities.includes("AC")).map(r=>(
            <div className="result-card" key={r.id}>
              <div className="transport-icon" style={{background:`rgba(${r.type==="train"?"37,99,235":"245,158,11"},.1)`}}>
                {r.type==="train"?"🚄":"🚌"}
              </div>
              <div style={{minWidth:140}}>
                <div style={{fontWeight:600,fontSize:13}}>{r.operator}</div>
                {r.number && <div style={{fontSize:11,color:"var(--text2)"}}>#{r.number}</div>}
                <div style={{marginTop:4,display:"flex",gap:4,flexWrap:"wrap"}}>
                  {r.amenities.map(a=><Badge key={a} type="blue">{a}</Badge>)}
                </div>
              </div>
              <div className="route-line">
                <div style={{textAlign:"center"}}>
                  <div className="route-time">{r.departure}</div>
                  <div className="route-city">{r.from}</div>
                </div>
                <div className="route-dash"></div>
                <div className="route-dur">{r.duration}</div>
                <div className="route-dash"></div>
                <div style={{textAlign:"center"}}>
                  <div className="route-time">{r.arrival}</div>
                  <div className="route-city">{r.to}</div>
                </div>
              </div>
              <div style={{textAlign:"right",minWidth:120}}>
                <div className="price-tag">₹{r.price}</div>
                <div style={{fontSize:11,color:"var(--text2)"}}>per person</div>
                <div style={{fontSize:12,color:"var(--green)",margin:"4px 0"}}>⭐ {r.rating} · {r.seats} seats</div>
                <button className="btn btn-primary btn-sm" style={{marginTop:6}} onClick={()=>onBook(r)}>
                  Book Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!results && !loading && (
        <div style={{textAlign:"center",padding:"64px 24px",color:"var(--text2)"}}>
          <div style={{fontSize:64,marginBottom:16}}>🔍</div>
          <div style={{fontSize:18,fontWeight:600,marginBottom:8,color:"var(--text)"}}>Search for routes</div>
          <div style={{fontSize:14}}>Select your source, destination and travel date above</div>
        </div>
      )}
    </div>
  );
};

// ── Booking Flow ─────────────────────────────────────────────────────────────
const BookingFlow = ({ route, user, onDone, onBack }) => {
  const [step, setStep] = useState(0);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [tclass, setTclass] = useState("Sleeper");
  const [passengers, setPassengers] = useState([{ name:user.name, age:"", gender:"Male" }]);
  const [payment, setPayment] = useState({ card:"4242 4242 4242 4242", name:user.name, exp:"12/27", cvv:"" });

  const steps = ["Select Seats","Passenger Details","Payment","Confirmation"];
  const fare = selectedSeats.length * route.price || route.price;
  const taxes = Math.round(fare * 0.05);

  const toggleSeat = id => {
    setSelectedSeats(s => s.includes(id) ? s.filter(x=>x!==id) : s.length<6 ? [...s,id] : s);
  };

  const confirmed = step === 3;

  return (
    <div style={{maxWidth:900,margin:"0 auto",padding:"32px 24px"}}>
      <button className="btn btn-secondary btn-sm" style={{marginBottom:20}} onClick={confirmed?onDone:onBack}>
        ← {confirmed?"Back to Home":"Cancel"}
      </button>

      {/* Steps */}
      <div className="steps">
        {steps.map((s,i)=>(
          <div className="step-item" key={i}>
            <div className={`step-dot ${i<step?"done":i===step?"active":""}`}>
              {i<step?"✓":i+1}
            </div>
            <span className="step-label" style={{display:i>0&&i<3?"none":"flex"}}>{s}</span>
            {i<steps.length-1 && <div className={`step-line ${i<step?"done":""}`}></div>}
          </div>
        ))}
      </div>

      {/* Route summary */}
      <div className="card" style={{marginBottom:20,display:"flex",gap:20,alignItems:"center",flexWrap:"wrap"}}>
        <div style={{fontSize:24}}>{route.type==="train"?"🚄":"🚌"}</div>
        <div>
          <div style={{fontFamily:"var(--font-head)",fontWeight:700}}>{route.operator}</div>
          <div style={{color:"var(--text2)",fontSize:13}}>{route.from} → {route.to} · {route.date}</div>
        </div>
        <div style={{marginLeft:"auto",textAlign:"right"}}>
          <div style={{fontWeight:700,fontSize:13}}>{route.departure} → {route.arrival}</div>
          <div style={{color:"var(--text2)",fontSize:12}}>{route.duration}</div>
        </div>
        {route.type==="train" && (
          <div>
            <div className="field-label">Class</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {route.classes.map(c=>(
                <button key={c} className={`btn btn-sm ${tclass===c?"btn-primary":"btn-secondary"}`} onClick={()=>setTclass(c)}>{c}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Step 0: Seat Selection */}
      {step===0 && (
        <div className="grid-2" style={{gap:24}}>
          <div>
            <h3 style={{marginBottom:16}}>Choose your seat(s)</h3>
            <SeatMap type={route.type} selectedSeats={selectedSeats} onToggle={toggleSeat}/>
          </div>
          <div>
            <div className="card" style={{marginBottom:12}}>
              <h3 style={{marginBottom:12}}>Fare Summary</h3>
              <div style={{fontSize:13}}>
                {[
                  ["Base fare", `₹${route.price} × ${selectedSeats.length||1}`],
                  ["GST (5%)", `₹${taxes}`],
                  ["Convenience fee", "₹49"],
                ].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid var(--line)"}}>
                    <span style={{color:"var(--text2)"}}>{k}</span><span>{v}</span>
                  </div>
                ))}
                <div style={{display:"flex",justifyContent:"space-between",padding:"12px 0",fontFamily:"var(--font-head)",fontWeight:700,fontSize:"1.1rem"}}>
                  <span>Total</span><span style={{color:"var(--gold)"}}>₹{fare+taxes+49}</span>
                </div>
              </div>
            </div>
            {selectedSeats.length>0 && (
              <div style={{marginBottom:12}}>
                <div className="field-label">Selected Seats</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:6}}>
                  {selectedSeats.map(s=><Badge key={s} type="blue">{s}</Badge>)}
                </div>
              </div>
            )}
            <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}}
              onClick={()=>setStep(1)} disabled={selectedSeats.length===0}>
              Continue →
            </button>
          </div>
        </div>
      )}

      {/* Step 1: Passenger Details */}
      {step===1 && (
        <div>
          <h3 style={{marginBottom:16}}>Passenger Details</h3>
          {passengers.map((p,i)=>(
            <div className="card" key={i} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
                <div style={{fontWeight:600}}>Passenger {i+1}</div>
                {i>0 && <button className="btn btn-danger btn-sm" onClick={()=>setPassengers(ps=>ps.filter((_,j)=>j!==i))}>Remove</button>}
              </div>
              <div className="grid-3" style={{gap:12}}>
                <div><div className="field-label">Full Name</div>
                  <input value={p.name} onChange={e=>setPassengers(ps=>ps.map((x,j)=>j===i?{...x,name:e.target.value}:x))}/>
                </div>
                <div><div className="field-label">Age</div>
                  <input type="number" value={p.age} onChange={e=>setPassengers(ps=>ps.map((x,j)=>j===i?{...x,age:e.target.value}:x))} min="1" max="100"/>
                </div>
                <div><div className="field-label">Gender</div>
                  <select value={p.gender} onChange={e=>setPassengers(ps=>ps.map((x,j)=>j===i?{...x,gender:e.target.value}:x))}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
          {passengers.length < (selectedSeats.length||1) && (
            <button className="btn btn-secondary btn-sm" onClick={()=>setPassengers(ps=>[...ps,{name:"",age:"",gender:"Male"}])}>+ Add Passenger</button>
          )}
          <div className="card" style={{marginTop:16,marginBottom:16}}>
            <h3 style={{marginBottom:12}}>Contact & Notifications</h3>
            <div className="grid-2" style={{gap:12}}>
              <div><div className="field-label">Email</div><input value={user.email} readOnly style={{opacity:.7}}/></div>
              <div><div className="field-label">Mobile</div><input placeholder="+91 9876543210"/></div>
            </div>
            <div style={{marginTop:12,padding:10,background:"rgba(16,185,129,.08)",border:"1px solid rgba(16,185,129,.2)",borderRadius:8,fontSize:12,color:"var(--green)"}}>
              📧 E-ticket and booking confirmation will be sent to your email & SMS
            </div>
          </div>
          <div style={{display:"flex",gap:10}}>
            <button className="btn btn-secondary" onClick={()=>setStep(0)}>← Back</button>
            <button className="btn btn-primary" style={{flex:1,justifyContent:"center"}} onClick={()=>setStep(2)}>Continue to Payment →</button>
          </div>
        </div>
      )}

      {/* Step 2: Payment */}
      {step===2 && (
        <div className="grid-2" style={{gap:24}}>
          <div>
            <h3 style={{marginBottom:16}}>Payment Details</h3>
            <div style={{display:"flex",gap:8,marginBottom:16}}>
              {["💳 Card","🏦 UPI","🏧 NetBanking","💰 Wallet"].map(m=>(
                <button key={m} className={`btn btn-sm ${m.includes("Card")?"btn-primary":"btn-secondary"}`} style={{flex:1,justifyContent:"center",padding:"6px 8px",fontSize:11}}>{m}</button>
              ))}
            </div>
            <div className="payment-card-visual" style={{marginBottom:16}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
                <div style={{fontSize:22}}>💳</div>
                <div style={{fontSize:12,opacity:.7}}>VISA</div>
              </div>
              <div style={{fontFamily:"'DM Sans',monospace",letterSpacing:".15em",fontSize:"1.1rem",marginBottom:12}}>{payment.card}</div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,opacity:.8}}>
                <span>{payment.name}</span><span>{payment.exp}</span>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div><div className="field-label">Card Number</div>
                <input value={payment.card} onChange={e=>setPayment(p=>({...p,card:e.target.value}))} maxLength={19}/>
              </div>
              <div><div className="field-label">Cardholder Name</div>
                <input value={payment.name} onChange={e=>setPayment(p=>({...p,name:e.target.value}))}/>
              </div>
              <div className="grid-2" style={{gap:12}}>
                <div><div className="field-label">Expiry</div><input placeholder="MM/YY" value={payment.exp} onChange={e=>setPayment(p=>({...p,exp:e.target.value}))}/></div>
                <div><div className="field-label">CVV</div><input type="password" placeholder="•••" maxLength={3} value={payment.cvv} onChange={e=>setPayment(p=>({...p,cvv:e.target.value}))}/></div>
              </div>
            </div>
          </div>
          <div>
            <div className="card" style={{marginBottom:12}}>
              <h3 style={{marginBottom:12}}>Order Summary</h3>
              <div style={{fontSize:13}}>
                <div style={{fontWeight:600,marginBottom:8}}>{route.operator}</div>
                <div style={{color:"var(--text2)",marginBottom:12}}>{route.from} → {route.to} · {route.date}</div>
                {[
                  ["Seats", selectedSeats.join(", ")||"Auto-assign"],
                  ["Passengers", passengers.length],
                  ["Class", route.type==="train"?tclass:"N/A"],
                  ["Base fare", `₹${fare}`],
                  ["GST", `₹${taxes}`],
                  ["Convenience fee", "₹49"],
                ].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid var(--line)"}}>
                    <span style={{color:"var(--text2)"}}>{k}</span><span>{v}</span>
                  </div>
                ))}
                <div style={{display:"flex",justifyContent:"space-between",padding:"12px 0",fontFamily:"var(--font-head)",fontWeight:700,fontSize:"1.1rem"}}>
                  <span>Total</span><span style={{color:"var(--gold)"}}>₹{fare+taxes+49}</span>
                </div>
              </div>
            </div>
            <div style={{padding:12,background:"rgba(16,185,129,.08)",border:"1px solid rgba(16,185,129,.2)",borderRadius:8,fontSize:12,color:"var(--green)",marginBottom:12}}>
              🔒 Secured by 256-bit SSL encryption · Razorpay
            </div>
            <div style={{display:"flex",gap:10}}>
              <button className="btn btn-secondary" onClick={()=>setStep(1)}>← Back</button>
              <button className="btn btn-gold" style={{flex:1,justifyContent:"center"}} onClick={()=>setStep(3)}>
                Pay ₹{fare+taxes+49} →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Confirmation */}
      {step===3 && (
        <div style={{textAlign:"center"}}>
          <div style={{fontSize:72,marginBottom:16}}>🎉</div>
          <h2 style={{marginBottom:8}}>Booking Confirmed!</h2>
          <div style={{color:"var(--text2)",marginBottom:24}}>Your e-ticket has been sent to {user.email}</div>
          <div style={{maxWidth:480,margin:"0 auto"}}>
            <div className="ticket" style={{marginBottom:20,textAlign:"left"}}>
              <div className="ticket-header">
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div>
                    <div style={{fontSize:11,opacity:.8}}>BOOKING CONFIRMED</div>
                    <div style={{fontFamily:"var(--font-head)",fontWeight:800,fontSize:"1.2rem",marginTop:4}}>
                      {route.from} → {route.to}
                    </div>
                    <div style={{fontSize:13,opacity:.85,marginTop:4}}>{route.operator} · {route.date}</div>
                  </div>
                  <div className="qr-placeholder">QR<br/>CODE</div>
                </div>
              </div>
              <div className="ticket-body">
                {[
                  ["PNR","PNR"+Math.random().toString().slice(2,9)],
                  ["Seat(s)", selectedSeats.join(", ")||"Coach B, Row 5"],
                  ["Departure", route.departure],
                  ["Amount Paid", `₹${fare+taxes+49}`],
                ].map(([k,v])=>(
                  <div className="ticket-row" key={k}>
                    <span style={{color:"var(--text2)",fontSize:13}}>{k}</span>
                    <span style={{fontWeight:600}}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{display:"flex",gap:10,justifyContent:"center"}}>
              <button className="btn btn-secondary" onClick={() => window.print()}>📥 Download PDF</button>
              <button className="btn btn-secondary">📤 Share Ticket</button>
              <button className="btn btn-primary" onClick={onDone}>Done ✓</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ── My Bookings ───────────────────────────────────────────────────────────────
const MyBookings = () => {
  const [myBookings, setMyBookings] = useState(BOOKINGS);
  const [viewTicket, setViewTicket] = useState(null);
  const [rating, setRating] = useState({});
  const [tab, setTab] = useState("all");

  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      setMyBookings(prev => prev.map(b => b.id === id ? { ...b, status: "cancelled" } : b));
      // Also update the global mock data so it persists if the user navigates away and back
      const globalBooking = BOOKINGS.find(b => b.id === id);
      if (globalBooking) globalBooking.status = "cancelled";
    }
  };

  const filtered = tab==="all" ? myBookings : myBookings.filter(b=>b.status===tab);

  return (
    <div style={{maxWidth:900,margin:"0 auto",padding:"32px 24px"}}>
      <h2 style={{marginBottom:20}}>My Bookings</h2>
      <div style={{display:"flex",gap:8,marginBottom:20}}>
        {["all","confirmed","pending","cancelled"].map(t=>(
          <button key={t} className={`btn btn-sm ${tab===t?"btn-primary":"btn-secondary"}`} onClick={()=>setTab(t)}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>
      {filtered.map(b=>(
        <div className="card card-hover" key={b.id} style={{marginBottom:12}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
            <div style={{display:"flex",gap:12,alignItems:"center"}}>
              <div style={{fontSize:28}}>{b.type==="train"?"🚄":"🚌"}</div>
              <div>
                <div style={{fontFamily:"var(--font-head)",fontWeight:700}}>{b.route}</div>
                <div style={{color:"var(--text2)",fontSize:13}}>{b.date} · Seat {b.seats}</div>
                <div style={{fontSize:12,color:"var(--text2)",marginTop:2}}>{b.pnr}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:8}}>
              <Badge type={b.status==="confirmed"?"green":b.status==="pending"?"gold":"red"}>
                {b.status.toUpperCase()}
              </Badge>
              <div style={{fontFamily:"var(--font-head)",fontWeight:700,color:"var(--gold)"}}>₹{b.amount}</div>
            </div>
          </div>
          <hr className="divider"/>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
            <button className="btn btn-secondary btn-sm" onClick={()=>setViewTicket(b)}>🎫 View Ticket</button>
            <button className="btn btn-secondary btn-sm" onClick={() => { setViewTicket(b); setTimeout(() => window.print(), 100); }}>📥 Download</button>
            {b.status==="confirmed" && <button className="btn btn-danger btn-sm" onClick={() => handleCancel(b.id)}>❌ Cancel</button>}
            <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:12,color:"var(--text2)"}}>Rate trip:</span>
              <Stars value={rating[b.id]||0} onChange={v=>setRating(r=>({...r,[b.id]:v}))}/>
            </div>
          </div>
        </div>
      ))}
      {viewTicket && <TicketView booking={viewTicket} onClose={()=>setViewTicket(null)}/>}
    </div>
  );
};

// ── Reviews Page ──────────────────────────────────────────────────────────────
const ReviewsPage = () => {
  const [newRating, setNewRating] = useState(0);
  const [newText, setNewText] = useState("");
  const [reviews, setReviews] = useState(REVIEWS);

  return (
    <div style={{maxWidth:800,margin:"0 auto",padding:"32px 24px"}}>
      <h2 style={{marginBottom:8}}>Reviews & Ratings</h2>
      <div style={{color:"var(--text2)",marginBottom:24,fontSize:14}}>Share your travel experience</div>
      <div className="card" style={{marginBottom:24}}>
        <h3 style={{marginBottom:12}}>Write a Review</h3>
        <div style={{marginBottom:12}}>
          <div className="field-label">Your Rating</div>
          <div style={{marginTop:6}}><Stars value={newRating} onChange={setNewRating}/></div>
        </div>
        <textarea placeholder="Describe your experience..." rows={3} value={newText} onChange={e=>setNewText(e.target.value)} style={{marginBottom:12,resize:"vertical"}}/>
        <button className="btn btn-primary btn-sm" onClick={()=>{
          if(newText&&newRating){
            setReviews(r=>[{user:"You",rating:newRating,text:newText,route:"Recent trip",date:"Today"},...r]);
            setNewText(""); setNewRating(0);
          }
        }}>Submit Review</button>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {reviews.map((r,i)=>(
          <div className="card" key={i}>
            <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
              <div className="avatar" style={{width:38,height:38,fontSize:14}}>{r.user[0]}</div>
              <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
                  <div>
                    <div style={{fontWeight:600}}>{r.user}</div>
                    <div style={{fontSize:12,color:"var(--text2)"}}>{r.route} · {r.date}</div>
                  </div>
                  <Stars value={r.rating}/>
                </div>
                <p style={{marginTop:8,fontSize:14,color:"var(--text2)",lineHeight:1.6}}>{r.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Admin Panel ───────────────────────────────────────────────────────────────
const AdminPanel = () => {
  const [section, setSection] = useState("dashboard");

  const navItems = [
    ["dashboard","📊","Dashboard"],
    ["bookings","🎫","Bookings"],
    ["routes","🗺️","Routes"],
    ["fleet","🚌","Fleet / Trains"],
    ["users","👥","Users"],
    ["reports","📈","Reports"],
  ];

  return (
    <div className="admin-layout" style={{minHeight:"calc(100vh - 62px)"}}>
      <div className="admin-sidebar">
        <div style={{padding:"0 20px 16px",fontSize:11,fontWeight:600,color:"var(--text2)",textTransform:"uppercase",letterSpacing:".08em"}}>Admin Panel</div>
        {navItems.map(([id,icon,label])=>(
          <div key={id} className={`admin-nav-item ${section===id?"active":""}`} onClick={()=>setSection(id)}>
            <span>{icon}</span><span>{label}</span>
          </div>
        ))}
      </div>
      <div className="admin-content">
        {section==="dashboard" && <AdminDashboard/>}
        {section==="bookings" && <AdminBookings/>}
        {section==="routes" && <AdminRoutes/>}
        {section==="fleet" && <AdminFleet/>}
        {section==="users" && <AdminUsers/>}
        {section==="reports" && <AdminReports/>}
      </div>
    </div>
  );
};

const AdminDashboard = () => (
  <div>
    <h2 style={{marginBottom:20}}>Dashboard Overview</h2>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:14,marginBottom:28}}>
      <StatCard icon="🎫" label="Total Bookings" value="12,847" change={8.3} color="var(--blue2)"/>
      <StatCard icon="💰" label="Revenue (₹)" value="₹18.4L" change={12.1} color="var(--gold)"/>
      <StatCard icon="👥" label="Registered Users" value="4,231" change={5.7} color="var(--cyan)"/>
      <StatCard icon="🚄" label="Active Routes" value="94" change={2.4} color="var(--green)"/>
    </div>
    <div className="grid-2" style={{gap:20}}>
      <div className="card">
        <h3 style={{marginBottom:16}}>Recent Bookings</h3>
        {BOOKINGS.slice(0,4).map(b=>(
          <div key={b.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid var(--line)"}}>
            <div>
              <div style={{fontSize:13,fontWeight:600}}>{b.user}</div>
              <div style={{fontSize:12,color:"var(--text2)"}}>{b.route} · {b.date}</div>
            </div>
            <div style={{textAlign:"right"}}>
              <Badge type={b.status==="confirmed"?"green":b.status==="pending"?"gold":"red"}>{b.status}</Badge>
              <div style={{fontSize:13,fontWeight:600,marginTop:4}}>₹{b.amount}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <h3 style={{marginBottom:16}}>Revenue Breakdown</h3>
        {[["Train Tickets","₹11.2L",61],["Bus Tickets","₹5.8L",32],["Cancellations","-₹0.6L",7]].map(([l,v,p])=>(
          <div key={l} style={{marginBottom:16}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:6}}>
              <span>{l}</span><span style={{fontWeight:600}}>{v}</span>
            </div>
            <div className="progress"><div className="progress-fill" style={{width:`${p}%`}}></div></div>
          </div>
        ))}
        <div style={{marginTop:16,padding:12,background:"var(--navy3)",borderRadius:10}}>
          <div style={{fontSize:12,color:"var(--text2)"}}>Top route this month</div>
          <div style={{fontWeight:600,marginTop:4}}>Mumbai → Delhi · 1,204 bookings</div>
        </div>
      </div>
    </div>
  </div>
);

const AdminBookings = () => {
  const [search, setSearch] = useState("");
  const filtered = BOOKINGS.filter(b=>b.user.toLowerCase().includes(search.toLowerCase())||b.route.includes(search)||b.pnr.includes(search));
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:12}}>
        <h2>Manage Bookings</h2>
        <div style={{display:"flex",gap:10}}>
          <input placeholder="Search by name, PNR, route..." style={{width:260}} value={search} onChange={e=>setSearch(e.target.value)}/>
          <button className="btn btn-secondary btn-sm">📥 Export CSV</button>
        </div>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr>
            <th>ID</th><th>Passenger</th><th>Route</th><th>Date</th><th>Seats</th><th>PNR</th><th>Status</th><th>Amount</th><th>Action</th>
          </tr></thead>
          <tbody>
            {filtered.map(b=>(
              <tr key={b.id}>
                <td style={{color:"var(--text2)"}}>{b.id}</td>
                <td>{b.user}</td>
                <td>{b.route}</td>
                <td>{b.date}</td>
                <td>{b.seats}</td>
                <td style={{fontFamily:"monospace",fontSize:12}}>{b.pnr}</td>
                <td><Badge type={b.status==="confirmed"?"green":b.status==="pending"?"gold":"red"}>{b.status}</Badge></td>
                <td style={{fontWeight:600}}>₹{b.amount}</td>
                <td>
                  <div style={{display:"flex",gap:6}}>
                    <button className="btn btn-secondary btn-sm">View</button>
                    {b.status!=="cancelled"&&<button className="btn btn-danger btn-sm">Cancel</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AdminRoutes = () => {
  const routes = [
    { id:"R01", from:"Mumbai", to:"Delhi", type:"train", distance:"1396 km", duration:"16h", status:"active", buses:4 },
    { id:"R02", from:"Bengaluru", to:"Chennai", type:"bus", distance:"346 km", duration:"5h30m", status:"active", buses:8 },
    { id:"R03", from:"Delhi", to:"Jaipur", type:"bus", distance:"281 km", duration:"4h", status:"active", buses:6 },
    { id:"R04", from:"Hyderabad", to:"Pune", type:"train", distance:"564 km", duration:"9h", status:"inactive", buses:2 },
  ];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <h2>Manage Routes</h2>
        <button className="btn btn-primary btn-sm">+ Add Route</button>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Route</th><th>Type</th><th>Distance</th><th>Duration</th><th>Vehicles</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {routes.map(r=>(
              <tr key={r.id}>
                <td style={{color:"var(--text2)"}}>{r.id}</td>
                <td>{r.from} → {r.to}</td>
                <td><Badge type={r.type==="train"?"blue":"gold"}>{r.type}</Badge></td>
                <td>{r.distance}</td>
                <td>{r.duration}</td>
                <td>{r.buses}</td>
                <td><Badge type={r.status==="active"?"green":"red"}>{r.status}</Badge></td>
                <td><div style={{display:"flex",gap:6}}><button className="btn btn-secondary btn-sm">Edit</button><button className="btn btn-danger btn-sm">Delete</button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AdminFleet = () => {
  const fleet = [
    { id:"BUS-01", name:"Volvo 9400", type:"bus", seats:45, ac:true, status:"active", route:"Mumbai→Pune" },
    { id:"TRN-12000", name:"Rajdhani Express", type:"train", seats:540, ac:true, status:"active", route:"Mumbai→Delhi" },
    { id:"BUS-02", name:"Scania Metrolink", type:"bus", seats:40, ac:true, status:"maintenance", route:"—" },
    { id:"TRN-12001", name:"Shatabdi Express", type:"train", seats:460, ac:true, status:"active", route:"Chennai→Bengaluru" },
  ];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <h2>Fleet Management</h2>
        <button className="btn btn-primary btn-sm">+ Add Vehicle</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}>
        {fleet.map(v=>(
          <div className="card card-hover" key={v.id}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
              <span style={{fontSize:28}}>{v.type==="train"?"🚄":"🚌"}</span>
              <Badge type={v.status==="active"?"green":"gold"}>{v.status}</Badge>
            </div>
            <div style={{fontFamily:"var(--font-head)",fontWeight:700,marginBottom:4}}>{v.name}</div>
            <div style={{fontSize:12,color:"var(--text2)",marginBottom:12}}>{v.id}</div>
            {[["Seats",v.seats],["AC",v.ac?"Yes":"No"],["Route",v.route]].map(([k,val])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",fontSize:13,padding:"5px 0",borderBottom:"1px solid var(--line)"}}>
                <span style={{color:"var(--text2)"}}>{k}</span><span>{val}</span>
              </div>
            ))}
            <div style={{marginTop:12,display:"flex",gap:8}}>
              <button className="btn btn-secondary btn-sm" style={{flex:1,justifyContent:"center"}}>Edit</button>
              <button className="btn btn-secondary btn-sm" style={{flex:1,justifyContent:"center"}}>Schedule</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AdminUsers = () => {
  const users = [
    { id:"U001", name:"Rahul Sharma", email:"rahul@example.com", bookings:12, joined:"2024-01-15", status:"active" },
    { id:"U002", name:"Priya Nair", email:"priya@nair.com", bookings:7, joined:"2024-03-02", status:"active" },
    { id:"U003", name:"Arjun Mehta", email:"arjun@mehta.in", bookings:3, joined:"2024-05-19", status:"inactive" },
    { id:"U004", name:"Sneha Reddy", email:"sneha@reddy.com", bookings:18, joined:"2023-11-30", status:"active" },
  ];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <h2>User Management</h2>
        <button className="btn btn-secondary btn-sm">📥 Export Users</button>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Bookings</th><th>Joined</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map(u=>(
              <tr key={u.id}>
                <td style={{color:"var(--text2)"}}>{u.id}</td>
                <td><div style={{display:"flex",alignItems:"center",gap:8}}><div className="avatar" style={{width:28,height:28,fontSize:12}}>{u.name[0]}</div>{u.name}</div></td>
                <td>{u.email}</td>
                <td>{u.bookings}</td>
                <td>{u.joined}</td>
                <td><Badge type={u.status==="active"?"green":"red"}>{u.status}</Badge></td>
                <td><div style={{display:"flex",gap:6}}><button className="btn btn-secondary btn-sm">View</button><button className="btn btn-danger btn-sm">Block</button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AdminReports = () => (
  <div>
    <h2 style={{marginBottom:20}}>Reports & Analytics</h2>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:24}}>
      {[
        ["📊","Booking Report","All bookings by date/route"],
        ["💰","Revenue Report","Income by period & type"],
        ["❌","Cancellation Report","Refund & cancellation stats"],
        ["👥","User Report","Registrations & activity"],
      ].map(([icon,title,desc])=>(
        <div className="card card-hover" key={title} style={{cursor:"pointer",textAlign:"center",padding:24}}>
          <div style={{fontSize:32,marginBottom:10}}>{icon}</div>
          <div style={{fontFamily:"var(--font-head)",fontWeight:700,marginBottom:4}}>{title}</div>
          <div style={{fontSize:12,color:"var(--text2)",marginBottom:12}}>{desc}</div>
          <button className="btn btn-secondary btn-sm" style={{width:"100%",justifyContent:"center"}}>Generate →</button>
        </div>
      ))}
    </div>
    <div className="card">
      <h3 style={{marginBottom:16}}>Monthly Summary — June 2025</h3>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12}}>
        {[["Total Bookings","2,341"],["Total Revenue","₹3.2L"],["Cancellations","187"],["New Users","432"],["Avg Ticket","₹1,367"],["Rating Avg","4.3 ⭐"]].map(([k,v])=>(
          <div key={k} style={{background:"var(--navy3)",borderRadius:10,padding:"14px 16px"}}>
            <div style={{fontSize:11,color:"var(--text2)",marginBottom:6}}>{k}</div>
            <div style={{fontFamily:"var(--font-head)",fontWeight:700,fontSize:"1.1rem"}}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("search");
  const [bookingRoute, setBookingRoute] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = msg => setToast(msg);

  const handleLogin = (u) => {
    setUser(u);
    setPage(u.isAdmin ? "admin" : "search");
    showToast(`Welcome, ${u.name}! 👋`);
  };

  const handleBook = (route) => {
    setBookingRoute(route);
    setPage("booking");
  };

  const handleBookingDone = () => {
    setPage("bookings");
    showToast("Booking confirmed! Check your email for the e-ticket.");
  };

  if (!user) return (
    <>
      <style>{CSS}</style>
      <AuthPage onLogin={handleLogin}/>
      {toast && <Toast msg={toast} onClose={()=>setToast(null)}/>}
    </>
  );

  return (
    <>
      <style>{CSS}</style>

      {/* Nav */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-logo" onClick={()=>setPage(user.isAdmin?"admin":"search")}>
            🚄 Rail<span>Zap</span>
          </div>
          {!user.isAdmin && (
            <div className="nav-tabs">
              {[["search","🔍 Search"],["bookings","🎫 My Bookings"],["reviews","⭐ Reviews"]].map(([id,label])=>(
                <button key={id} className={`nav-tab ${page===id?"active":""}`} onClick={()=>setPage(id)}>{label}</button>
              ))}
            </div>
          )}
          {user.isAdmin && (
            <div className="nav-tabs">
              <button className={`nav-tab ${page==="admin"?"active":""}`} onClick={()=>setPage("admin")}>⚙️ Admin Panel</button>
              <button className="nav-tab" onClick={()=>setPage("search")}>👁️ User View</button>
            </div>
          )}
          <div className="nav-user">
            <div className="avatar">{user.name[0]}</div>
            <div style={{display:"flex",flexDirection:"column"}}>
              <span style={{fontSize:13,fontWeight:600,lineHeight:1.2}}>{user.name}</span>
              <span style={{fontSize:11,color:"var(--text2)"}}>{user.isAdmin?"Admin":"Passenger"}</span>
            </div>
            <button className="btn btn-secondary btn-sm" style={{marginLeft:8}} onClick={()=>{setUser(null);setPage("search");}}>Logout</button>
          </div>
        </div>
      </nav>

      {/* Hero (search page only) */}
      {page==="search" && (
        <div className="hero" style={{paddingBottom:0}}>
          <div className="hero-tag">● Live seat availability across India</div>
          <h1>Book your journey,<br/><span style={{color:"var(--blue2)"}}>hassle-free.</span></h1>
          <p style={{color:"var(--text2)",marginTop:14,fontSize:16,maxWidth:500}}>
            Search trains and buses across 500+ routes. Instant e-tickets, seat selection, and seamless payments.
          </p>
        </div>
      )}

      {/* Pages */}
      {page==="search" && <SearchPage onBook={handleBook}/>}
      {page==="booking" && bookingRoute && (
        <BookingFlow route={bookingRoute} user={user} onDone={handleBookingDone} onBack={()=>setPage("search")}/>
      )}
      {page==="bookings" && <MyBookings/>}
      {page==="reviews" && <ReviewsPage/>}
      {page==="admin" && <AdminPanel/>}

      {toast && <Toast msg={toast} onClose={()=>setToast(null)}/>}
    </>
  );
}
