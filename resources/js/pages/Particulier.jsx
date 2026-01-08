import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/formation.css';

const Particulier = () => {
  const navigate = useNavigate();

  return (
    <div className="category-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Formations pour Particuliers</h1>
          <p className="hero-subtitle">
            Développez vos compétences professionnelles à votre rythme avec un accompagnement sur mesure.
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
        <h2>Pourquoi choisir nos formations pour particuliers ?</h2>
        <ul>
          <li>Horaires ultra-flexibles</li>
          <li>Apprentissage 100% pratique</li>
          <li>Suivi individualisé permanent</li>
          <li>Plateforme en ligne moderne</li>
        </ul>
      </section>
    </div>
  );
};

export default Particulier;
