import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = "http://127.0.0.1:8000/api";

export default function Reservations() {
  const token = localStorage.getItem("token");
  const [bookings, setBookings] = useState([]);
  const [chargement, setChargement] = useState(true);

  const headers = { Accept: "application/json", Authorization: `Bearer ${token}` };

  const charger = () =>
    fetch(`${API}/bookings`, { headers })
      .then((res) => res.json())
      .then((data) => setBookings(Array.isArray(data) ? data : []))
      .finally(() => setChargement(false));

  useEffect(() => {
    if (token) charger();
  }, []);

  const annuler = async (id) => {
    await fetch(`${API}/bookings/${id}`, { method: "DELETE", headers });
    charger();
  };

  if (!token) {
    return (
      <main className="container">
        <p><Link to="/connexion">Connectez-vous</Link> pour voir vos réservations.</p>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>Mes réservations</h1>
      {chargement && <p>Chargement...</p>}
      {!chargement && bookings.length === 0 && (
        <p>Aucune réservation pour le moment. <Link to="/">Découvrir les hôtels</Link></p>
      )}

      <div className="bookings">
        {bookings.map((b) => (
          <article key={b.id} className="booking-card">
            <div>
              <h3>{b.hotel.nom} <small>({b.hotel.ville})</small></h3>
              <p>Du {b.date_arrivee.slice(0, 10)} au {b.date_depart.slice(0, 10)} · {b.personnes} pers.</p>
              <p><strong>{b.prix_total} MAD</strong> · {b.statut === "annulee" ? "Annulée" : "Confirmée"}</p>
            </div>
            {b.statut !== "annulee" && (
              <button className="btn-annuler" onClick={() => annuler(b.id)}>Annuler</button>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}