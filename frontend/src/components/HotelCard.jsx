import { Link } from "react-router-dom";

export default function HotelCard({ hotel }) {
  return (
    <article className="hotel-card">
      <Link to={`/hotels/${hotel.id}`} className="hotel-card__image">
  <img
    src={hotel.image_url || `${import.meta.env.BASE_URL}hotels/${hotel.id}.webp`}
    alt={hotel.nom}
    onError={(e) => (e.currentTarget.style.display = "none")}
  />
  <span>{hotel.ville}</span>
</Link>
      <div className="hotel-card__body">
        <div className="hotel-card__top">
          <h3>
            <Link to={`/hotels/${hotel.id}`}>{hotel.nom}</Link>
          </h3>
          <span className="hotel-card__note">{hotel.note}</span>
        </div>
        <p className="hotel-card__stars">{"★".repeat(hotel.etoiles)}</p>
        <div className="hotel-card__bottom">
          <strong>{hotel.prix} MAD</strong>
          <Link to={`/hotels/${hotel.id}`} className="btn-link">
            Voir les détails
          </Link>
        </div>
      </div>
    </article>
  );
}