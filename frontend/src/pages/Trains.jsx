import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

const API = "http://127.0.0.1:8000/api";
const VILLES = ["Casablanca", "Rabat", "Marrakech", "Tanger", "Fès"];

export default function Trains() {
  const token = localStorage.getItem("token");
  const [params] = useSearchParams();
const [filtres, setFiltres] = useState({
  depart: params.get("depart") || "",
  arrivee: params.get("arrivee") || "",
  jour: params.get("jour") || "",
});
  const [trains, setTrains] = useState([]);
  const [passagers, setPassagers] = useState(1);
  const [telephone, setTelephone] = useState("");
const [noms, setNoms] = useState([]);

const changeNom = (i, valeur) => {
  const copie = [...noms];
  copie[i] = valeur;
  setNoms(copie);
};
  const [message, setMessage] = useState(null);

  const charger = () => {
    const params = new URLSearchParams();
    Object.entries(filtres).forEach(([k, v]) => v && params.set(k, v));
    fetch(`${API}/trains?${params}`)
      .then((res) => res.json())
      .then((data) => setTrains(Array.isArray(data) ? data : []))
      .catch(() => setTrains([]));
  };

  useEffect(charger, [filtres]);

  const change = (e) => setFiltres({ ...filtres, [e.target.name]: e.target.value });

  const acheter = async (train) => {
    setMessage(null);
    const liste = Array.from({ length: passagers }, (_, i) => (noms[i] || "").trim());
if (!telephone.trim() || liste.some((n) => !n)) {
  return setMessage({ type: "erreur", text: "Renseignez le téléphone et le nom de chaque passager." });
}
    try {
      const res = await fetch(`${API}/tickets`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
       body: JSON.stringify({ train_id: train.id, passagers, telephone, noms_passagers: liste }),
      });
      const data = await res.json();
      if (!res.ok) setMessage({ type: "erreur", text: data.message || "Achat impossible." });
      else setMessage({ type: "ok", text: `Billet confirmé : ${data.prix_total} MAD.` });
      charger();
    } catch {
      setMessage({ type: "erreur", text: "Impossible de joindre le serveur." });
    }
  };

  return (
    <main className="container">
      <h1>Billets de train</h1>

      <section className="filters">
        <label>Départ
          <select name="depart" value={filtres.depart} onChange={change}>
            <option value="">Toutes</option>
            {VILLES.map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label>Arrivée
          <select name="arrivee" value={filtres.arrivee} onChange={change}>
            <option value="">Toutes</option>
            {VILLES.map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label>Date
          <input type="date" name="jour" value={filtres.jour} onChange={change} />
        </label>
        <label>Passagers
          <input type="number" min="1" max="6" value={passagers} onChange={(e) => setPassagers(Number(e.target.value))} />
        </label>
      </section>
      <section className="filters">
  <label>Téléphone
    <input type="tel" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
  </label>
  {Array.from({ length: passagers }, (_, i) => (
    <label key={i}>Passager {i + 1}
      <input
        placeholder="Nom complet"
        value={noms[i] || ""}
        onChange={(e) => changeNom(i, e.target.value)}
      />
    </label>
  ))}
</section>

      {message && (
        <p className={message.type === "ok" ? "message-ok" : "auth-form__erreur"}>
          {message.text}
          {message.type === "ok" && <> <Link to="/billets">Voir mes billets</Link></>}
        </p>
      )}

      {!token && <p><Link to="/connexion">Connectez-vous</Link> pour acheter un billet.</p>}
      {trains.length === 0 && <p>Aucun train ne correspond à votre recherche.</p>}

      <div className="trains">
        {trains.map((t) => (
          <article key={t.id} className="train-card">
            <div>
              <h3>{t.depart} → {t.arrivee}</h3>
              <p>{t.jour} · {t.heure_depart} – {t.heure_arrivee}</p>
              <p><small>{t.places_restantes} place(s) restante(s)</small></p>
            </div>
            <div className="train-card__droite">
              <strong>{t.prix} MAD</strong>
              <button
                className="btn-primary"
                disabled={!token || t.places_restantes < passagers}
                onClick={() => acheter(t)}
              >
                {t.places_restantes < passagers ? "Complet" : "Acheter"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}