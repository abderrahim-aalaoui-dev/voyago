
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function Register({ onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [erreur, setErreur] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const envoyer = async (e) => {
    e.preventDefault();
    setErreur("");
    try {
     const res = await fetch(`${API}/register`,  {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setErreur(data.message || "Inscription impossible.");
      onAuth(data);
      navigate("/");
    } catch {
      setErreur("Impossible de joindre le serveur.");
    }
  };

  return (
    <main className="container">
      <form className="auth-form" onSubmit={envoyer}>
        <h1>Créer un compte</h1>
        <label>Nom<input name="name" value={form.name} onChange={change} required /></label>
        <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
        <label>Mot de passe (8 caractères minimum)
          <input type="password" name="password" value={form.password} onChange={change} required minLength={8} />
        </label>
        {erreur && <p className="auth-form__erreur">{erreur}</p>}
        <button className="btn-primary">Créer mon compte</button>
        <p>Déjà inscrit ? <Link to="/connexion">Se connecter</Link></p>
      </form>
    </main>
  );
}