import React from "react";
import { Link } from "react-router-dom";
import "../styles/footer.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Footer() {
  const countries = [
    { code: "TG", name: "Togo", flag: "/flags/tg.png" },
    { code: "BJ", name: "Bénin", flag: "/flags/be.png" },
    { code: "BF", name: "Burkina Faso", flag: "/flags/bk.png" },
    { code: "CI", name: "Côte d’Ivoire", flag: "/flags/co.png" },
    { code: "NE", name: "Niger", flag: "/flags/ni.png" },
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        
        {/* LOGO + PAYS */}
        <div className="footer-section logo-section">
          <img src="/images/logo.png" alt="ISD AFRIK Logo" className="footer-logo" />
          <div className="footer-flags">
            {countries.map((c) => (
              <img key={c.code} src={c.flag} alt={c.name} title={c.name} className="footer-flag" />
            ))}
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="footer-section">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/formations">Formations</Link></li>
            <li><Link to="/produits">Produits</Link></li>
            <li><Link to="/projets">Projets</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p><i className="fas fa-envelope"></i> contact@isd-afrik.com</p>
          <p><i className="fas fa-phone"></i> +228 90 00 00 00</p>
        </div>

        {/* RESEAUX SOCIAUX */}
        <div className="footer-section">
          <h4>Suivez-nous</h4>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><i className="fab fa-facebook"></i></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><i className="fab fa-linkedin"></i></a>
            <a href="https://wa.me/22870738319" target="_blank" rel="noreferrer"><i className="fab fa-whatsapp"></i></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 Groupe ISD AFRIK – Présent au Togo, Bénin, Burkina Faso, Côte d’Ivoire et Niger.
      </div>
    </footer>
  );
}
