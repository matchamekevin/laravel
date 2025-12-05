import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import CountrySelector from "./CountrySelector";
import LanguageSelector from "./LanguageSelector";
import "../styles/header.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Header() {
  const [country, setCountry] = useState("TG");
  const [lang, setLang] = useState("fr");
  const [isOpen, setIsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const accountRef = useRef();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // ✅ Fermer le menu si clic en dehors
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <img src="/images/logo.png" alt="ISD AFRIK Logo" className="logo-img" />
      </div>

      {/* Hamburger */}
      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <i className="fas fa-bars"></i>
      </button>

      {/* Navigation */}
      <nav className={`nav ${isOpen ? "open" : ""}`}>
        <Link to="/" className="nav-link"><i className="fas fa-home nav-icon"></i> Accueil</Link>
        <Link to="/ingenierie" className="nav-link"><i className="fas fa-cogs nav-icon"></i> Ingénierie</Link>
        <Link to="/solutions" className="nav-link"><i className="fas fa-lightbulb nav-icon"></i> Solutions</Link>
        <Link to="/formations" className="nav-link"><i className="fas fa-graduation-cap nav-icon"></i> Formations</Link>
        <Link to="/produits" className="nav-link"><i className="fas fa-box-open nav-icon"></i> Produits</Link>
        <Link to="/projets" className="nav-link"><i className="fas fa-project-diagram nav-icon"></i> Projets</Link>
        <Link to="/actualites" className="nav-link"><i className="fas fa-newspaper nav-icon"></i> Actualités</Link>
        <Link to="/contact" className="nav-link"><i className="fas fa-envelope nav-icon"></i> Contact</Link>

        {!token ? (
          <>
            <Link to="/register" className="nav-link"><i className="fas fa-user-plus nav-icon"></i> Inscription</Link>
            <Link to="/login" className="nav-link"><i className="fas fa-sign-in-alt nav-icon"></i> Connexion</Link>
          </>
        ) : (
          <div className="relative" ref={accountRef}>
          {/* Bouton "Votre compte" */}
          <div
            className="flex items-center gap-2 px-4 py-2 font-bold text-[#080F70] bg-white rounded-md cursor-pointer hover:bg-[#080F70] hover:text-white transition duration-200"
            onClick={(e) => {
              e.stopPropagation();
              setAccountOpen(!accountOpen);
            }}
          >
            <i className="fas fa-user-circle"></i>
            <span>Votre compte</span>
            <i className={`fas fa-chevron-${accountOpen ? "up" : "down"}`}></i>
          </div>
        
          {/* Menu déroulant */}
          {accountOpen && (
            <ul className="absolute left-0 mt-2 w-56 bg-white text-[#080F70] rounded-md shadow-lg max-h-60 overflow-y-auto z-50">
              <li
                className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  setAccountOpen(false);
                  navigate("/profile");
                }}
              >
                <i className="fas fa-id-card"></i> Profil
              </li>
              <li
                className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  setAccountOpen(false);
                  navigate("/mes-commandes");
                }}
              >
                <i className="fas fa-box"></i> Mes commandes
              </li>
              <li
                className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  setAccountOpen(false);
                  navigate("/mes-produits");
                }}
              >
                <i className="fas fa-flask"></i> Mes produits
              </li>
              <li
                className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  setAccountOpen(false);
                  navigate("/mes-formations");
                }}
              >
                <i className="fas fa-chalkboard-teacher"></i> Mes formations
              </li>
              <li
                className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  setAccountOpen(false);
                  handleLogout();
                }}
              >
                <i className="fas fa-sign-out-alt"></i> Déconnexion
              </li>
            </ul>
          )}
        </div>
        )}
      </nav>

      {/* Sélecteurs */}
      <div className="selectors">
        <CountrySelector value={country} onChange={setCountry} />
        <LanguageSelector value={lang} onChange={setLang} />
      </div>
    </header>
  );
}