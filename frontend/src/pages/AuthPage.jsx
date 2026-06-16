import { useState } from "react";
import { login, register } from "../api";

export default function AuthPage({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = isLogin
        ? await login({ email: form.email, password: form.password })
        : await register(form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      onAuth(res.data.user);
    } catch (err) {
      setError(err.response?.data?.error || "Une erreur est survenue");
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight:"100vh", background:"#f7fafc", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" }}>
      <div style={{ background:"#fff", borderRadius:16, padding:"2rem", width:380, border:"0.5px solid #e2e8f0", boxShadow:"0 20px 60px rgba(0,0,0,0.08)" }}>

        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:"1.5rem" }}>
          <div style={{ width:36, height:36, background:"#185FA5", borderRadius:9, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:18 }}>📨</div>
          <span style={{ fontSize:18, fontWeight:500, color:"#1a202c" }}>Smart Lead Inbox</span>
        </div>

        <h2 style={{ fontSize:15, fontWeight:500, color:"#1a202c", margin:"0 0 1.5rem" }}>
          {isLogin ? "Connexion" : "Créer un compte"}
        </h2>

        <form onSubmit={submit} style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {!isLogin && (
            <input
              type="text" placeholder="Nom complet *" required
              value={form.name}
              onChange={e => setForm({...form, name:e.target.value})}
              style={inputStyle}
            />
          )}
          <input
            type="email" placeholder="Email *" required
            value={form.email}
            onChange={e => setForm({...form, email:e.target.value})}
            style={inputStyle}
          />
          <input
            type="password" placeholder="Mot de passe *" required
            value={form.password}
            onChange={e => setForm({...form, password:e.target.value})}
            style={inputStyle}
          />

          {error && (
            <p style={{ fontSize:12, color:"#E24B4A", margin:0, background:"#FCEBEB", padding:"8px 12px", borderRadius:8 }}>
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} style={{ padding:"10px", borderRadius:8, border:"none", background:"#185FA5", color:"#fff", cursor:"pointer", fontSize:14, fontWeight:500, marginTop:4, opacity:loading?0.6:1 }}>
            {loading ? "Chargement..." : isLogin ? "Se connecter" : "Créer le compte"}
          </button>
        </form>

        <p style={{ fontSize:13, color:"#718096", textAlign:"center", marginTop:"1rem" }}>
          {isLogin ? "Pas encore de compte ?" : "Déjà un compte ?"}{" "}
          <span onClick={() => setIsLogin(!isLogin)} style={{ color:"#185FA5", cursor:"pointer", fontWeight:500 }}>
            {isLogin ? "S'inscrire" : "Se connecter"}
          </span>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  padding:"9px 12px", border:"0.5px solid #e2e8f0",
  borderRadius:8, fontSize:13, outline:"none",
  width:"100%", boxSizing:"border-box",
};