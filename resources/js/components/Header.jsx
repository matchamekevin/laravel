import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CountrySelector from "./CountrySelector";
import LanguageSelector from "./LanguageSelector";
import "../styles/header.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Header() {
  const [country, setCountry] = useState("TG");
  const [lang, setLang] = useState("fr");
  const [isOpen, setIsOpen] = useState(false); // 👉 état pour ouvrir/fermer le menu

  const navigate = useNavigate();
  const token = localStorage.getItem("token"); // ✅ vérifier si connecté

  const handleLogout = () => {
    localStorage.removeItem("token"); // ✅ supprimer le token
    navigate("/"); // ✅ retour à l'accueil
  };

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <img src="/images/logo.png" alt="ISD AFRIK Logo" className="logo-img" />
      </div>

      {/* Bouton hamburger (visible sur mobile) */}
      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <i className="fas fa-bars"></i>
      </button>

      {/* Navigation avec icônes */}
      <nav className={`nav ${isOpen ? "open" : ""}`}>
        <Link to="/" className="nav-link">
          <i className="fas fa-home nav-icon"></i> Accueil
        </Link>
        <Link to="/ingenierie" className="nav-link">
          <i className="fas fa-cogs nav-icon"></i> Ingénierie
        </Link>
        <Link to="/solutions" className="nav-link">
          <i className="fas fa-lightbulb nav-icon"></i> Solutions
        </Link>
        <Link to="/formations" className="nav-link">
          <i className="fas fa-graduation-cap nav-icon"></i> Formations
        </Link>
        <Link to="/produits" className="nav-link">
          <i className="fas fa-box-open nav-icon"></i> Produits
        </Link>
        <Link to="/projets" className="nav-link">
          <i className="fas fa-project-diagram nav-icon"></i> Projets
        </Link>
        <Link to="/actualites" className="nav-link">
          <i className="fas fa-newspaper nav-icon"></i> Actualités
        </Link>
        <Link to="/contact" className="nav-link">
          <i className="fas fa-envelope nav-icon"></i> Contact
        </Link>

        {/* ✅ Condition : connecté ou pas */}
        {!token ? (
          <>
            <Link to="/register" className="nav-link">
              <i className="fas fa-user-plus nav-icon"></i> Inscription
            </Link>
            <Link to="/login" className="nav-link">
              <i className="fas fa-sign-in-alt nav-icon"></i> Connexion
            </Link>
          </>
        ) : (
          <>
            <Link to="/profile" className="nav-link">
              <i className="fas fa-user nav-icon"></i> Profil
            </Link>
            <button onClick={handleLogout} className="nav-link logout-btn">
              <i className="fas fa-sign-out-alt nav-icon"></i> Déconnexion
            </button>
          </>
        )}
      </nav>

      {/* Sélecteurs pays et langue */}
      <div className="selectors">
        <CountrySelector value={country} onChange={setCountry} />
        <LanguageSelector value={lang} onChange={setLang} />
      </div>
    </header>
  );
}