import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import HotelCard from "../components/HotelCard";

const DESTINATIONS = [
  { ville: "Marrakech", image: 1, texte: "Médina, riads et jardins" },
  { ville: "Casablanca", image: 3, texte: "La métropole au bord de l'océan" },
  { ville: "Fès", image: 4, texte: "La plus ancienne médina du Maroc" },
  { ville: "Tanger", image: 5, texte: "Entre Atlantique et Méditerranée" },
  { ville: "Chefchaouen", image: 6, texte: "La ville bleue du Rif" },
];

const AVANTAGES = [
  { titre: "Prix clairs", texte: "Le total de votre séjour s'affiche avant de réserver." },
  { titre: "Réservation rapide", texte: "Choisissez vos dates et confirmez en quelques clics." },
  { titre: "Annulation simple", texte: "Retrouvez et annulez vos réservations depuis votre compte." },
];

export default function Accueil() {
  const navigate = useNavigate();
  const [ville, setVille] = useState("");
  const [meilleurs, setMeilleurs] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/hotels")
      .then((res) => res.json())
      .then((data) => setMeilleurs(data.slice(0, 3)))
      .catch(() => {});
  }, []);

  const rechercher = (e) => {
    e.preventDefault();
    navigate(ville ? `/hotels?ville=${ville}` : "/hotels");
  };

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <h1>Réservez votre séjour au Maroc en quelques clics</h1>
          <p>Des riads de Marrakech aux hôtels de Tanger, comparez et réservez au meilleur prix.</p>

          <form className="hero__search" onSubmit={rechercher}>
            <select value={ville} onChange={(e) => setVille(e.target.value)} aria-label="Destination">
              <option value="">Toutes les destinations</option>
              {DESTINATIONS.map((d) => (
                <option key={d.ville} value={d.ville}>{d.ville}</option>
              ))}
            </select>
            <button className="btn-primary">Rechercher</button>
          </form>
        </div>
      </section>

      <section className="section">
        <h2>Destinations populaires</h2>
        <div className="destinations">
          {DESTINATIONS.map((d) => (
            <Link key={d.ville} to={`/hotels?ville=${d.ville}`} className="destination">
              <img
                src={`/hotels/${d.image}.jpg`}
                alt={d.ville}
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
        <h2>Les hôtels les mieux notés</h2>
        <div className="grid">
          {meilleurs.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
        <p className="section__more"><Link to="/hotels">Voir tous les hôtels</Link></p>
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
    </>
  );
}