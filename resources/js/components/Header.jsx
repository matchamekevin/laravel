import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";
import CountrySelector from "./CountrySelector";
import LanguageSelector from "./LanguageSelector";
import "../styles/header.css";
import "../../css/app.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Header() {
  const { t } = useTranslation();

  const [country, setCountry] = useState("TG");
  const [lang, setLang] = useState(localStorage.getItem("lang") || "fr");
  const [isOpen, setIsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [userName, setUserName] = useState(null);

  const accountRef = useRef();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const countryMap = {
    "9": "TG",
    "10": "BJ",
    "11": "BF",
    "12": "CI",
    "13": "NE",
    "99": "OT",
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUserName(null);
    setCountry("TG");
    navigate("/");
  };

  useEffect(() => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  }, [lang]);

  useEffect(() => {
    const updateUser = () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const u = JSON.parse(storedUser);
        setUserName(`${u.nom || ""} ${u.prenom || ""}`.trim() || u.name);
        setCountry(countryMap[u.id_pays] || "TG");
        setLang(u.langue || lang);
      }
    };
    updateUser();
  }, []);

  useEffect(() => {
    const close = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <>
      {/* ===== CSS INTÉGRÉ (remplace Tailwind) ===== */}
      <style>{`
        .account-wrapper {
          position: relative;
        }

        .account-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          font-weight: bold;
          color: #080F70;
          background: #ffffff;
          border-radius: 6px;
          cursor: pointer;
          transition: background-color 0.2s, color 0.2s;
        }

        .account-btn:hover {
          background-color: #080F70;
          color: #ffffff;
        }

        .account-menu {
          position: absolute;
          left: 0;
          margin-top: 8px;
          width: 224px;
          background: #ffffff;
          color: #080F70;
          border-radius: 6px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          max-height: 240px;
          overflow-y: auto;
          z-index: 50;
          padding: 4px 0;
        }

        .account-menu li {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          cursor: pointer;
          font-size: 14px;
          transition: background-color 0.2s, color 0.2s;
        }

        .account-menu li:hover {
          background-color: #f3f4f6;
          color: #1e3a8a;
        }

        .account-menu i {
          width: 18px;
          text-align: center;
        }
      `}</style>

      <header className="header">
        <div className="logo">
          <img src="/images/logo.png" alt="ISD AFRIK Logo" className="logo-img" />
        </div>

        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <i className="fas fa-bars"></i>
        </button>

        <nav className={`nav ${isOpen ? "open" : ""}`}>
          <Link to="/" className="nav-link"><i className="fas fa-home"></i> {t("nav.home")}</Link>
          <Link to="/ingenierie" className="nav-link"><i className="fas fa-cogs"></i> {t("nav.engineering")}</Link>
          <Link to="/solutions" className="nav-link"><i className="fas fa-lightbulb"></i> {t("nav.solutions")}</Link>
          <Link to="/formations" className="nav-link"><i className="fas fa-graduation-cap"></i> {t("nav.trainings")}</Link>
          <Link to="/produits" className="nav-link"><i className="fas fa-box-open"></i> {t("nav.products")}</Link>
          <Link to="/projets" className="nav-link"><i className="fas fa-project-diagram"></i> {t("nav.projects")}</Link>
          <Link to="/actualites" className="nav-link"><i className="fas fa-newspaper"></i> {t("nav.news")}</Link>
          <Link to="/contact" className="nav-link"><i className="fas fa-envelope"></i> {t("nav.contact")}</Link>

          {!token ? (
            <>
              <Link to="/register" className="nav-link"><i className="fas fa-user-plus"></i> {t("auth.register")}</Link>
              <Link to="/login" className="nav-link"><i className="fas fa-sign-in-alt"></i> {t("auth.login")}</Link>
            </>
          ) : (
            <div className="account-wrapper" ref={accountRef}>
              <div
                className="account-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setAccountOpen(!accountOpen);
                }}
              >
                <i className="fas fa-user-circle"></i>
                <span>{userName || t("auth.account")}</span>
                <i className={`fas fa-chevron-${accountOpen ? "up" : "down"}`}></i>
              </div>

              {accountOpen && (
                <ul className="account-menu">
                  <li onClick={() => navigate("/profile")}><i className="fas fa-id-card"></i> {t("auth.profile")}</li>
                  <li onClick={() => navigate("/mes-commandes")}><i className="fas fa-box"></i> {t("auth.orders")}</li>
                  <li onClick={() => navigate("/mes-produits")}><i className="fas fa-flask"></i> {t("auth.myProducts")}</li>
                  <li onClick={() => navigate("/mes-formations")}><i className="fas fa-chalkboard-teacher"></i> {t("auth.myTrainings")}</li>
                  <li onClick={handleLogout}><i className="fas fa-sign-out-alt"></i> {t("auth.logout")}</li>
                </ul>
              )}
            </div>
          )}
        </nav>

        <div className="selectors">
          <CountrySelector value={country} onChange={setCountry} />
          <LanguageSelector value={lang} onChange={setLang} />
        </div>
      </header>
    </>
  );
}
