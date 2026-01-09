import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/etudiant.css";

const Etudiant = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [formations, setFormations] = useState([]);

  // ⚡ Vérification de l'authentification
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetch("http://localhost:8000/api/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data && (data.user || data.id)) {
            setIsAuthenticated(true);
            localStorage.setItem("user", JSON.stringify(data.user || data));
          } else {
            setIsAuthenticated(false);
          }
        })
        .catch(() => setIsAuthenticated(false));
    }
  }, []);

  // ⚡ Charger les formations depuis l'API
  useEffect(() => {
    axios.get("http://localhost:8000/api/formations")
      .then((res) => setFormations(res.data))
      .catch((err) => console.error("Erreur chargement formations:", err));
  }, []);

  // ⚡ Gestion inscription
  const handleInscription = (id_formation) => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      navigate(`/formations/${id_formation}/register`);
    }
  };

  return (
    <div className="etudiant-page">
      <section className="etudiant-hero">
        <h1>Formations pour Étudiants</h1>
        <p>Préparez votre avenir avec des formations certifiantes reconnues par les entreprises.</p>
      </section>

      <section className="etudiant-grid">
        {formations.map((f) => (
          <div key={f.id_formation} className="etudiant-card">
            <div
              className="etudiant-card-image"
              style={{ backgroundImage: `url(${f.image})` }}
            ></div>
            <div className="etudiant-card-body">
              <h3>{f.titre}</h3>
              <p><strong>Durée :</strong> {f.duree}</p>
              <p><strong>Prix :</strong> {f.prix}</p>
              <p><strong>Catégorie :</strong> {f.categorie}</p>

              <button
                className="btn-inscrire"
                onClick={() => handleInscription(f.id_formation)}
              >
                S’inscrire
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Etudiant;
