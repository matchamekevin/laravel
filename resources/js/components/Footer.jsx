import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#3b2f2f] text-gray-200 p-6 text-center">
      <div className="footer-links mb-2">
        <Link to="/apropos" className="footer-link">
          À propos
        </Link>
      </div>
      © 2025 Groupe ISD AFRIK – Tous droits réservés.
    </footer>
  );
}