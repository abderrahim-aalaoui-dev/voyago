import { useEffect, useState } from "react";
import HotelCard from "../components/HotelCard";
import { useSearchParams } from "react-router-dom";
import API from "../api";
const VILLES = ["Marrakech", "Casablanca", "Fès", "Tanger", "Chefchaouen"];

export default function Home() {
  const [hotels, setHotels] = useState([]);
  const [erreur, setErreur] = useState(false);
  const [params] = useSearchParams();
const [ville, setVille] = useState(params.get("ville") || "");
  const [prixMax, setPrixMax] = useState(1500);

  useEffect(() => {
    const params = new URLSearchParams();
    if (ville) params.set("ville", ville);
    params.set("prix_max", prixMax);

    fetch(`${API}/hotels?${params}`)
      .then((res) => res.json())
      .then((data) => {
        setHotels(data);
        setErreur(false);
      })
      .catch(() => setErreur(true));
  }, [ville, prixMax]);

  return (
    <main className="container">
      <h1>Nos hôtels</h1>

      <section className="filters">
        <label>
          Ville
          <select value={ville} onChange={(e) => setVille(e.target.value)}>
            <option value="">Toutes les villes</option>
            {VILLES.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </label>

        <label>
          Prix max : {prixMax} MAD
          <input
            type="range"
            min="300"
            max="1500"
            step="50"
            value={prixMax}
            onChange={(e) => setPrixMax(Number(e.target.value))}
          />
        </label>
      </section>

      {erreur && <p>Impossible de charger les hôtels.</p>}
      {!erreur && hotels.length === 0 && (
        <p>Aucun hôtel ne correspond. Augmentez le prix maximum ou changez de ville.</p>
      )}

      <div className="grid">
        {hotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </main>
  );
}