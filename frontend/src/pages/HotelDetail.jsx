import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API = "http://127.0.0.1:8000/api";

export default function HotelDetail() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [erreur, setErreur] = useState(false);
  const [form, setForm] = useState({ date_arrivee: "", date_depart: "", personnes: 2, telephone: "" });
  const [rooms, setRooms] = useState([]);
  const [roomId, setRoomId] = useState(null);
  const [message, setMessage] = useState(null);

  const token = localStorage.getItem("token");
  const aujourdhui = new Date().toISOString().slice(0, 10);

  const nuits =
    form.date_arrivee && form.date_depart
      ? Math.round((new Date(form.date_depart) - new Date(form.date_arrivee)) / 86400000)
      : 0;

  const chargerChambres = () => {
    if (nuits <= 0) {
      setRooms([]);
      return;
    }
    const params = new URLSearchParams({
      date_arrivee: form.date_arrivee,
      date_depart: form.date_depart,
    });
    fetch(`${API}/hotels/${id}/rooms?${params}`, { headers: { Accept: "application/json" } })
      .then((res) => res.json())
      .then((data) => setRooms(Array.isArray(data) ? data : []))
      .catch(() => setRooms([]));
  };

  useEffect(() => {
    fetch(`${API}/hotels/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setHotel)
      .catch(() => setErreur(true));
  }, [id]);

  useEffect(() => {
    setRoomId(null);
    chargerChambres();
  }, [id, form.date_arrivee, form.date_depart]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const chambreChoisie = rooms.find((r) => r.id === roomId);

  const reserver = async (e) => {
    e.preventDefault();
    setMessage(null);
    if (!roomId) return setMessage({ type: "erreur", text: "Choisissez une chambre." });
    try {
      const res = await fetch(`${API}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...form, room_id: roomId }),
      });
      const data = await res.json();
      if (!res.ok) {
        chargerChambres();
        return setMessage({ type: "erreur", text: data.message || "Réservation impossible." });
      }
      setMessage({ type: "ok", text: `Réservation confirmée : ${data.prix_total} MAD.` });
      setRoomId(null);
      chargerChambres();
    } catch {
      setMessage({ type: "erreur", text: "Impossible de joindre le serveur." });
    }
  };

  if (erreur) {
    return (
      <main className="container">
        <p>Cet hôtel est introuvable.</p>
        <Link to="/hotels">Retour aux hôtels</Link>
      </main>
    );
  }

  if (!hotel) return <main className="container"><p>Chargement...</p></main>;

  return (
    <main className="container">
      <Link to="/hotels" className="back">← Retour aux hôtels</Link>

      <div className="detail">
        <div className="detail__image">
          <img
            src={hotel.image_url || `${import.meta.env.BASE_URL}hotels/${hotel.id}.jpg`}
            alt={hotel.nom}
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <span>{hotel.ville}</span>
        </div>

        <div className="detail__info">
          <h1>{hotel.nom}</h1>
          <p className="hotel-card__stars">{"★".repeat(hotel.etoiles)}</p>
          <p>Note : <span className="hotel-card__note">{hotel.note}</span></p>
          <p className="detail__price">À partir de {Math.round(hotel.prix * 0.8)} MAD <small>par nuit</small></p>

          {token ? (
            <form className="booking-form" onSubmit={reserver}>
              <label>Arrivée
                <input type="date" name="date_arrivee" min={aujourdhui} value={form.date_arrivee} onChange={change} required />
              </label>
              <label>Départ
                <input type="date" name="date_depart" min={form.date_arrivee || aujourdhui} value={form.date_depart} onChange={change} required />
              </label>
              <label>Personnes
                <input type="number" name="personnes" min="1" max="10" value={form.personnes} onChange={change} required />
              </label>
              <label>Téléphone
  <input type="tel" name="telephone" value={form.telephone} onChange={change} required />
</label>

              {nuits > 0 && (
                <div className="rooms">
                  <strong>Chambres pour {nuits} nuit(s)</strong>
                  {rooms.map((room) => {
                    const trop = form.personnes > room.capacite;
                    const indispo = !room.disponible || trop;
                    return (
                      <label key={room.id} className={"room" + (indispo ? " room--indisponible" : "")}>
                        <input
                          type="radio"
                          name="room"
                          disabled={indispo}
                          checked={roomId === room.id}
                          onChange={() => setRoomId(room.id)}
                        />
                        <span>
                          {room.type} · {room.capacite} pers. · {room.prix_nuit} MAD/nuit
                          {!room.disponible && " · Complet"}
                          {room.disponible && trop && " · Trop petite"}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}

              {chambreChoisie && (
                <p><strong>Total : {nuits * chambreChoisie.prix_nuit} MAD</strong></p>
              )}

              <button className="btn-primary">Réserver maintenant</button>

              {message && (
                <p className={message.type === "ok" ? "message-ok" : "auth-form__erreur"}>
                  {message.text}
                  {message.type === "ok" && <> <Link to="/reservations">Voir mes réservations</Link></>}
                </p>
              )}
            </form>
          ) : (
            <p><Link to="/connexion">Connectez-vous</Link> pour réserver cet hôtel.</p>
          )}
        </div>
      </div>
    </main>
  );
}