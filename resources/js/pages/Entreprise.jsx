import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/formation.css';

const Entreprise = () => {
  const navigate = useNavigate();

  return (
    <div className="category-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Formations pour Entreprises</h1>
          <p className="hero-subtitle">
            Boostez la performance de vos équipes avec des solutions de formation sur mesure et innovantes.
          </p>

          <button
            className="cta-button"
            onClick={() => navigate('/formations')}
          >
            Retour aux formations →
          </button>

        </div>
      </section>

      <section className="details-section">
        <h2>Pourquoi choisir nos formations pour entreprises ?</h2>
        <ul>
          <li>Formation intra-entreprise</li>
          <li>Programmes 100% personnalisés</li>
          <li>ROI mesurable et garanti</li>
          <li>Certification collective</li>
        </ul>
      </section>
    </div>
  );
};

export default Entreprise;
