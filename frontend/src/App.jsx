import { useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Accueil from "./pages/Accueil";
import Home from "./pages/Home";
import HotelDetail from "./pages/HotelDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Reservations from "./pages/Reservations";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));

  const onAuth = ({ user, token }) => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token);
    setUser(user);
  };

  const deconnexion = async () => {
    try {
      await fetch("http://127.0.0.1:8000/api/logout", {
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
          {user ? (
            <>
              <Link to="/reservations">Mes réservations</Link>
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
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/connexion" element={<Login onAuth={onAuth} />} />
        <Route path="/inscription" element={<Register onAuth={onAuth} />} />
        <Route path="*" element={<main className="container"><p>Page introuvable.</p></main>} />
      </Routes>

      <footer className="footer">
        <div className="footer__inner">
          <strong>Voyago</strong>
          <span>Projet de démonstration · © 2026</span>
        </div>
      </footer>
    </>
  );
}