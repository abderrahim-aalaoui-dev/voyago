import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = "http://127.0.0.1:8000/api";
const VIDE = { nom: "", ville: "", etoiles: 4, prix: 600, note: 8 };
const TRAIN_VIDE = { depart: "", arrivee: "", jour: "", heure_depart: "08:00", heure_arrivee: "11:00", prix: 100, places: 40 };
const VILLES_TRAIN = ["Casablanca", "Rabat", "Marrakech", "Tanger", "Fès", "Agadir", "Kénitra", "Meknès", "Oujda"];
const liste = (d) => (Array.isArray(d) ? d : []);

export default function Admin() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [onglet, setOnglet] = useState("stats");
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [users, setUsers] = useState([]);
  const [trains, setTrains] = useState([]);
const [formTrain, setFormTrain] = useState(TRAIN_VIDE);
const [messageTrain, setMessageTrain] = useState(null);
  const [hotels, setHotels] = useState([]);
  const [form, setForm] = useState(VIDE);
  const [message, setMessage] = useState(null);
  const [q, setQ] = useState("");
  const [statut, setStatut] = useState("");

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: `Bearer ${token}`,
  };

  const charger = () => {
    fetch(`${API}/admin/stats`, { headers }).then((r) => r.json()).then(setStats);
    fetch(`${API}/admin/bookings`, { headers }).then((r) => r.json()).then((d) => setBookings(liste(d)));
    fetch(`${API}/admin/tickets`, { headers }).then((r) => r.json()).then((d) => setTickets(liste(d)));
    fetch(`${API}/admin/users`, { headers }).then((r) => r.json()).then((d) => setUsers(liste(d)));
    fetch(`${API}/hotels`).then((r) => r.json()).then((d) => setHotels(liste(d)));
    fetch(`${API}/admin/trains`, { headers }).then((r) => r.json()).then((d) => setTrains(liste(d)));
  };

  useEffect(() => {
    if (user?.is_admin) charger();
  }, []);

  if (!user?.is_admin) {
    return (
      <main className="container">
        <p>Cette page est réservée aux administrateurs.</p>
        <Link to="/">Retour à l'accueil</Link>
      </main>
    );
  }

  const filtrer = (elements) =>
    elements.filter((el) => {
      const texte = JSON.stringify(el).toLowerCase();
      const okRecherche = !q || texte.includes(q.toLowerCase());
      const okStatut = !statut || (el.statut || "").startsWith(statut);
      return okRecherche && okStatut;
    });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const ajouter = async (e) => {
    e.preventDefault();
    setMessage(null);
    const res = await fetch(`${API}/admin/hotels`, { method: "POST", headers, body: JSON.stringify(form) });
    const data = await res.json();
    if (!res.ok) return setMessage({ type: "erreur", text: data.message || "Ajout impossible." });
    setMessage({ type: "ok", text: "Hôtel ajouté." });
    setForm(VIDE);
    charger();
  };

  const supprimer = async (hotel) => {
    if (!window.confirm(`Supprimer ${hotel.nom} ?`)) return;
    await fetch(`${API}/admin/hotels/${hotel.id}`, { method: "DELETE", headers });
    charger();
  };
const changeTrain = (e) => setFormTrain({ ...formTrain, [e.target.name]: e.target.value });

const ajouterTrain = async (e) => {
  e.preventDefault();
  setMessageTrain(null);
  const res = await fetch(`${API}/admin/trains`, { method: "POST", headers, body: JSON.stringify(formTrain) });
  const data = await res.json();
  if (!res.ok) return setMessageTrain({ type: "erreur", text: data.message || "Ajout impossible." });
  setMessageTrain({ type: "ok", text: "Train ajouté." });
  setFormTrain(TRAIN_VIDE);
  charger();
};

const supprimerTrain = async (train) => {
  if (!window.confirm(`Supprimer ${train.depart} → ${train.arrivee} (${train.jour} ${train.heure_depart}) ?`)) return;
  await fetch(`${API}/admin/trains/${train.id}`, { method: "DELETE", headers });
  charger();
};
  const ONGLETS = [
    ["stats", "Statistiques"],
    ["hotels", "Hôtels"],
    ["bookings", "Réservations hôtels"],
    ["tickets", "Billets de train"],
    ["trains", "Trains"],
    ["users", "Utilisateurs"],
  ];

  return (
    <main className="container">
      <h1>Tableau de bord</h1>

      <div className="tabs">
        {ONGLETS.map(([cle, label]) => (
          <button key={cle} className={onglet === cle ? "tab tab--actif" : "tab"} onClick={() => setOnglet(cle)}>
            {label}
          </button>
        ))}
      </div>

      {onglet !== "stats" && (
        <div className="admin-filtres">
          <input
            placeholder="Rechercher (nom, email, téléphone, ville, trajet...)"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          {(onglet === "bookings" || onglet === "tickets") && (
            <select value={statut} onChange={(e) => setStatut(e.target.value)}>
              <option value="">Tous les statuts</option>
              <option value="confirm">Confirmés</option>
              <option value="annul">Annulés</option>
            </select>
          )}
        </div>
      )}

      {onglet === "stats" && stats && (
        <div className="stats">
          <div className="stat"><span>Hôtels</span><strong>{stats.hotels}</strong></div>
          <div className="stat"><span>Chambres</span><strong>{stats.chambres}</strong></div>
          <div className="stat"><span>Utilisateurs</span><strong>{stats.utilisateurs}</strong></div>
          <div className="stat"><span>Réservations hôtels</span><strong>{stats.reservations}</strong></div>
          <div className="stat"><span>Annulées</span><strong>{stats.annulees}</strong></div>
          <div className="stat"><span>Revenus hôtels</span><strong>{stats.revenus} MAD</strong></div>
          <div className="stat"><span>Billets de train</span><strong>{stats.billets}</strong></div>
          <div className="stat"><span>Revenus trains</span><strong>{stats.revenus_trains} MAD</strong></div>
        </div>
      )}

      {onglet === "hotels" && (
        <>
          <form className="admin-form" onSubmit={ajouter}>
            <input name="nom" placeholder="Nom" value={form.nom} onChange={change} required />
            <input name="ville" placeholder="Ville" value={form.ville} onChange={change} required />
            <input type="number" name="etoiles" min="1" max="5" value={form.etoiles} onChange={change} required />
            <input type="number" name="prix" min="1" value={form.prix} onChange={change} required />
            <input type="number" name="note" step="0.1" min="0" max="10" value={form.note} onChange={change} />
            <button className="btn-primary">Ajouter</button>
          </form>
          {message && <p className={message.type === "ok" ? "message-ok" : "auth-form__erreur"}>{message.text}</p>}

          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Nom</th><th>Ville</th><th>Étoiles</th><th>Prix</th><th></th></tr>
              </thead>
              <tbody>
                {filtrer(hotels).map((h) => (
                  <tr key={h.id}>
                    <td>{h.nom}</td><td>{h.ville}</td><td>{h.etoiles}</td><td>{h.prix} MAD</td>
                    <td><button className="btn-annuler" onClick={() => supprimer(h)}>Supprimer</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {onglet === "bookings" && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Client</th><th>Téléphone</th><th>Hôtel</th><th>Chambre</th><th>Dates</th><th>Total</th><th>Statut</th></tr>
            </thead>
            <tbody>
              {filtrer(bookings).map((b) => (
                <tr key={b.id}>
                  <td>{b.user?.name}<br /><small>{b.user?.email}</small></td>
                  <td>{b.telephone || "-"}</td>
                  <td>{b.hotel?.nom}<br /><small>{b.hotel?.ville}</small></td>
                  <td>{b.room?.type || "-"}</td>
                  <td>{b.date_arrivee.slice(0, 10)} → {b.date_depart.slice(0, 10)}</td>
                  <td>{b.prix_total} MAD</td>
                  <td>{b.statut === "annulee" ? "Annulée" : "Confirmée"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtrer(bookings).length === 0 && <p className="table-vide">Aucune réservation.</p>}
        </div>
      )}

      {onglet === "tickets" && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Client</th><th>Téléphone</th><th>Trajet</th><th>Date</th><th>Passagers</th><th>Total</th><th>Statut</th></tr>
            </thead>
            <tbody>
              {filtrer(tickets).map((t) => (
                <tr key={t.id}>
                  <td>{t.user?.name}<br /><small>{t.user?.email}</small></td>
                  <td>{t.telephone || "-"}</td>
                  <td>{t.train?.depart} → {t.train?.arrivee}</td>
                  <td>{t.train?.jour} · {t.train?.heure_depart}</td>
                  <td>{t.passagers}<br /><small>{(t.noms_passagers || []).join(", ")}</small></td>
                  <td>{t.prix_total} MAD</td>
                  <td>{t.statut === "annule" ? "Annulé" : "Confirmé"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtrer(tickets).length === 0 && <p className="table-vide">Aucun billet.</p>}
        </div>
      )}

      {onglet === "users" && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Inscrit le</th></tr>
            </thead>
            <tbody>
              {filtrer(users).map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.is_admin ? "Admin" : "Client"}</td>
                  <td>{u.created_at.slice(0, 10)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtrer(users).length === 0 && <p className="table-vide">Aucun utilisateur.</p>}
        </div>
      )}
      {onglet === "trains" && (
  <>
    <form className="admin-form" onSubmit={ajouterTrain}>
      <select name="depart" value={formTrain.depart} onChange={changeTrain} required>
        <option value="">Départ</option>
        {VILLES_TRAIN.map((v) => <option key={v}>{v}</option>)}
      </select>
      <select name="arrivee" value={formTrain.arrivee} onChange={changeTrain} required>
        <option value="">Arrivée</option>
        {VILLES_TRAIN.map((v) => <option key={v}>{v}</option>)}
      </select>
      <input type="date" name="jour" value={formTrain.jour} onChange={changeTrain} required />
      <input type="time" name="heure_depart" value={formTrain.heure_depart} onChange={changeTrain} required />
      <input type="time" name="heure_arrivee" value={formTrain.heure_arrivee} onChange={changeTrain} required />
      <input type="number" name="prix" min="1" placeholder="Prix MAD" value={formTrain.prix} onChange={changeTrain} required />
      <input type="number" name="places" min="1" max="500" placeholder="Places" value={formTrain.places} onChange={changeTrain} required />
      <button className="btn-primary">Ajouter</button>
    </form>
    {messageTrain && (
      <p className={messageTrain.type === "ok" ? "message-ok" : "auth-form__erreur"}>{messageTrain.text}</p>
    )}

    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Trajet</th><th>Date</th><th>Horaire</th><th>Prix</th><th>Places</th><th></th></tr>
        </thead>
        <tbody>
          {filtrer(trains).map((t) => (
            <tr key={t.id}>
              <td>{t.depart} → {t.arrivee}</td>
              <td>{t.jour}</td>
              <td>{t.heure_depart} – {t.heure_arrivee}</td>
              <td>{t.prix} MAD</td>
              <td>{t.places}</td>
              <td><button className="btn-annuler" onClick={() => supprimerTrain(t)}>Supprimer</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {filtrer(trains).length === 0 && <p className="table-vide">Aucun train à venir.</p>}
    </div>
  </>
)}
    </main>
  );
}