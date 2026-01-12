import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/formationDetails.css"; // Tu peux créer ce fichier CSS

const FormationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formation, setFormation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/formations/${id}`)
      .then((res) => {
        setFormation(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur:", err);
        setError("Formation non trouvée");
        setLoading(false);
      });
  }, [id]);

  const handleInscription = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      navigate(`/formations/${id}/register`);
    }
  };

  if (loading) {
    return (
      <div className="formation-details-loading">
        <p>Chargement...</p>
      </div>
    );
  }

  if (error || !formation) {
    return (
      <div className="formation-details-error">
        <h2>Erreur</h2>
        <p>{error || "Formation non trouvée"}</p>
        <button onClick={() => navigate(-1)}>Retour</button>
      </div>
    );
  }

  return (
    <div className="formation-details-page">
      <div className="formation-details-container">
        <button className="btn-back" onClick={() => navigate(-1)}>
          ← Retour
        </button>

        <div className="formation-details-header">
          <img
            src={formation.image}
            alt={formation.titre}
            className="formation-details-image"
          />
          <div className="formation-details-info">
            <h1>{formation.titre}</h1>
            <p className="formation-categorie">
              <strong>Catégorie :</strong> {formation.categorie}
            </p>
            <p className="formation-type">
              <strong>Type :</strong> {formation.type}
            </p>
          </div>
        </div>

        <div className="formation-details-body">
          <div className="formation-details-section">
            <h2>Description</h2>
            <p>{formation.description || "Aucune description disponible"}</p>
          </div>

          <div className="formation-details-section">
            <h2>Informations pratiques</h2>
            <ul>
              <li>
                <strong>Durée :</strong> {formation.duree} heures
              </li>
              <li>
                <strong>Prix :</strong> {parseInt(formation.prix).toLocaleString()} FCFA
              </li>
              <li>
                <strong>Niveau :</strong> {formation.niveau || "Tous niveaux"}
              </li>
            </ul>
          </div>

          <div className="formation-details-section">
            <h2>Objectifs</h2>
            <p>{formation.objectifs || "Objectifs à venir..."}</p>
          </div>

          <div className="formation-details-section">
            <h2>Prérequis</h2>
            <p>{formation.prerequis || "Aucun prérequis particulier"}</p>
          </div>

          <button className="btn-inscrire-details" onClick={handleInscription}>
            S'inscrire à cette formation
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormationDetails;