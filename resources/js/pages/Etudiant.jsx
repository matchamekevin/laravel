import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/etudiant.css";

const Etudiant = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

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

  const formations = [
    { id: 1, titre: "Comptabilité & Immobilisations (CEFI)", duree: "48h", prix: "65.000 FCFA", categorie: "Logiciels de Gestion", image: "/images/formation/etudiant.jpg" },
    { id: 2, titre: "Gestion Commerciale & Stock (GC/GS)", duree: "48h", prix: "65.000 FCFA", categorie: "Logiciels de Gestion", image: "/images/commerce.jpg" },
    { id: 3, titre: "Paie & Ressources Humaines (GP/GRH)", duree: "48h", prix: "65.000 FCFA", categorie: "Logiciels de Gestion", image: "/images/rh.jpg" },
    { id: 4, titre: "Hôtellerie & Restauration (GH/GBR)", duree: "48h", prix: "65.000 FCFA", categorie: "Logiciels de Gestion", image: "/images/hotel.jpg" },
    { id: 5, titre: "Réformes SYSCOHADA Révisé", duree: "48h", prix: "65.000 FCFA", categorie: "Logiciels de Gestion", image: "/images/syscohada.jpg" },
    { id: 6, titre: "Microsoft Avancé (Excel & PowerPoint)", duree: "48h", prix: "65.000 FCFA", categorie: "Logiciels de Gestion", image: "/images/excel.jpg" },
    { id: 7, titre: "Conception Photoshop, InDesign, Illustrator", duree: "120h", prix: "100.000 FCFA", categorie: "Informatique", image: "/images/design.jpg" },
    { id: 8, titre: "Gestion Multimédia", duree: "120h", prix: "100.000 FCFA", categorie: "Informatique", image: "/images/multimedia.jpg" },
    { id: 9, titre: "Conception de Site Web (WordPress)", duree: "120h", prix: "100.000 FCFA", categorie: "Informatique", image: "/images/web.jpg" },
    { id: 10, titre: "Formation en Vidéo Surveillance", duree: "120h", prix: "100.000 FCFA", categorie: "Informatique", image: "/images/video.jpg" },
  ];

  const handleInscription = (id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      navigate(`/formations/${id}/register`);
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
          <div key={f.id} className="etudiant-card">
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
                onClick={() => handleInscription(f.id)}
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
