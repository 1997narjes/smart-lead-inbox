
import { useState, useEffect } from "react";
import { getLeads, createLead, updateLeadStatus } from "./api";
import AuthPage from "./pages/AuthPage";

const URGENCY_STYLE = {
  eleve:  { bg:"#FCEBEB", color:"#791F1F", label:"Urgence élevée" },
  moyen:  { bg:"#FAEEDA", color:"#633806", label:"Urgence moyenne" },
  faible: { bg:"#EAF3DE", color:"#27500A", label:"Urgence faible" },
};
const SENTIMENT = { en_colere:"😡", frustre:"😕", neutre:"😐", satisfait:"😊" };
const COL_CFG = {
  nouveau:  { label:"Nouveau",  dot:"#185FA5", badge:{bg:"#E6F1FB",color:"#0C447C"} },
  en_cours: { label:"En cours", dot:"#BA7517", badge:{bg:"#FAEEDA",color:"#633806"} },
  resolu:   { label:"Résolu",   dot:"#3B6D11", badge:{bg:"#EAF3DE",color:"#27500A"} },
};

function LeadCard({ lead, onMove, onClick }) {
  const [hovered, setHovered] = useState(false);
  const u = URGENCY_STYLE[lead.urgency] || {};
  const analyzed = lead.requestType && lead.requestType !== "non analysé";
  return (
    <div
      onClick={() => onClick(lead)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#f8fafc" : "#f1f5f9",
        border: "0.5px solid #e2e8f0",
        borderRadius: 10,
        padding: "10px 12px",
        marginBottom: 8,
        cursor: "pointer",
        transition: "background 0.15s",
      }}
    >
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
        <span style={{ fontSize:13, fontWeight:500, color:"#1a202c" }}>{lead.customerName}</span>
        <span style={{ fontSize:16 }}>{SENTIMENT[lead.sentiment] || "⏳"}</span>
      </div>
      <p style={{ fontSize:12, color:"#718096", margin:"0 0 8px", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
        {lead.message}
      </p>
      {analyzed ? (
        <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:8 }}>
          <span style={{ fontSize:11, padding:"2px 8px", borderRadius:99, background:"#E6F1FB", color:"#0C447C" }}>
            {lead.requestType}
          </span>
          {u.bg && (
            <span style={{ fontSize:11, padding:"2px 8px", borderRadius:99, background:u.bg, color:u.color }}>
              {u.label}
            </span>
          )}
        </div>
      ) : (
        <p style={{ fontSize:11, color:"#a0aec0", fontStyle:"italic", margin:"0 0 8px" }}>
          ⏳ Analyse IA en cours...
        </p>
      )}
      <div
        style={{ display:"flex", gap:6, borderTop:"0.5px solid #e2e8f0", paddingTop:8 }}
        onClick={e => e.stopPropagation()}
      >
        {lead.status !== "nouveau" && (
          <button onClick={() => onMove(lead.id, "nouveau")} style={btnStyle}>← Nouveau</button>
        )}
        {lead.status !== "en_cours" && (
          <button onClick={() => onMove(lead.id, "en_cours")} style={btnStyle}>En cours →</button>
        )}
        {lead.status !== "resolu" && (
          <button onClick={() => onMove(lead.id, "resolu")} style={btnStyle}>Résolu ✓</button>
        )}
      </div>
    </div>
  );
}

const btnStyle = {
  fontSize:11, padding:"3px 8px", borderRadius:6,
  border:"0.5px solid #e2e8f0", background:"#fff",
  cursor:"pointer", color:"#4a5568",
};

function KanbanColumn({ status, leads, onCardClick, onMove }) {
  const cfg = COL_CFG[status];
  const items = leads.filter(l => l.status === status);
  return (
    <div style={{ flex:1, minWidth:260, background:"#fff", borderRadius:12, border:"0.5px solid #e2e8f0", overflow:"hidden" }}>
      <div style={{ padding:"10px 14px", borderBottom:"0.5px solid #f0f0f0", display:"flex", alignItems:"center", gap:8 }}>
        <div style={{ width:8, height:8, borderRadius:"50%", background:cfg.dot }}></div>
        <span style={{ fontSize:13, fontWeight:500, color:"#1a202c" }}>{cfg.label}</span>
        <span style={{ marginLeft:"auto", fontSize:11, padding:"2px 8px", borderRadius:99, background:cfg.badge.bg, color:cfg.badge.color }}>
          {items.length}
        </span>
      </div>
      <div style={{ padding:10, minHeight:300 }}>
        {items.length === 0
          ? <p style={{ fontSize:12, color:"#a0aec0", textAlign:"center", marginTop:"2rem" }}>Aucun message</p>
          : items.map(l => (
              <LeadCard
                key={l.id || l._id}
                lead={{ ...l, id: l.id || l._id }}
                onMove={onMove}
                onClick={onCardClick}
              />
            ))
        }
      </div>
    </div>
  );
}

function NewLeadModal({ onClose, onCreate }) {
  const [form, setForm] = useState({ customerName:"", customerEmail:"", message:"" });
  const [loading, setLoading] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setLoading(true);
    await onCreate(form);
    setLoading(false);
    onClose();
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:50 }}>
      <div style={{ background:"#fff", borderRadius:14, padding:"1.5rem", width:380, boxShadow:"0 20px 60px rgba(0,0,0,0.15)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
          <span style={{ fontSize:15, fontWeight:500, color:"#1a202c" }}>📨 Nouveau message client</span>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", fontSize:18, color:"#718096" }}>✕</button>
        </div>
        <form onSubmit={submit} style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <input
            type="text" placeholder="Nom du client *" required
            value={form.customerName}
            onChange={e => setForm({ ...form, customerName:e.target.value })}
            style={inputStyle}
          />
          <input
            type="email" placeholder="Email (optionnel)"
            value={form.customerEmail}
            onChange={e => setForm({ ...form, customerEmail:e.target.value })}
            style={inputStyle}
          />
          <textarea
            rows={4} placeholder="Message du client..." required
            value={form.message}
            onChange={e => setForm({ ...form, message:e.target.value })}
            style={{ ...inputStyle, resize:"vertical", fontFamily:"inherit" }}
          />
          <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:4 }}>
            <button type="button" onClick={onClose} style={{ padding:"8px 16px", borderRadius:8, border:"0.5px solid #e2e8f0", background:"none", cursor:"pointer", fontSize:13 }}>
              Annuler
            </button>
            <button type="submit" disabled={loading} style={{ padding:"8px 16px", borderRadius:8, border:"none", background:"#185FA5", color:"#fff", cursor:"pointer", fontSize:13, opacity:loading?0.6:1 }}>
              {loading ? "Envoi..." : "Envoyer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  padding:"8px 12px", border:"0.5px solid #e2e8f0",
  borderRadius:8, fontSize:13, outline:"none", width:"100%",
  boxSizing:"border-box",
};
function DetailModal({ lead, onClose }) {
  if (!lead) return null;
  const analyzed = lead.requestType && lead.requestType !== "non analysé";

  return (
    <div
      style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:50 }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ background:"#fff", borderRadius:14, padding:"1.5rem", width:500, maxHeight:"85vh", overflowY:"auto", boxShadow:"0 20px 60px rgba(0,0,0,0.15)" }}
      >
        {/* Header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
          <div>
            <p style={{ fontSize:16, fontWeight:500, color:"#1a202c", margin:0 }}>{lead.customerName}</p>
            {lead.customerEmail && (
              <p style={{ fontSize:12, color:"#718096", margin:"2px 0 0" }}>📧 {lead.customerEmail}</p>
            )}
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", fontSize:20, color:"#718096" }}>✕</button>
        </div>

        {/* Message original */}
        <div style={{ background:"#f7fafc", borderRadius:10, padding:"12px 14px", marginBottom:14, border:"0.5px solid #e2e8f0" }}>
          <p style={{ fontSize:11, color:"#718096", margin:"0 0 6px", textTransform:"uppercase", letterSpacing:"0.5px" }}>Message original</p>
          <p style={{ fontSize:13, margin:0, color:"#1a202c", lineHeight:1.6 }}>{lead.message}</p>
        </div>

        {analyzed ? (
          <>
            {/* Badges analyse */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:14 }}>
              {[
                ["🏷️ Type", lead.requestType, "#E6F1FB", "#0C447C"],
                ["⚡ Urgence", lead.urgency, lead.urgency==="eleve" ? "#FCEBEB" : lead.urgency==="moyen" ? "#FAEEDA" : "#EAF3DE", lead.urgency==="eleve" ? "#791F1F" : lead.urgency==="moyen" ? "#633806" : "#27500A"],
                ["💬 Sentiment", ({"en_colere":"😡 En colère","frustre":"😕 Frustré","neutre":"😐 Neutre","satisfait":"😊 Satisfait"}[lead.sentiment]||lead.sentiment), "#F3F0FF", "#4C1D95"],
              ].map(([label, value, bg, color]) => (
                <div key={label} style={{ background:bg, borderRadius:10, padding:"10px", textAlign:"center" }}>
                  <p style={{ fontSize:11, color:"#718096", margin:"0 0 4px" }}>{label}</p>
                  <p style={{ fontSize:12, fontWeight:500, margin:0, color }}>{value || "-"}</p>
                </div>
              ))}
            </div>

            {/* Solution */}
            <div style={{ background:"#EAF3DE", borderRadius:10, padding:"12px 14px", marginBottom:14, border:"0.5px solid #c6e2a8" }}>
              <p style={{ fontSize:11, color:"#27500A", margin:"0 0 6px", fontWeight:500 }}>💡 Solution proposée</p>
              <p style={{ fontSize:13, color:"#173404", margin:0, lineHeight:1.6 }}>{lead.suggestedSolution || "-"}</p>
            </div>

            {/* Réponse IA */}
            <div style={{ background:"#E6F1FB", borderRadius:10, padding:"12px 14px", border:"0.5px solid #a8c8f0" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                <p style={{ fontSize:11, color:"#0C447C", margin:0, fontWeight:500 }}>✍️ Réponse rédigée par l'IA</p>
                <button
                  onClick={() => navigator.clipboard.writeText(lead.draftResponse)}
                  style={{ fontSize:11, padding:"3px 8px", borderRadius:6, border:"0.5px solid #a8c8f0", background:"#fff", cursor:"pointer", color:"#0C447C" }}
                >
                  📋 Copier
                </button>
              </div>
              <p style={{ fontSize:13, color:"#042C53", margin:0, whiteSpace:"pre-wrap", lineHeight:1.7 }}>{lead.draftResponse || "-"}</p>
            </div>
          </>
        ) : (
          <div style={{ textAlign:"center", padding:"2rem", color:"#a0aec0" }}>
            <p style={{ fontSize:32, margin:"0 0 8px" }}>⏳</p>
            <p style={{ fontSize:14, margin:0 }}>Les agents IA analysent ce message...</p>
            <p style={{ fontSize:12, margin:"4px 0 0" }}>Rafraîchissement automatique toutes les 4 secondes</p>
          </div>
        )}

        {/* Statut */}
        <div style={{ marginTop:14, paddingTop:14, borderTop:"0.5px solid #e2e8f0", display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:12, color:"#718096" }}>Statut :</span>
          <span style={{ fontSize:12, fontWeight:500, padding:"3px 10px", borderRadius:99,
            background: lead.status==="nouveau" ? "#E6F1FB" : lead.status==="en_cours" ? "#FAEEDA" : "#EAF3DE",
            color: lead.status==="nouveau" ? "#0C447C" : lead.status==="en_cours" ? "#633806" : "#27500A"
          }}>
            {lead.status==="nouveau" ? "🆕 Nouveau" : lead.status==="en_cours" ? "⏳ En cours" : "✅ Résolu"}
          </span>
          <span style={{ fontSize:11, color:"#a0aec0", marginLeft:"auto" }}>
            {new Date(lead.createdAt).toLocaleDateString("fr-FR", { day:"2-digit", month:"short", hour:"2-digit", minute:"2-digit" })}
          </span>
        </div>
      </div>
    </div>
  );
}
// function DetailModal({ lead, onClose }) {
//   if (!lead) return null;
//   const analyzed = lead.requestType && lead.requestType !== "non analysé";
//   return (
//     <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:50 }}>
//       <div style={{ background:"#fff", borderRadius:14, padding:"1.5rem", width:460, maxHeight:"80vh", overflowY:"auto", boxShadow:"0 20px 60px rgba(0,0,0,0.15)" }}>
//         <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
//           <span style={{ fontSize:15, fontWeight:500, color:"#1a202c" }}>{lead.customerName}</span>
//           <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", fontSize:18, color:"#718096" }}>✕</button>
//         </div>
//         <div style={{ background:"#f7fafc", borderRadius:8, padding:"10px 12px", marginBottom:12 }}>
//           <p style={{ fontSize:11, color:"#718096", margin:"0 0 4px" }}>Message original</p>
//           <p style={{ fontSize:13, margin:0, color:"#1a202c" }}>{lead.message}</p>
//         </div>
//         {analyzed ? (
//           <>
//             <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:12 }}>
//               {[["Type",lead.requestType],["Urgence",lead.urgency||"-"],["Sentiment",(SENTIMENT[lead.sentiment]||"")+" "+(lead.sentiment||"")]].map(([k,v]) => (
//                 <div key={k} style={{ background:"#f7fafc", borderRadius:8, padding:8, textAlign:"center" }}>
//                   <p style={{ fontSize:11, color:"#718096", margin:"0 0 2px" }}>{k}</p>
//                   <p style={{ fontSize:12, fontWeight:500, margin:0, color:"#1a202c" }}>{v}</p>
//                 </div>
//               ))}
//             </div>
//             <div style={{ background:"#EAF3DE", borderRadius:8, padding:"10px 12px", marginBottom:12 }}>
//               <p style={{ fontSize:11, color:"#27500A", margin:"0 0 4px" }}>💡 Solution proposée</p>
//               <p style={{ fontSize:13, color:"#173404", margin:0 }}>{lead.suggestedSolution || "-"}</p>
//             </div>
//             <div style={{ background:"#E6F1FB", borderRadius:8, padding:"10px 12px" }}>
//               <p style={{ fontSize:11, color:"#0C447C", margin:"0 0 4px" }}>✍️ Réponse rédigée par l'IA</p>
//               <p style={{ fontSize:13, color:"#042C53", margin:0, whiteSpace:"pre-wrap" }}>{lead.draftResponse || "-"}</p>
//             </div>
//           </>
//         ) : (
//           <p style={{ fontSize:13, color:"#a0aec0", fontStyle:"italic" }}>⏳ Les agents IA analysent ce message...</p>
//         )}
//       </div>
//     </div>
//   );
// }

export default function App() {
  const [leads, setLeads] = useState([]);
  const [showNew, setShowNew] = useState(false);
  const [selected, setSelected] = useState(null);
const fetchLeads = async () => {
    try { const r = await getLeads(); setLeads(r.data); } catch(e) {}
  };
  useEffect(() => {
    fetchLeads();
    const t = setInterval(fetchLeads, 4000);
    return () => clearInterval(t);
  }, []);
   // ── Auth ────────────────────────────────────────────────
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  // Si pas connecté → page de login
  if (!user) return <AuthPage onAuth={setUser} />;

  



  const handleCreate = async data => { await createLead(data); fetchLeads(); };
  const handleMove  = async (id, status) => { await updateLeadStatus(id, status); fetchLeads(); };

  const counts = {
    nouveau:  leads.filter(l => l.status === "nouveau").length,
    en_cours: leads.filter(l => l.status === "en_cours").length,
    resolu:   leads.filter(l => l.status === "resolu").length,
  };

  return (
    <div style={{ minHeight:"100vh", background:"#f7fafc", fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" }}>

      {/* Header */}
      <div style={{ background:"#fff", borderBottom:"0.5px solid #e2e8f0", padding:"0 1.5rem", display:"flex", alignItems:"center", justifyContent:"space-between", height:56 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32, height:32, background:"#185FA5", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:16 }}>📨</div>
          <span style={{ fontSize:17, fontWeight:500, color:"#1a202c" }}>Smart Lead Inbox</span>
        </div>
          <span style={{ fontSize:13, color:"#718096" }}>👋 {user.name}</span>

         <button onClick={handleLogout} style={{ fontSize:12, padding:"6px 12px", borderRadius:6, border:"0.5px solid #e2e8f0", background:"none", cursor:"pointer", color:"#718096" }}>
        Déconnexion
      </button>

        <button onClick={() => setShowNew(true)} style={{ display:"flex", alignItems:"center", gap:6, background:"#185FA5", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", fontSize:13, cursor:"pointer", fontWeight:500 }}>
          + Nouveau message
        </button>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", borderBottom:"0.5px solid #e2e8f0", background:"#fff" }}>
        {[["Nouveaux",counts.nouveau,"#185FA5"],["En cours",counts.en_cours,"#BA7517"],["Résolus",counts.resolu,"#3B6D11"]].map(([label,count,color]) => (
          <div key={label} style={{ padding:"1rem 1.5rem", borderRight:"0.5px solid #e2e8f0" }}>
            <p style={{ fontSize:12, color:"#718096", margin:"0 0 4px" }}>{label}</p>
            <p style={{ fontSize:24, fontWeight:500, margin:0, color }}>{count}</p>
          </div>
        ))}
      </div>

      {/* Kanban */}
      <div style={{ display:"flex", gap:14, padding:"1.25rem", overflowX:"auto" }}>
        {["nouveau","en_cours","resolu"].map(s => (
          <KanbanColumn key={s} status={s} leads={leads} onCardClick={setSelected} onMove={handleMove} />
        ))}
      </div>

      {showNew  && <NewLeadModal onClose={() => setShowNew(false)}  onCreate={handleCreate} />}
      {selected && <DetailModal  lead={selected}                    onClose={() => setSelected(null)} />}
    </div>
  );
}