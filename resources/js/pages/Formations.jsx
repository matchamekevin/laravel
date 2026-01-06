import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/formation.css";

const Formations = () => {
  const navigate = useNavigate();

  const categories = [
    { key: "etudiant", label: "Étudiant", src: "/images/formation/etudiant.jpg", alt: "Formations pour étudiants" },
    { key: "particulier", label: "Particulier", src: "/images/formation/particulier.jpg", alt: "Formations pour particuliers" },
    { key: "entreprise", label: "Entreprise", src: "/images/formation/entreprise.jpg", alt: "Formations pour entreprises" }
  ];

  const handleClick = (cat) => {
    navigate(`/formations/${cat}`);
  };

  return (
    <div className="formations-home">
      <h1 className="page-title">Nos Formations</h1>
      <div className="categories-grid">
        {categories.map(cat => (
          <div
            key={cat.key}
            className="category-card"
            onClick={() => handleClick(cat.key)}
          >
            <img src={cat.src} alt={cat.alt} className="category-image" />
            <div className="overlay">
              <h2>{cat.label}</h2>
              <p>Cliquez pour voir toutes les formations {cat.label.toLowerCase()}.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Formations;
