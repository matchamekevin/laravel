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

  const [country, setCountry] = useState("TG"); // valeur par défaut
  const [lang, setLang] = useState(localStorage.getItem("lang") || "fr");
  const [isOpen, setIsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [userName, setUserName] = useState(null);

  const accountRef = useRef();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ✅ Mapping id_pays → code ISO
  const countryMap = {
    "9": "TG", // Togo
    "10": "BJ", // Bénin
    "11": "BF", // Burkina Faso
    "12": "CI", // Côte d'Ivoire
    "13": "NE"  // Niger
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUserName(null);
    setCountry("TG"); // reset au pays par défaut
    navigate("/");
  };

  // 🔹 Synchroniser la langue avec i18n
  useEffect(() => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  }, [lang]);

  useEffect(() => {
    const updateUser = () => {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const userObj = JSON.parse(storedUser);

        const nom = userObj.nom || "";
        const prenom = userObj.prenom || "";
        const name = userObj.name || "";
        const fullName = nom && prenom ? `${nom} ${prenom}` : name;
        setUserName(fullName || null);

        if (userObj.id_pays) {
          const code = countryMap[userObj.id_pays] || "TG";
          setCountry(code);
        }

        if (userObj.langue) {
          setLang(userObj.langue);
        }
      } else {
        setUserName(null);
        setCountry("TG");
      }
    };

    updateUser();
    window.addEventListener("userUpdated", updateUser);
    return () => window.removeEventListener("userUpdated", updateUser);
  }, []);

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
      <div className="logo">
        <img src="/images/logo.png" alt="ISD AFRIK Logo" className="logo-img" />
      </div>

      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <i className="fas fa-bars"></i>
      </button>

      <nav className={`nav ${isOpen ? "open" : ""}`}>
        <Link to="/" className="nav-link"><i className="fas fa-home nav-icon"></i> {t("nav.home")}</Link>
        <Link to="/ingenierie" className="nav-link"><i className="fas fa-cogs nav-icon"></i> {t("nav.engineering")}</Link>
        <Link to="/solutions" className="nav-link"><i className="fas fa-lightbulb nav-icon"></i> {t("nav.solutions")}</Link>
        <Link to="/formations" className="nav-link"><i className="fas fa-graduation-cap nav-icon"></i> {t("nav.trainings")}</Link>
        <Link to="/produits" className="nav-link"><i className="fas fa-box-open nav-icon"></i> {t("nav.products")}</Link>
        <Link to="/projets" className="nav-link"><i className="fas fa-project-diagram nav-icon"></i> {t("nav.projects")}</Link>
        <Link to="/actualites" className="nav-link"><i className="fas fa-newspaper nav-icon"></i> {t("nav.news")}</Link>
        <Link to="/contact" className="nav-link"><i className="fas fa-envelope nav-icon"></i> {t("nav.contact")}</Link>

        {!token ? (
          <>
            <Link to="/register" className="nav-link"><i className="fas fa-user-plus nav-icon"></i> {t("auth.register")}</Link>
            <Link to="/login" className="nav-link"><i className="fas fa-sign-in-alt nav-icon"></i> {t("auth.login")}</Link>
          </>
        ) : (
          <div className="relative" ref={accountRef}>
            <div
              className="flex items-center gap-2 px-4 py-2 font-bold text-[#080F70] bg-white rounded-md cursor-pointer hover:bg-[#080F70] hover:text-white transition duration-200"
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
              <ul className="absolute left-0 mt-2 w-56 bg-white text-[#080F70] rounded-md shadow-lg max-h-60 overflow-y-auto z-50">
                <li onClick={() => { setAccountOpen(false); navigate("/profile"); }}>
                  <i className="fas fa-id-card"></i> {t("auth.profile")}
                </li>
                <li onClick={() => { setAccountOpen(false); navigate("/mes-commandes"); }}>
                  <i className="fas fa-box"></i> {t("auth.orders")}
                </li>
                <li onClick={() => { setAccountOpen(false); navigate("/mes-produits"); }}>
                  <i className="fas fa-flask"></i> {t("auth.myProducts")}
                </li>
                <li onClick={() => { setAccountOpen(false); navigate("/mes-formations"); }}>
                  <i className="fas fa-chalkboard-teacher"></i> {t("auth.myTrainings")}
                </li>
                <li onClick={() => { setAccountOpen(false); handleLogout(); }}>
                  <i className="fas fa-sign-out-alt"></i> {t("auth.logout")}
                </li>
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
  );
}