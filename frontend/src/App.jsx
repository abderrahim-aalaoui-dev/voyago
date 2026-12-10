import { useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Accueil from "./pages/Accueil";
import Home from "./pages/Home";
import HotelDetail from "./pages/HotelDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Reservations from "./pages/Reservations";
import Trains from "./pages/Trains";
import Billets from "./pages/Billets";
import Admin from "./pages/Admin";
import "./App.css";
import API from "./api";

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));

  const onAuth = ({ user, token }) => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token);
    setUser(user);
  };

  const deconnexion = async () => {
    try {
     await fetch(`${API}/logout`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
    } catch {}
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <>
      <header className="navbar">
        <Link to="/" className="navbar__logo">Voyago</Link>
        <nav className="navbar__links">
          <Link to="/hotels">Hôtels</Link>
          <Link to="/trains">Trains</Link>
          {user ? (
            <>
              <Link to="/reservations">Mes réservations</Link>
              <Link to="/billets">Mes billets</Link>
              {user.is_admin && <Link to="/admin">Administration</Link>}
              <span>Bonjour, {user.name}</span>
              <button onClick={deconnexion}>Déconnexion</button>
            </>
          ) : (
            <>
              <Link to="/connexion">Connexion</Link>
              <Link to="/inscription" className="navbar__cta">Inscription</Link>
            </>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/hotels" element={<Home />} />
        <Route path="/hotels/:id" element={<HotelDetail />} />
        <Route path="/trains" element={<Trains />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/billets" element={<Billets />} />
        
        <Route path="/admin" element={<Admin />} />
        <Route path="/connexion" element={<Login onAuth={onAuth} />} />
        <Route path="/inscription" element={<Register onAuth={onAuth} />} />
        <Route path="*" element={<main className="container"><p>Page introuvable.</p></main>} />
      </Routes>

      <footer className="footer">
        <div className="footer__colonnes">
          <div>
            <strong>Voyago</strong>
            <p>Hôtels et billets de train au Maroc.</p>
          </div>
          <div>
            <h4>Explorer</h4>
            <Link to="/hotels">Hôtels</Link>
            <Link to="/trains">Trains</Link>
          </div>
          <div>
            <h4>Mon compte</h4>
            <Link to="/reservations">Mes réservations</Link>
            <Link to="/billets">Mes billets</Link>
          </div>
        </div>
        <div className="footer__bas">Projet de démonstration · © 2026 Voyago</div>
      </footer>
    </>
  );
}