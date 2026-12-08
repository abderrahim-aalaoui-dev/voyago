import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = "http://127.0.0.1:8000/api";

export default function Billets() {
  const token = localStorage.getItem("token");
  const [billets, setBillets] = useState([]);
  const [chargement, setChargement] = useState(true);

  const headers = { Accept: "application/json", Authorization: `Bearer ${token}` };

  const charger = () =>
    fetch(`${API}/tickets`, { headers })
      .then((res) => res.json())
      .then((data) => setBillets(Array.isArray(data) ? data : []))
      .finally(() => setChargement(false));

  useEffect(() => {
    if (token) charger();
  }, []);

  const annuler = async (id) => {
    await fetch(`${API}/tickets/${id}`, { method: "DELETE", headers });
    charger();
  };

  if (!token) {
    return (
      <main className="container">
        <p><Link to="/connexion">Connectez-vous</Link> pour voir vos billets.</p>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>Mes billets</h1>
      {chargement && <p>Chargement...</p>}
      {!chargement && billets.length === 0 && (
        <p>Aucun billet pour le moment. <Link to="/trains">Rechercher un train</Link></p>
      )}

      <div className="bookings">
        {billets.map((b) => (
          <article key={b.id} className="booking-card">
            <div>
              <h3>{b.train.depart} → {b.train.arrivee}</h3>
              <p>{b.train.jour} · {b.train.heure_depart} – {b.train.heure_arrivee} · {b.passagers} passager(s)</p>
              <p><strong>{b.prix_total} MAD</strong> · {b.statut === "annule" ? "Annulé" : "Confirmé"}</p>
            </div>
            {b.statut !== "annule" && (
              <button className="btn-annuler" onClick={() => annuler(b.id)}>Annuler</button>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}