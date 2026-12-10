import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function Login({ onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [erreur, setErreur] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const envoyer = async (e) => {
    e.preventDefault();
    setErreur("");
    try {
     const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setErreur(data.message || "Connexion impossible.");
      onAuth(data);
      navigate("/");
    } catch {
      setErreur("Impossible de joindre le serveur.");
    }
  };

  return (
    <main className="container">
      <form className="auth-form" onSubmit={envoyer}>
        <h1>Se connecter</h1>
        <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
        <label>Mot de passe<input type="password" name="password" value={form.password} onChange={change} required /></label>
        {erreur && <p className="auth-form__erreur">{erreur}</p>}
        <button className="btn-primary">Se connecter</button>
        <p>Pas de compte ? <Link to="/inscription">Créer un compte</Link></p>
      </form>
    </main>
  );
}