import { useState, useEffect, useRef } from "react";

// ─── THEME ───────────────────────────────────────────────────────────────────
const T = {
  dark: {
    bg: "#080e1a",
    bgAlt: "#0c1525",
    bgCard: "rgba(12,21,37,0.8)",
    bgGlass: "rgba(255,255,255,0.04)",
    border: "rgba(56,182,255,0.1)",
    borderHov: "rgba(56,182,255,0.3)",
    text: "#e8f4fd",
    textSub: "#6b9ec8",
    textMuted: "#2f5070",
    accent: "#38b6ff",
    accentB: "#0077cc",
    grad: "linear-gradient(135deg,#38b6ff,#0055cc)",
    gradSoft: "linear-gradient(135deg,rgba(56,182,255,0.15),rgba(0,85,204,0.08))",
    navBg: "rgba(8,14,26,0.95)",
    shadow: "0 8px 40px rgba(0,0,0,0.5)",
    shadowAccent: "0 4px 24px rgba(56,182,255,0.2)",
    green: "#22c55e", greenBg: "rgba(34,197,94,0.12)",
    yellow: "#f59e0b", yellowBg: "rgba(245,158,11,0.12)",
    red: "#ef4444", redBg: "rgba(239,68,68,0.12)",
    purple: "#a855f7", purpleBg: "rgba(168,85,247,0.12)",
    orange: "#f97316", orangeBg: "rgba(249,115,22,0.12)",
  },
  light: {
    bg: "#f0f7ff",
    bgAlt: "#e4f0fb",
    bgCard: "rgba(255,255,255,0.9)",
    bgGlass: "rgba(56,182,255,0.04)",
    border: "rgba(56,182,255,0.15)",
    borderHov: "rgba(56,182,255,0.4)",
    text: "#0a1628",
    textSub: "#3a6fa5",
    textMuted: "#8aafd4",
    accent: "#0077cc",
    accentB: "#005599",
    grad: "linear-gradient(135deg,#38b6ff,#0055cc)",
    gradSoft: "linear-gradient(135deg,rgba(56,182,255,0.1),rgba(0,85,204,0.05))",
    navBg: "rgba(240,247,255,0.95)",
    shadow: "0 4px 24px rgba(0,100,200,0.08)",
    shadowAccent: "0 4px 24px rgba(56,182,255,0.25)",
    green: "#16a34a", greenBg: "rgba(22,163,74,0.1)",
    yellow: "#d97706", yellowBg: "rgba(217,119,6,0.1)",
    red: "#dc2626", redBg: "rgba(220,38,38,0.1)",
    purple: "#9333ea", purpleBg: "rgba(147,51,234,0.1)",
    orange: "#ea580c", orangeBg: "rgba(234,88,12,0.1)",
  }
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const AGENTS = [
  { id:1, name:"Karim Zouaoui", email:"karim@bentwix.com", role:"Agent", avatar:"KZ", deals:14, revenue:"9.2M MAD", active:5 },
  { id:2, name:"Yasmine Aouad", email:"yasmine@bentwix.com", role:"Agent", avatar:"YA", deals:9, revenue:"6.1M MAD", active:3 },
  { id:3, name:"Omar Belkadi", email:"omar@bentwix.com", role:"Agent", avatar:"OB", deals:18, revenue:"14.4M MAD", active:7 },
];

const PROPERTIES = [
  { id:1, title:"Penthouse Maarif", type:"Penthouse", price:4200000, currency:"MAD", city:"Casablanca", rooms:5, surface:320, status:"Available", agent:1, image:"🏙", description:"Luxury penthouse with panoramic views over Casablanca", tags:["Luxury","Sea View"], lat:33.58,lng:-7.59 },
  { id:2, title:"Villa Hay Riad", type:"Villa", price:8500000, currency:"MAD", city:"Rabat", rooms:8, surface:650, status:"In Negotiation", agent:2, image:"🏡", description:"Stunning villa with private pool in Hay Riad", tags:["Pool","Garden"], lat:33.97,lng:-6.85 },
  { id:3, title:"Apt Hydra S+3", type:"Apartment", price:25000000, currency:"DZD", city:"Algiers", rooms:4, surface:180, status:"Reserved", agent:3, image:"🏢", description:"Modern S+3 in the prestigious Hydra district", tags:["Modern","Secured"], lat:36.74,lng:3.05 },
  { id:4, title:"Riad Médina Fès", type:"Riad", price:2800000, currency:"MAD", city:"Fes", rooms:6, surface:280, status:"Available", agent:1, image:"🏯", description:"Authentic renovated riad in the heart of Fes Medina", tags:["Heritage","Riad"], lat:34.05,lng:-5.0 },
  { id:5, title:"Studio Lac Tunis", type:"Studio", price:320000, currency:"TND", city:"Tunis", rooms:1, surface:55, status:"Sold Out", agent:2, image:"🏠", description:"Cozy studio near Lac de Tunis", tags:["Investment"], lat:36.83,lng:10.24 },
  { id:6, title:"Commerce Oran Centre", type:"Commercial", price:18000000, currency:"DZD", city:"Oran", rooms:0, surface:420, status:"Available", agent:3, image:"🏪", description:"Prime commercial space in Oran city center", tags:["Commercial","Prime"], lat:35.7,lng:-0.63 },
];

const CLIENTS = [
  { id:1, name:"Amine Fassi", phone:"+212661001122", email:"amine@email.com", budget:"5M MAD", stage:"In Negotiation", agent:1, properties:[1,2], notes:"Looking for luxury residential in Casablanca", source:"Referral" },
  { id:2, name:"Leila Benchekroun", phone:"+212662334455", email:"leila@email.com", budget:"10M MAD", stage:"Visit Scheduled", agent:2, properties:[2], notes:"Wants villa with pool, min 6 rooms", source:"Instagram" },
  { id:3, name:"Rachid Hadjadj", phone:"+213770556677", email:"rachid@email.com", budget:"30M DZD", stage:"Contacted", agent:3, properties:[3], notes:"Investment buyer, looking for Algiers", source:"Website" },
  { id:4, name:"Sana Malouf", phone:"+21652887766", email:"sana@email.com", budget:"400K TND", stage:"Closed Won", agent:2, properties:[5], notes:"First-time buyer, closed studio deal", source:"Facebook" },
  { id:5, name:"Tariq El Idrissi", phone:"+212663778899", email:"tariq@email.com", budget:"3M MAD", stage:"New Lead", agent:1, properties:[4], notes:"Interested in riads and heritage properties", source:"Walk-in" },
  { id:6, name:"Imane Bensouda", phone:"+212664990011", email:"imane@email.com", budget:"2M MAD", stage:"Contract Sent", agent:3, properties:[1], notes:"Ready to sign, waiting on legal review", source:"Referral" },
];

const CONTRACTS = [
  { id:1, title:"Contrat Vente – Penthouse Maarif", client:1, property:1, agent:1, status:"Under Review", date:"2026-05-10", value:"4.2M MAD", type:"Sale" },
  { id:2, title:"Compromis Villa Hay Riad", client:2, property:2, agent:2, status:"Pending", date:"2026-05-18", value:"8.5M MAD", type:"Pre-sale" },
  { id:3, title:"Contrat Bail Apt Hydra", client:3, property:3, agent:3, status:"Signed", date:"2026-04-28", value:"25M DZD", type:"Rental" },
  { id:4, title:"Acte Vente Studio Lac", client:4, property:5, agent:2, status:"Signed", date:"2026-05-01", value:"320K TND", type:"Sale" },
  { id:5, title:"Avant-Contrat Commerce Oran", client:3, property:6, agent:3, status:"Pending", date:"2026-05-20", value:"18M DZD", type:"Sale" },
];

const ACTIVITIES = [
  { id:1, type:"lead", text:"New lead Tariq El Idrissi added", time:"2min ago", icon:"👤" },
  { id:2, type:"contract", text:"Contract signed – Studio Lac Tunis", time:"1h ago", icon:"✅" },
  { id:3, type:"property", text:"Penthouse Maarif status → In Negotiation", time:"3h ago", icon:"🏙" },
  { id:4, type:"agent", text:"Omar Belkadi closed deal #18", time:"5h ago", icon:"🏆" },
  { id:5, type:"visit", text:"Visit scheduled – Villa Hay Riad with Leila", time:"Yesterday", icon:"📅" },
];

const PIPELINE_STAGES = ["New Lead","Contacted","Interested","Visit Scheduled","In Negotiation","Contract Sent","Closed Won","Closed Lost"];
const STAGE_COLORS = {
  "New Lead":"#38b6ff","Contacted":"#a855f7","Interested":"#f59e0b","Visit Scheduled":"#f97316",
  "In Negotiation":"#ef4444","Contract Sent":"#22c55e","Closed Won":"#16a34a","Closed Lost":"#6b7280",
};
const STATUS_COLORS = {
  "Available":"#22c55e","In Negotiation":"#f59e0b","Reserved":"#a855f7","Sold Out":"#ef4444","New":"#38b6ff",
};
const CONTRACT_STATUS = { "Pending":"#f59e0b","Under Review":"#38b6ff","Signed":"#22c55e","Expired":"#ef4444" };

const fmt = (n) => n >= 1000000 ? (n/1000000).toFixed(1)+"M" : n >= 1000 ? (n/1000).toFixed(0)+"K" : n;

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
function Logo({ size=36, t }) {
  return (
    <div style={{ width:size, height:size, borderRadius:size*0.28, background:t.grad, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:t.shadowAccent, flexShrink:0 }}>
      <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:size*0.5, color:"#fff", lineHeight:1 }}>B</span>
    </div>
  );
}

function Badge({ label, color, bg }) {
  return <span style={{ background:bg||"rgba(56,182,255,0.1)", color:color||"#38b6ff", borderRadius:99, padding:"3px 10px", fontSize:11, fontWeight:700, letterSpacing:"0.04em", whiteSpace:"nowrap" }}>{label}</span>;
}

function StatCard({ icon, label, value, sub, color, t }) {
  return (
    <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, padding:"20px 22px", backdropFilter:"blur(12px)", boxShadow:t.shadow }}>
      <div style={{ fontSize:22, marginBottom:10 }}>{icon}</div>
      <div style={{ fontSize:26, fontWeight:800, color:color||t.accent, letterSpacing:"-0.04em", marginBottom:4 }}>{value}</div>
      <div style={{ fontSize:12, fontWeight:600, color:t.text, marginBottom:2 }}>{label}</div>
      {sub && <div style={{ fontSize:11, color:t.textMuted }}>{sub}</div>}
    </div>
  );
}

function Avatar({ name, size=32 }) {
  const initials = name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
  const colors = ["#38b6ff","#a855f7","#22c55e","#f59e0b","#ef4444","#f97316"];
  const c = colors[name.charCodeAt(0)%colors.length];
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:`linear-gradient(135deg,${c},${c}88)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*0.36, fontWeight:700, color:"#fff", flexShrink:0 }}>{initials}</div>
  );
}

// ─── MODALS ───────────────────────────────────────────────────────────────────
function Modal({ title, onClose, children, t, wide }) {
  return (
    <div style={{ position:"fixed", inset:0, zIndex:1000, background:"rgba(0,0,0,0.7)", backdropFilter:"blur(8px)", display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}
      onClick={e => e.target===e.currentTarget && onClose()}>
      <div style={{ background: t.bg==="'#080e1a'" ? "#0c1525" : t.bgAlt, border:`1px solid ${t.border}`, borderRadius:20, padding:32, width:"100%", maxWidth:wide?700:520, maxHeight:"90vh", overflowY:"auto", boxShadow:t.shadow }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
          <h2 style={{ margin:0, fontSize:18, fontWeight:800, color:t.text, fontFamily:"'Syne',sans-serif" }}>{title}</h2>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", fontSize:20, color:t.textMuted, lineHeight:1 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function FormField({ label, children, t }) {
  return (
    <div style={{ marginBottom:16 }}>
      <label style={{ fontSize:11, fontWeight:700, color:t.textSub, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:"0.07em" }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = (t) => ({ width:"100%", background:t.bgGlass, border:`1px solid ${t.border}`, borderRadius:10, padding:"10px 14px", color:t.text, fontSize:13, outline:"none", boxSizing:"border-box", fontFamily:"inherit" });

// ─── VIEWS ────────────────────────────────────────────────────────────────────

function DashboardView({ t, dark }) {
  const stats = [
    { icon:"🏢", label:"Total Properties", value:PROPERTIES.length, sub:"2 added this week", color:t.accent },
    { icon:"👥", label:"Active Clients", value:CLIENTS.filter(c=>!["Closed Won","Closed Lost"].includes(c.stage)).length, sub:"3 in negotiation", color:t.purple },
    { icon:"💰", label:"Pipeline Value", value:"42.3M", sub:"MAD equivalent", color:t.green },
    { icon:"📄", label:"Contracts", value:CONTRACTS.length, sub:"2 pending signature", color:t.yellow },
    { icon:"✅", label:"Closed Deals", value:"22", sub:"This quarter", color:t.orange },
    { icon:"📈", label:"Conv. Rate", value:"38%", sub:"+4% vs last month", color:"#38b6ff" },
  ];

  const agentPerf = AGENTS.map(a => ({
    ...a,
    clients: CLIENTS.filter(c=>c.agent===a.id).length,
  }));

  return (
    <div>
      <div style={{ marginBottom:28 }}>
        <h1 style={{ fontSize:28, fontWeight:800, color:t.text, margin:"0 0 4px", fontFamily:"'Syne',sans-serif" }}>Agency Overview</h1>
        <p style={{ color:t.textSub, fontSize:14, margin:0 }}>Welcome back — here's what's happening today</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16, marginBottom:28 }}>
        {stats.map(s => <StatCard key={s.label} {...s} t={t} />)}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20, marginBottom:20 }}>
        {/* Pipeline funnel */}
        <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, padding:24, backdropFilter:"blur(12px)" }}>
          <h3 style={{ margin:"0 0 20px", fontSize:15, fontWeight:700, color:t.text, fontFamily:"'Syne',sans-serif" }}>Sales Pipeline</h3>
          {PIPELINE_STAGES.filter(s=>!["Closed Won","Closed Lost"].includes(s)).map(stage => {
            const count = CLIENTS.filter(c=>c.stage===stage).length;
            const pct = (count/CLIENTS.length)*100;
            const col = STAGE_COLORS[stage];
            return (
              <div key={stage} style={{ marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                  <span style={{ fontSize:12, fontWeight:600, color:t.text }}>{stage}</span>
                  <span style={{ fontSize:12, color:t.textMuted }}>{count} clients</span>
                </div>
                <div style={{ height:6, background:t.bgGlass, borderRadius:99, overflow:"hidden" }}>
                  <div style={{ width:`${pct||4}%`, height:"100%", background:col, borderRadius:99, transition:"width 1s ease" }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Activity feed */}
        <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, padding:24, backdropFilter:"blur(12px)" }}>
          <h3 style={{ margin:"0 0 20px", fontSize:15, fontWeight:700, color:t.text, fontFamily:"'Syne',sans-serif" }}>Live Activity</h3>
          {ACTIVITIES.map(a => (
            <div key={a.id} style={{ display:"flex", gap:12, marginBottom:16, alignItems:"flex-start" }}>
              <div style={{ width:32, height:32, borderRadius:10, background:t.bgGlass, border:`1px solid ${t.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, flexShrink:0 }}>{a.icon}</div>
              <div>
                <div style={{ fontSize:12, fontWeight:500, color:t.text, lineHeight:1.4 }}>{a.text}</div>
                <div style={{ fontSize:11, color:t.textMuted, marginTop:2 }}>{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Agent performance */}
      <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, padding:24, backdropFilter:"blur(12px)" }}>
        <h3 style={{ margin:"0 0 20px", fontSize:15, fontWeight:700, color:t.text, fontFamily:"'Syne',sans-serif" }}>Agent Performance</h3>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:16 }}>
          {agentPerf.map(a => (
            <div key={a.id} style={{ background:t.bgGlass, border:`1px solid ${t.border}`, borderRadius:12, padding:"16px 18px", display:"flex", gap:14, alignItems:"center" }}>
              <Avatar name={a.name} size={44} />
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:14, color:t.text }}>{a.name}</div>
                <div style={{ fontSize:12, color:t.textSub }}>{a.deals} deals · {a.revenue}</div>
                <div style={{ display:"flex", gap:8, marginTop:6 }}>
                  <Badge label={`${a.active} active`} color={t.green} bg={t.greenBg} />
                  <Badge label={`${a.clients} clients`} color={t.accent} bg="rgba(56,182,255,0.1)" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PropertiesView({ t }) {
  const [view, setView] = useState("grid");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ title:"", type:"Apartment", price:"", currency:"MAD", city:"", rooms:"", surface:"", status:"Available", description:"", tags:"" });
  const set = (k,v) => setForm(p=>({...p,[k]:v}));

  const statuses = ["All","Available","In Negotiation","Reserved","Sold Out"];
  const filtered = PROPERTIES.filter(p =>
    (filter==="All"||p.status===filter) &&
    (!search||p.title.toLowerCase().includes(search.toLowerCase())||p.city.toLowerCase().includes(search.toLowerCase()))
  );

  const inp = inputStyle(t);

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:24, fontWeight:800, color:t.text, margin:"0 0 4px", fontFamily:"'Syne',sans-serif" }}>Properties</h1>
          <p style={{ color:t.textSub, fontSize:13, margin:0 }}>{PROPERTIES.length} listings · {PROPERTIES.filter(p=>p.status==="Available").length} available</p>
        </div>
        <button onClick={()=>setModal("add")} style={{ background:t.grad, border:"none", borderRadius:10, padding:"10px 20px", cursor:"pointer", color:"#fff", fontSize:13, fontWeight:700, boxShadow:t.shadowAccent }}>+ Add Property</button>
      </div>

      <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap" }}>
        <input placeholder="Search properties, cities..." value={search} onChange={e=>setSearch(e.target.value)}
          style={{ ...inp, width:220, marginBottom:0 }} />
        <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
          {statuses.map(s => (
            <button key={s} onClick={()=>setFilter(s)} style={{ background:filter===s?t.grad:t.bgGlass, border:`1px solid ${filter===s?"transparent":t.border}`, borderRadius:99, padding:"7px 14px", cursor:"pointer", color:filter===s?"#fff":t.textSub, fontSize:12, fontWeight:600 }}>{s}</button>
          ))}
        </div>
        <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
          {["grid","list"].map(v => (
            <button key={v} onClick={()=>setView(v)} style={{ background:view===v?t.grad:t.bgGlass, border:`1px solid ${view===v?"transparent":t.border}`, borderRadius:8, padding:"7px 12px", cursor:"pointer", color:view===v?"#fff":t.textSub, fontSize:12 }}>{v==="grid"?"⊞ Grid":"☰ List"}</button>
          ))}
        </div>
      </div>

      {view==="grid" ? (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:16 }}>
          {filtered.map(p => {
            const agent = AGENTS.find(a=>a.id===p.agent);
            const sc = STATUS_COLORS[p.status]||t.accent;
            return (
              <div key={p.id} onClick={()=>setModal(p)} style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, overflow:"hidden", cursor:"pointer", backdropFilter:"blur(12px)", boxShadow:t.shadow, transition:"transform 0.2s,border-color 0.2s" }}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.borderColor=t.borderHov}}
                onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.borderColor=t.border}}>
                <div style={{ height:140, background:t.gradSoft, display:"flex", alignItems:"center", justifyContent:"center", fontSize:52, position:"relative" }}>
                  {p.image}
                  <div style={{ position:"absolute", top:12, right:12 }}>
                    <Badge label={p.status} color={sc} bg={`${sc}22`} />
                  </div>
                </div>
                <div style={{ padding:"16px 18px 14px" }}>
                  <div style={{ fontWeight:700, fontSize:15, color:t.text, marginBottom:4 }}>{p.title}</div>
                  <div style={{ fontSize:12, color:t.textSub, marginBottom:10 }}>📍 {p.city} · {p.type} · {p.surface}m²</div>
                  <div style={{ fontWeight:800, fontSize:18, color:t.accent, letterSpacing:"-0.03em", marginBottom:10 }}>{fmt(p.price)} {p.currency}</div>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:12 }}>
                    {p.tags.map(tag=><Badge key={tag} label={tag} color={t.accent} bg="rgba(56,182,255,0.1)" />)}
                  </div>
                  {agent && (
                    <div style={{ display:"flex", alignItems:"center", gap:8, paddingTop:10, borderTop:`1px solid ${t.border}` }}>
                      <Avatar name={agent.name} size={22} />
                      <span style={{ fontSize:11, color:t.textSub }}>{agent.name}</span>
                      <span style={{ marginLeft:"auto", fontSize:11, color:t.textMuted }}>{p.rooms>0?`${p.rooms} rooms`:"Commercial"}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, overflow:"hidden", backdropFilter:"blur(12px)" }}>
          {filtered.map((p,i) => {
            const agent = AGENTS.find(a=>a.id===p.agent);
            const sc = STATUS_COLORS[p.status]||t.accent;
            return (
              <div key={p.id} onClick={()=>setModal(p)} style={{ display:"flex", alignItems:"center", gap:16, padding:"14px 20px", borderBottom:i<filtered.length-1?`1px solid ${t.border}`:"none", cursor:"pointer", transition:"background 0.15s" }}
                onMouseEnter={e=>e.currentTarget.style.background=t.bgGlass}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{ width:44, height:44, borderRadius:12, background:t.gradSoft, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{p.image}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:14, color:t.text }}>{p.title}</div>
                  <div style={{ fontSize:12, color:t.textSub }}>{p.city} · {p.type} · {p.surface}m²</div>
                </div>
                <div style={{ fontWeight:800, fontSize:15, color:t.accent }}>{fmt(p.price)} {p.currency}</div>
                <Badge label={p.status} color={sc} bg={`${sc}22`} />
                {agent && <Avatar name={agent.name} size={28} />}
              </div>
            );
          })}
        </div>
      )}

      {/* Property detail modal */}
      {modal && modal!=="add" && (
        <Modal title={modal.title} onClose={()=>setModal(null)} t={t} wide>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
            <div>
              <div style={{ height:180, background:t.gradSoft, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:64, marginBottom:16 }}>{modal.image}</div>
              <div style={{ fontSize:13, color:t.textSub, lineHeight:1.6 }}>{modal.description}</div>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginTop:12 }}>
                {modal.tags.map(tag=><Badge key={tag} label={tag} color={t.accent} bg="rgba(56,182,255,0.1)" />)}
              </div>
            </div>
            <div>
              {[["Price",`${fmt(modal.price)} ${modal.currency}`],["City",modal.city],["Type",modal.type],["Surface",`${modal.surface} m²`],["Rooms",modal.rooms||"N/A"],["Status",modal.status]].map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:`1px solid ${t.border}` }}>
                  <span style={{ fontSize:12, color:t.textMuted, fontWeight:600 }}>{k}</span>
                  <span style={{ fontSize:13, color:t.text, fontWeight:600 }}>{v}</span>
                </div>
              ))}
              <div style={{ marginTop:16 }}>
                <div style={{ fontSize:12, color:t.textMuted, fontWeight:600, marginBottom:8 }}>INTERESTED CLIENTS</div>
                {CLIENTS.filter(c=>c.properties.includes(modal.id)).map(c=>(
                  <div key={c.id} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                    <Avatar name={c.name} size={26} />
                    <div>
                      <div style={{ fontSize:12, fontWeight:600, color:t.text }}>{c.name}</div>
                      <Badge label={c.stage} color={STAGE_COLORS[c.stage]} bg={`${STAGE_COLORS[c.stage]}22`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Add modal */}
      {modal==="add" && (
        <Modal title="Add New Property" onClose={()=>setModal(null)} t={t} wide>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
            {[["Title","title","text","Penthouse Maarif"],["Price","price","number","4200000"],["City","city","text","Casablanca"],["Surface (m²)","surface","number","320"],["Rooms","rooms","number","5"]].map(([label,key,type,ph])=>(
              <FormField key={key} label={label} t={t}>
                <input type={type} placeholder={ph} value={form[key]} onChange={e=>set(key,e.target.value)} style={inp} />
              </FormField>
            ))}
            <FormField label="Currency" t={t}>
              <select value={form.currency} onChange={e=>set("currency",e.target.value)} style={inp}>
                {["MAD","DZD","TND","EUR"].map(c=><option key={c}>{c}</option>)}
              </select>
            </FormField>
            <FormField label="Type" t={t}>
              <select value={form.type} onChange={e=>set("type",e.target.value)} style={inp}>
                {["Apartment","Villa","Penthouse","Riad","Studio","Commercial"].map(c=><option key={c}>{c}</option>)}
              </select>
            </FormField>
            <FormField label="Status" t={t}>
              <select value={form.status} onChange={e=>set("status",e.target.value)} style={inp}>
                {["Available","In Negotiation","Reserved","Sold Out"].map(c=><option key={c}>{c}</option>)}
              </select>
            </FormField>
          </div>
          <FormField label="Description" t={t}>
            <textarea value={form.description} onChange={e=>set("description",e.target.value)} placeholder="Property description..." style={{ ...inp, height:80, resize:"vertical" }} />
          </FormField>
          <div style={{ display:"flex", gap:10, marginTop:8 }}>
            <button onClick={()=>setModal(null)} style={{ flex:1, background:"none", border:`1px solid ${t.border}`, borderRadius:10, padding:12, cursor:"pointer", color:t.textSub, fontSize:13, fontWeight:600 }}>Cancel</button>
            <button onClick={()=>setModal(null)} style={{ flex:2, background:t.grad, border:"none", borderRadius:10, padding:12, cursor:"pointer", color:"#fff", fontSize:13, fontWeight:700, boxShadow:t.shadowAccent }}>Add Property</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function PipelineView({ t }) {
  const [clients, setClients] = useState(CLIENTS);
  const [dragging, setDragging] = useState(null);
  const [over, setOver] = useState(null);
  const [modal, setModal] = useState(null);

  const drop = (stage) => {
    if (dragging) setClients(p => p.map(c => c.id===dragging ? {...c, stage} : c));
    setDragging(null); setOver(null);
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:24, fontWeight:800, color:t.text, margin:"0 0 4px", fontFamily:"'Syne',sans-serif" }}>Sales Pipeline</h1>
          <p style={{ color:t.textSub, fontSize:13, margin:0 }}>Drag & drop clients across stages</p>
        </div>
        <button onClick={()=>setModal("add")} style={{ background:t.grad, border:"none", borderRadius:10, padding:"10px 20px", cursor:"pointer", color:"#fff", fontSize:13, fontWeight:700, boxShadow:t.shadowAccent }}>+ Add Client</button>
      </div>

      <div style={{ display:"flex", gap:12, overflowX:"auto", paddingBottom:8 }}>
        {PIPELINE_STAGES.map(stage => {
          const stageClients = clients.filter(c=>c.stage===stage);
          const col = STAGE_COLORS[stage];
          return (
            <div key={stage}
              onDragOver={e=>{e.preventDefault();setOver(stage)}}
              onDrop={()=>drop(stage)}
              style={{ minWidth:220, background: over===stage ? `${col}18` : t.bgCard, border:`1px solid ${over===stage?col:t.border}`, borderRadius:14, padding:14, backdropFilter:"blur(12px)", transition:"all 0.2s", flexShrink:0 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:col }} />
                <span style={{ fontSize:12, fontWeight:700, color:t.text }}>{stage}</span>
                <span style={{ marginLeft:"auto", background:`${col}22`, color:col, borderRadius:99, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{stageClients.length}</span>
              </div>
              {stageClients.map(client => {
                const agent = AGENTS.find(a=>a.id===client.agent);
                return (
                  <div key={client.id} draggable
                    onDragStart={()=>setDragging(client.id)}
                    onDragEnd={()=>{setDragging(null);setOver(null)}}
                    onClick={()=>setModal(client)}
                    style={{ background: dragging===client.id ? t.bgGlass : t.bgGlass, border:`1px solid ${t.border}`, borderRadius:10, padding:"12px 14px", marginBottom:10, cursor:"grab", userSelect:"none", opacity:dragging===client.id?0.5:1, transition:"opacity 0.2s" }}>
                    <div style={{ fontWeight:700, fontSize:13, color:t.text, marginBottom:4 }}>{client.name}</div>
                    <div style={{ fontSize:11, color:t.textSub, marginBottom:8 }}>💰 {client.budget}</div>
                    {client.properties.slice(0,1).map(pid => {
                      const prop = PROPERTIES.find(p=>p.id===pid);
                      return prop ? <div key={pid} style={{ fontSize:11, color:t.textMuted, marginBottom:8 }}>{prop.image} {prop.title}</div> : null;
                    })}
                    {agent && (
                      <div style={{ display:"flex", alignItems:"center", gap:6, paddingTop:8, borderTop:`1px solid ${t.border}` }}>
                        <Avatar name={agent.name} size={18} />
                        <span style={{ fontSize:10, color:t.textMuted }}>{agent.name}</span>
                        <Badge label={client.source} color={t.textSub} bg={t.bgGlass} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {modal && modal!=="add" && (
        <Modal title={modal.name} onClose={()=>setModal(null)} t={t}>
          {[["Phone",modal.phone],["Email",modal.email],["Budget",modal.budget],["Stage",modal.stage],["Source",modal.source]].map(([k,v])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:`1px solid ${t.border}` }}>
              <span style={{ fontSize:12, color:t.textMuted, fontWeight:600 }}>{k}</span>
              <span style={{ fontSize:13, color:t.text, fontWeight:600 }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop:16 }}>
            <div style={{ fontSize:12, color:t.textMuted, fontWeight:600, marginBottom:8 }}>INTERESTED PROPERTIES</div>
            {modal.properties.map(pid => {
              const prop = PROPERTIES.find(p=>p.id===pid);
              return prop ? (
                <div key={pid} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8, background:t.bgGlass, borderRadius:8, padding:"8px 12px" }}>
                  <span style={{ fontSize:18 }}>{prop.image}</span>
                  <div>
                    <div style={{ fontSize:12, fontWeight:600, color:t.text }}>{prop.title}</div>
                    <div style={{ fontSize:11, color:t.textSub }}>{fmt(prop.price)} {prop.currency}</div>
                  </div>
                  <Badge label={prop.status} color={STATUS_COLORS[prop.status]} bg={`${STATUS_COLORS[prop.status]}22`} />
                </div>
              ) : null;
            })}
          </div>
          {modal.notes && <div style={{ marginTop:16, background:t.bgGlass, borderRadius:10, padding:"10px 14px", fontSize:12, color:t.textSub, lineHeight:1.6 }}>📝 {modal.notes}</div>}
        </Modal>
      )}
    </div>
  );
}

function ClientsView({ t }) {
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");
  const filtered = CLIENTS.filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()));
  const inp = inputStyle(t);

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:24, fontWeight:800, color:t.text, margin:"0 0 4px", fontFamily:"'Syne',sans-serif" }}>Clients</h1>
          <p style={{ color:t.textSub, fontSize:13, margin:0 }}>{CLIENTS.length} total · {CLIENTS.filter(c=>c.stage==="Closed Won").length} closed</p>
        </div>
        <button onClick={()=>setModal("add")} style={{ background:t.grad, border:"none", borderRadius:10, padding:"10px 20px", cursor:"pointer", color:"#fff", fontSize:13, fontWeight:700, boxShadow:t.shadowAccent }}>+ Add Client</button>
      </div>

      <input placeholder="Search clients..." value={search} onChange={e=>setSearch(e.target.value)}
        style={{ ...inp, width:280, marginBottom:20 }} />

      <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, overflow:"hidden", backdropFilter:"blur(12px)" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1.5fr 1fr 1.2fr 1fr auto", gap:0, padding:"10px 20px", borderBottom:`1px solid ${t.border}` }}>
          {["Client","Budget","Stage","Agent","Source",""].map(h=><span key={h} style={{ fontSize:11, fontWeight:700, color:t.textMuted, textTransform:"uppercase", letterSpacing:"0.07em" }}>{h}</span>)}
        </div>
        {filtered.map((c,i) => {
          const agent = AGENTS.find(a=>a.id===c.agent);
          const col = STAGE_COLORS[c.stage];
          return (
            <div key={c.id} onClick={()=>setModal(c)} style={{ display:"grid", gridTemplateColumns:"2fr 1.5fr 1fr 1.2fr 1fr auto", gap:0, padding:"14px 20px", borderBottom:i<filtered.length-1?`1px solid ${t.border}`:"none", cursor:"pointer", alignItems:"center", transition:"background 0.15s" }}
              onMouseEnter={e=>e.currentTarget.style.background=t.bgGlass}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <Avatar name={c.name} size={34} />
                <div>
                  <div style={{ fontSize:13, fontWeight:700, color:t.text }}>{c.name}</div>
                  <div style={{ fontSize:11, color:t.textMuted }}>{c.email}</div>
                </div>
              </div>
              <span style={{ fontSize:13, fontWeight:600, color:t.accent }}>{c.budget}</span>
              <Badge label={c.stage} color={col} bg={`${col}22`} />
              {agent ? <div style={{ display:"flex", alignItems:"center", gap:8 }}><Avatar name={agent.name} size={22} /><span style={{ fontSize:12, color:t.textSub }}>{agent.name.split(" ")[0]}</span></div> : <span>—</span>}
              <span style={{ fontSize:12, color:t.textSub }}>{c.source}</span>
              <button style={{ background:"none", border:"none", cursor:"pointer", color:t.textMuted, fontSize:16, padding:"4px 8px" }}>⋮</button>
            </div>
          );
        })}
      </div>

      {modal && modal!=="add" && (
        <Modal title={modal.name} onClose={()=>setModal(null)} t={t} wide>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
            <div>
              <Avatar name={modal.name} size={64} />
              <div style={{ marginTop:16 }}>
                {[["Phone",modal.phone],["Email",modal.email],["Budget",modal.budget],["Source",modal.source]].map(([k,v])=>(
                  <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:`1px solid ${t.border}` }}>
                    <span style={{ fontSize:12, color:t.textMuted }}>{k}</span>
                    <span style={{ fontSize:13, color:t.text, fontWeight:600 }}>{v}</span>
                  </div>
                ))}
              </div>
              {modal.notes && <div style={{ marginTop:16, background:t.bgGlass, borderRadius:10, padding:"10px 14px", fontSize:12, color:t.textSub, lineHeight:1.6 }}>📝 {modal.notes}</div>}
            </div>
            <div>
              <div style={{ marginBottom:16 }}>
                <div style={{ fontSize:12, color:t.textMuted, fontWeight:600, marginBottom:8, textTransform:"uppercase", letterSpacing:"0.07em" }}>Current Stage</div>
                <Badge label={modal.stage} color={STAGE_COLORS[modal.stage]} bg={`${STAGE_COLORS[modal.stage]}22`} />
              </div>
              <div>
                <div style={{ fontSize:12, color:t.textMuted, fontWeight:600, marginBottom:8, textTransform:"uppercase", letterSpacing:"0.07em" }}>Interested Properties</div>
                {modal.properties.map(pid=>{
                  const prop = PROPERTIES.find(p=>p.id===pid);
                  return prop ? (
                    <div key={pid} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8, background:t.bgGlass, borderRadius:8, padding:"8px 12px" }}>
                      <span style={{ fontSize:20 }}>{prop.image}</span>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:12, fontWeight:700, color:t.text }}>{prop.title}</div>
                        <div style={{ fontSize:11, color:t.textSub }}>{fmt(prop.price)} {prop.currency}</div>
                      </div>
                    </div>
                  ):null;
                })}
              </div>
              <div style={{ marginTop:16 }}>
                <div style={{ fontSize:12, color:t.textMuted, fontWeight:600, marginBottom:8, textTransform:"uppercase", letterSpacing:"0.07em" }}>Contracts</div>
                {CONTRACTS.filter(c=>c.client===modal.id).map(c=>(
                  <div key={c.id} style={{ background:t.bgGlass, borderRadius:8, padding:"8px 12px", marginBottom:8 }}>
                    <div style={{ fontSize:12, fontWeight:600, color:t.text }}>{c.title}</div>
                    <div style={{ display:"flex", gap:8, marginTop:4 }}>
                      <Badge label={c.status} color={CONTRACT_STATUS[c.status]} bg={`${CONTRACT_STATUS[c.status]}22`} />
                      <span style={{ fontSize:11, color:t.textMuted }}>{c.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display:"flex", gap:10, marginTop:20 }}>
            <a href={`https://wa.me/${modal.phone.replace(/\s+/g,"")}`} target="_blank" rel="noreferrer" style={{ flex:1, background:"#25d366", border:"none", borderRadius:10, padding:12, cursor:"pointer", color:"#fff", fontSize:13, fontWeight:700, textDecoration:"none", textAlign:"center" }}>WhatsApp</a>
            <button style={{ flex:1, background:t.grad, border:"none", borderRadius:10, padding:12, cursor:"pointer", color:"#fff", fontSize:13, fontWeight:700, boxShadow:t.shadowAccent }}>Edit Client</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function ContractsView({ t }) {
  const [modal, setModal] = useState(null);

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:24, fontWeight:800, color:t.text, margin:"0 0 4px", fontFamily:"'Syne',sans-serif" }}>Contracts</h1>
          <p style={{ color:t.textSub, fontSize:13, margin:0 }}>{CONTRACTS.length} contracts · {CONTRACTS.filter(c=>c.status==="Signed").length} signed</p>
        </div>
        <button style={{ background:t.grad, border:"none", borderRadius:10, padding:"10px 20px", cursor:"pointer", color:"#fff", fontSize:13, fontWeight:700, boxShadow:t.shadowAccent }}>+ Upload Contract</button>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:16 }}>
        {CONTRACTS.map(c => {
          const client = CLIENTS.find(cl=>cl.id===c.client);
          const prop = PROPERTIES.find(p=>p.id===c.property);
          const agent = AGENTS.find(a=>a.id===c.agent);
          const col = CONTRACT_STATUS[c.status];
          return (
            <div key={c.id} onClick={()=>setModal(c)} style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, padding:"20px 22px", cursor:"pointer", backdropFilter:"blur(12px)", boxShadow:t.shadow, transition:"transform 0.2s,border-color 0.2s" }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.borderColor=t.borderHov}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.borderColor=t.border}}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                <div style={{ width:44, height:44, borderRadius:10, background:t.gradSoft, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>📄</div>
                <Badge label={c.status} color={col} bg={`${col}22`} />
              </div>
              <div style={{ fontWeight:700, fontSize:14, color:t.text, marginBottom:6 }}>{c.title}</div>
              <div style={{ fontSize:12, color:t.textSub, marginBottom:4 }}>{prop?.title} · {c.type}</div>
              <div style={{ fontSize:16, fontWeight:800, color:t.accent, marginBottom:12 }}>{c.value}</div>
              <div style={{ paddingTop:12, borderTop:`1px solid ${t.border}`, display:"flex", alignItems:"center", gap:8 }}>
                {client && <><Avatar name={client.name} size={22} /><span style={{ fontSize:11, color:t.textSub, flex:1 }}>{client.name}</span></>}
                <span style={{ fontSize:11, color:t.textMuted }}>{c.date}</span>
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <Modal title={modal.title} onClose={()=>setModal(null)} t={t} wide>
          {[["Type",modal.type],["Value",modal.value],["Status",modal.status],["Date",modal.date]].map(([k,v])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"12px 0", borderBottom:`1px solid ${t.border}` }}>
              <span style={{ fontSize:12, color:t.textMuted, fontWeight:600 }}>{k}</span>
              <span style={{ fontSize:13, color:t.text, fontWeight:700 }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop:20, background:t.bgGlass, border:`1px solid ${t.border}`, borderRadius:12, padding:20, textAlign:"center" }}>
            <div style={{ fontSize:40, marginBottom:8 }}>📄</div>
            <div style={{ fontSize:13, color:t.textSub, marginBottom:16 }}>Contract document preview — upload feature requires backend integration</div>
            <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
              <button style={{ background:t.grad, border:"none", borderRadius:8, padding:"8px 20px", cursor:"pointer", color:"#fff", fontSize:12, fontWeight:700 }}>Download</button>
              <button style={{ background:t.bgGlass, border:`1px solid ${t.border}`, borderRadius:8, padding:"8px 20px", cursor:"pointer", color:t.textSub, fontSize:12, fontWeight:600 }}>E-Sign</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function AgentsView({ t }) {
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:24, fontWeight:800, color:t.text, margin:"0 0 4px", fontFamily:"'Syne',sans-serif" }}>Team</h1>
          <p style={{ color:t.textSub, fontSize:13, margin:0 }}>{AGENTS.length} agents · 1 admin</p>
        </div>
        <button style={{ background:t.grad, border:"none", borderRadius:10, padding:"10px 20px", cursor:"pointer", color:"#fff", fontSize:13, fontWeight:700, boxShadow:t.shadowAccent }}>+ Invite Agent</button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:20 }}>
        {AGENTS.map(a => {
          const agentClients = CLIENTS.filter(c=>c.agent===a.id);
          const agentProps = PROPERTIES.filter(p=>p.agent===a.id);
          const agentContracts = CONTRACTS.filter(c=>c.agent===a.id);
          return (
            <div key={a.id} style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, padding:24, backdropFilter:"blur(12px)", boxShadow:t.shadow }}>
              <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20 }}>
                <Avatar name={a.name} size={52} />
                <div>
                  <div style={{ fontWeight:800, fontSize:16, color:t.text, fontFamily:"'Syne',sans-serif" }}>{a.name}</div>
                  <div style={{ fontSize:12, color:t.textSub }}>{a.email}</div>
                  <Badge label={a.role} color={t.accent} bg="rgba(56,182,255,0.1)" />
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                {[["Clients",agentClients.length,"👥",t.purple],["Properties",agentProps.length,"🏢",t.accent],["Contracts",agentContracts.length,"📄",t.yellow],["Revenue",a.revenue,"💰",t.green]].map(([label,val,icon,color])=>(
                  <div key={label} style={{ background:t.bgGlass, border:`1px solid ${t.border}`, borderRadius:10, padding:"12px 14px" }}>
                    <div style={{ fontSize:18, marginBottom:4 }}>{icon}</div>
                    <div style={{ fontSize:18, fontWeight:800, color, letterSpacing:"-0.03em" }}>{val}</div>
                    <div style={{ fontSize:11, color:t.textMuted }}>{label}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop:16, paddingTop:16, borderTop:`1px solid ${t.border}`, display:"flex", gap:8 }}>
                <button style={{ flex:1, background:t.bgGlass, border:`1px solid ${t.border}`, borderRadius:8, padding:"8px", cursor:"pointer", color:t.textSub, fontSize:12, fontWeight:600 }}>View Profile</button>
                <button style={{ flex:1, background:"#25d366", border:"none", borderRadius:8, padding:"8px", cursor:"pointer", color:"#fff", fontSize:12, fontWeight:700 }}>WhatsApp</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AnalyticsView({ t }) {
  const months = ["Jan","Feb","Mar","Apr","May"];
  const salesData = [3,5,4,7,6];
  const revenueData = [2.1,3.4,2.8,5.2,4.6];
  const maxSales = Math.max(...salesData);
  const maxRev = Math.max(...revenueData);

  return (
    <div>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:24, fontWeight:800, color:t.text, margin:"0 0 4px", fontFamily:"'Syne',sans-serif" }}>Analytics</h1>
        <p style={{ color:t.textSub, fontSize:13, margin:0 }}>Performance overview · Q2 2026</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:16, marginBottom:24 }}>
        {[
          { label:"Total Revenue", val:"29.5M MAD", icon:"💰", color:t.green },
          { label:"Deals Closed", val:"22", icon:"✅", color:t.accent },
          { label:"Avg Deal Size", val:"1.34M MAD", icon:"📊", color:t.yellow },
          { label:"Best Agent", val:"Omar B.", icon:"🏆", color:t.orange },
        ].map(s=><StatCard key={s.label} {...s} t={t} />)}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
        {/* Sales chart */}
        <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, padding:24, backdropFilter:"blur(12px)" }}>
          <h3 style={{ margin:"0 0 20px", fontSize:15, fontWeight:700, color:t.text, fontFamily:"'Syne',sans-serif" }}>Deals Closed / Month</h3>
          <div style={{ display:"flex", alignItems:"flex-end", gap:12, height:120 }}>
            {salesData.map((val,i) => (
              <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
                <span style={{ fontSize:11, fontWeight:700, color:t.accent }}>{val}</span>
                <div style={{ width:"100%", background:t.grad, borderRadius:"6px 6px 0 0", height:`${(val/maxSales)*100}%`, minHeight:8, boxShadow:t.shadowAccent, transition:"height 1s ease" }} />
                <span style={{ fontSize:11, color:t.textMuted }}>{months[i]}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Revenue chart */}
        <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, padding:24, backdropFilter:"blur(12px)" }}>
          <h3 style={{ margin:"0 0 20px", fontSize:15, fontWeight:700, color:t.text, fontFamily:"'Syne',sans-serif" }}>Revenue (M MAD)</h3>
          <div style={{ display:"flex", alignItems:"flex-end", gap:12, height:120 }}>
            {revenueData.map((val,i) => (
              <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
                <span style={{ fontSize:11, fontWeight:700, color:t.green }}>{val}M</span>
                <div style={{ width:"100%", background:`linear-gradient(180deg,${t.green},${t.green}66)`, borderRadius:"6px 6px 0 0", height:`${(val/maxRev)*100}%`, minHeight:8, transition:"height 1s ease" }} />
                <span style={{ fontSize:11, color:t.textMuted }}>{months[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agent leaderboard */}
      <div style={{ background:t.bgCard, border:`1px solid ${t.border}`, borderRadius:16, padding:24, backdropFilter:"blur(12px)" }}>
        <h3 style={{ margin:"0 0 20px", fontSize:15, fontWeight:700, color:t.text, fontFamily:"'Syne',sans-serif" }}>Agent Leaderboard</h3>
        {[...AGENTS].sort((a,b)=>b.deals-a.deals).map((a,i)=>(
          <div key={a.id} style={{ display:"flex", alignItems:"center", gap:16, padding:"12px 0", borderBottom:i<AGENTS.length-1?`1px solid ${t.border}`:"none" }}>
            <div style={{ width:28, height:28, borderRadius:"50%", background:i===0?t.grad:t.bgGlass, border:`1px solid ${t.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:800, color:i===0?"#fff":t.textMuted }}>{i+1}</div>
            <Avatar name={a.name} size={36} />
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:700, color:t.text }}>{a.name}</div>
              <div style={{ fontSize:11, color:t.textSub }}>{a.deals} deals · {a.active} active</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:14, fontWeight:800, color:t.green }}>{a.revenue}</div>
              <div style={{ fontSize:11, color:t.textMuted }}>Revenue</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
const NAV = [
  { id:"dashboard", icon:"⬡", label:"Dashboard" },
  { id:"properties", icon:"🏢", label:"Properties" },
  { id:"pipeline", icon:"⟨⟩", label:"Pipeline" },
  { id:"clients", icon:"👥", label:"Clients" },
  { id:"contracts", icon:"📄", label:"Contracts" },
  { id:"agents", icon:"👤", label:"Team" },
  { id:"analytics", icon:"📊", label:"Analytics" },
];

function Sidebar({ active, setActive, t, dark, toggleDark }) {
  return (
    <div style={{ width:220, background:t.bgCard, borderRight:`1px solid ${t.border}`, display:"flex", flexDirection:"column", padding:"24px 12px", backdropFilter:"blur(20px)", flexShrink:0, boxShadow:"4px 0 24px rgba(0,0,0,0.2)" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, padding:"0 8px", marginBottom:36 }}>
        <Logo size={34} t={t} />
        <div>
          <div style={{ fontWeight:800, fontSize:15, color:t.text, fontFamily:"'Syne',sans-serif", letterSpacing:"-0.03em" }}>Bentwix</div>
          <div style={{ fontSize:10, color:t.textMuted, fontWeight:600, letterSpacing:"0.08em", textTransform:"uppercase" }}>Agency OS</div>
        </div>
      </div>

      <div style={{ flex:1 }}>
        <div style={{ fontSize:10, fontWeight:700, color:t.textMuted, letterSpacing:"0.12em", textTransform:"uppercase", padding:"0 8px", marginBottom:8 }}>Main</div>
        {NAV.map(item => (
          <button key={item.id} onClick={()=>setActive(item.id)} style={{
            width:"100%", background:active===item.id?t.grad:"none",
            border:"none", borderRadius:10, padding:"10px 12px", cursor:"pointer",
            display:"flex", alignItems:"center", gap:10,
            color:active===item.id?"#fff":t.textSub,
            fontSize:13, fontWeight:active===item.id?700:500,
            marginBottom:2, textAlign:"left",
            boxShadow:active===item.id?t.shadowAccent:"none",
            transition:"all 0.2s",
          }}>
            <span style={{ fontSize:15, width:20, textAlign:"center" }}>{item.icon}</span>
            {item.label}
            {item.id==="pipeline" && <span style={{ marginLeft:"auto", background:"rgba(56,182,255,0.2)", color:t.accent, borderRadius:99, padding:"1px 7px", fontSize:10, fontWeight:700 }}>{CLIENTS.filter(c=>!["Closed Won","Closed Lost"].includes(c.stage)).length}</span>}
          </button>
        ))}
      </div>

      <div style={{ borderTop:`1px solid ${t.border}`, paddingTop:16, display:"flex", flexDirection:"column", gap:8 }}>
        <button onClick={toggleDark} style={{ background:t.bgGlass, border:`1px solid ${t.border}`, borderRadius:10, padding:"9px 12px", cursor:"pointer", color:t.textSub, fontSize:12, fontWeight:600, textAlign:"left" }}>
          {dark?"☀️ Light Mode":"🌙 Dark Mode"}
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 12px", background:t.bgGlass, border:`1px solid ${t.border}`, borderRadius:10 }}>
          <Avatar name="Admin User" size={28} />
          <div>
            <div style={{ fontSize:12, fontWeight:700, color:t.text }}>Admin</div>
            <div style={{ fontSize:10, color:t.textMuted }}>Agency Owner</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("dashboard");
  const t = dark ? T.dark : T.light;

  const views = { dashboard:<DashboardView t={t} dark={dark} />, properties:<PropertiesView t={t} />, pipeline:<PipelineView t={t} />, clients:<ClientsView t={t} />, contracts:<ContractsView t={t} />, agents:<AgentsView t={t} />, analytics:<AnalyticsView t={t} /> };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body{margin:0;font-family:'DM Sans',sans-serif;}
        ::-webkit-scrollbar{width:5px;height:5px;}
        ::-webkit-scrollbar-track{background:transparent;}
        ::-webkit-scrollbar-thumb{background:rgba(56,182,255,0.25);border-radius:99px;}
        select option{background:#0c1525;color:#e8f4fd;}
        *{transition:background-color 0.3s,border-color 0.3s,color 0.3s;}
      `}</style>
      <div style={{ minHeight:"100vh", background:t.bg, display:"flex", fontFamily:"'DM Sans',sans-serif" }}>
        <Sidebar active={active} setActive={setActive} t={t} dark={dark} toggleDark={()=>setDark(d=>!d)} />
        <div style={{ flex:1, overflow:"auto" }}>
          <div style={{ maxWidth:1400, margin:"0 auto", padding:32 }}>
            {views[active]}
          </div>
        </div>
      </div>
    </>
  );
}
