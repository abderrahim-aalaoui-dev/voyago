import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import HotelCard from "../components/HotelCard";
import API from "../api";
const BASE = import.meta.env.BASE_URL;
const VILLES = ["Marrakech", "Casablanca", "Fès", "Tanger", "Chefchaouen","Agadir", "Kénitra", "Meknès", "Oujda"];
const GARES = ["Casablanca", "Rabat", "Marrakech", "Tanger", "Fès","Agadir"," Kénitra", "Meknès", "Oujda"];

const DESTINATIONS = [
  { ville: "Marrakech", image: 1, texte: "Médina, riads et jardins" },
  { ville: "Casablanca", image: 3, texte: "La métropole au bord de l'océan" },
  { ville: "Fès", image: 4, texte: "La plus ancienne médina du Maroc" },
  { ville: "Tanger", image: 5, texte: "Entre Atlantique et Méditerranée" },
  { ville: "Chefchaouen", image: 6, texte: "La ville bleue du Rif" },
];

const TRAJETS = [
  { depart: "Casablanca", arrivee: "Rabat", prix: 55 },
  { depart: "Casablanca", arrivee: "Marrakech", prix: 140 },
  { depart: "Casablanca", arrivee: "Tanger", prix: 215 },
  { depart: "Rabat", arrivee: "Fès", prix: 120 },
];

const ETAPES = [
  { titre: "Cherchez", texte: "Choisissez votre ville, vos dates ou votre trajet." },
  { titre: "Comparez", texte: "Consultez les prix, les chambres et les places disponibles." },
  { titre: "Réservez", texte: "Confirmez en quelques clics, le total est affiché avant de payer." },
];

const AVANTAGES = [
  { titre: "Prix clairs", texte: "Le total de votre séjour ou de votre trajet s'affiche avant de confirmer." },
  { titre: "Disponibilité en direct", texte: "Les chambres et les places affichées sont celles qui restent vraiment." },
  { titre: "Annulation simple", texte: "Retrouvez et annulez vos réservations et vos billets depuis votre compte." },
];

export default function Accueil() {
  const navigate = useNavigate();
  const [ville, setVille] = useState("");
  const [train, setTrain] = useState({ depart: "", arrivee: "", jour: "" });
  const [meilleurs, setMeilleurs] = useState([]);

  useEffect(() => {
   fetch(`${API}/hotels`)
      .then((res) => res.json())
      .then((data) => setMeilleurs(data.slice(0, 3)))
      .catch(() => {});
  }, []);

  const changeTrain = (e) => setTrain({ ...train, [e.target.name]: e.target.value });

  const chercherHotels = (e) => {
    e.preventDefault();
    navigate(ville ? `/hotels?ville=${ville}` : "/hotels");
  };

  const chercherTrains = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(train).forEach(([k, v]) => v && params.set(k, v));
    navigate(`/trains?${params}`);
  };

  return (
    <>
      <section className="hero hero--grand">
        <div className="hero__content">
          <span className="hero__badge">Hôtels · Trains · Maroc</span>
          <h1>Découvrez le Maroc, réservez en quelques clics</h1>
          <p>Du riad de Marrakech au train pour Tanger : votre séjour et votre trajet, au même endroit.</p>
          <ul className="hero__points">
            <li>Prix affichés avant de payer</li>
            <li>Disponibilité en direct</li>
            <li>Annulation depuis votre compte</li>
          </ul>
        </div>
      </section>

      <section className="services">
        <form className="panel" onSubmit={chercherHotels}>
          <h2>Réserver un hôtel</h2>
          <p className="panel__texte">Riads et hôtels dans 5 villes, avec choix de la chambre.</p>
          <label>Destination
            <select value={ville} onChange={(e) => setVille(e.target.value)}>
              <option value="">Toutes les destinations</option>
              {VILLES.map((v) => <option key={v}>{v}</option>)}
            </select>
          </label>
          <button className="btn-primary">Voir les hôtels</button>
        </form>

        <form className="panel panel--train" onSubmit={chercherTrains}>
          <h2>Acheter un billet de train</h2>
          <p className="panel__texte">Casablanca, Rabat, Marrakech, Tanger, Fès.</p>
          <div className="panel__ligne">
            <label>Départ
              <select name="depart" value={train.depart} onChange={changeTrain}>
                <option value="">Toutes</option>
                {GARES.map((v) => <option key={v}>{v}</option>)}
              </select>
            </label>
            <label>Arrivée
              <select name="arrivee" value={train.arrivee} onChange={changeTrain}>
                <option value="">Toutes</option>
                {GARES.map((v) => <option key={v}>{v}</option>)}
              </select>
            </label>
          </div>
          <label>Date
            <input type="date" name="jour" value={train.jour} onChange={changeTrain} />
          </label>
          <button className="btn-primary">Voir les trains</button>
        </form>
      </section>

      <section className="section">
        <h2>Destinations populaires</h2>
        <div className="destinations destinations--grandes">
          {DESTINATIONS.map((d) => (
            <Link key={d.ville} to={`/hotels?ville=${d.ville}`} className="destination">
              <img
  src={`${BASE}hotels/${d.image}.webp`}
  alt={d.ville}
  width="400"
  height="300"
  loading="lazy"
  decoding="async"
  onError={(e) => (e.currentTarget.style.display = "none")}
/>
              
              <div className="destination__text">
                <strong>{d.ville}</strong>
                <span>{d.texte}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="banniere">
          <div className="banniere__texte">
            <span className="hero__badge">Billets de train</span>
            <h2>Voyagez d'une ville à l'autre, sans stress</h2>
            <p>Choisissez votre horaire, le nombre de passagers, et recevez votre billet immédiatement.</p>
            <Link to="/trains" className="btn-link">Voir les trains</Link>
          </div>
          <div className="banniere__image">
            <img src={`${BASE}train.webp`} alt="Train" loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")} />
          </div>
        </div>
        <div className="trajets">
          {TRAJETS.map((t) => (
            <Link
              key={`${t.depart}-${t.arrivee}`}
              to={`/trains?depart=${t.depart}&arrivee=${t.arrivee}`}
              className="trajet"
            >
              <span>{t.depart} → {t.arrivee}</span>
              <strong>dès {t.prix} MAD</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Les hôtels les mieux notés</h2>
        <div className="grid">
          {meilleurs.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
        <p className="section__more"><Link to="/hotels">Voir tous les hôtels</Link></p>
      </section>

      <section className="section">
        <h2>Comment ça marche</h2>
        <div className="etapes">
          {ETAPES.map((e, i) => (
            <div key={e.titre} className="etape">
              <span className="etape__num">{i + 1}</span>
              <h3>{e.titre}</h3>
              <p>{e.texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Pourquoi Voyago ?</h2>
        <div className="avantages">
          {AVANTAGES.map((a) => (
            <div key={a.titre} className="avantage">
              <h3>{a.titre}</h3>
              <p>{a.texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="cta-final">
          <h2>Prêt à partir ?</h2>
          <p>Trouvez votre hôtel ou votre billet de train en moins d'une minute.</p>
          <div className="cta-final__boutons">
            <Link to="/hotels" className="btn-link">Réserver un hôtel</Link>
            <Link to="/trains" className="btn-link btn-link--clair">Acheter un billet</Link>
          </div>
        </div>
      </section>
    </>
  );
}