import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="bg-[#172243] text-white p-4 flex justify-between items-center">
            <div className="text-xl font-bold">
                ISD <span className="text-[#fb9c08]">AFRIK</span>
            </div>
            <nav className="hidden md:flex space-x-6">
                <Link to="/" className="hover:text-[#fb9c08]">Accueil</Link>
                <Link to="/solutions" className="hover:text-[#fb9c08]">Solutions</Link>
                <Link to="/formations" className="hover:text-[#fb9c08]">Formations</Link>
                <Link to="/projets" className="hover:text-[#fb9c08]">Projets</Link>
                <Link to="/actualites" className="hover:text-[#fb9c08]">Actualités</Link>
                <Link to="/contact" className="hover:text-[#fb9c08]">Contact</Link>
                <Link to="/register" className="hover:text-[#fb9c08]">Inscription</Link>
                <Link to="/login" className="hover:text-[#fb9c08]">Connexion</Link>
            </nav>
        </header>
    );
}