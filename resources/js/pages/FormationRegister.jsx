import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/FormationRegister.css";

const FormationRegister = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formation, setFormation] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get(`http://localhost:8000/api/formations/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setFormation(res.data))
      .catch(() => setMessage("Erreur chargement formation"));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    try {
      await axios.post(
        `http://localhost:8000/api/formations/${id}/register`,
        { id_utilisateur: user.id_utilisateur },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("Inscription réussie ✅");
      setTimeout(() => navigate("/profile"), 1500); // ⚡ redirection confirmée
    } catch (err) {
      console.error("Erreur API:", err.response?.data || err.message);
      setMessage("Erreur lors de l'inscription ❌");
    }
  };

  return (
    <div className="register-page">
      {formation ? (
        <>
          <header className="formation-header">
            <h1>{formation.titre}</h1>
          </header>

          <div className="register-info">
            <p><strong>Durée :</strong> {formation.duree}h</p>
            <p><strong>Prix :</strong> {formation.prix} FCFA</p>
            <p><strong>Catégorie :</strong> {formation.categorie}</p>
          </div>

          {/* ✅ Message d'inscription visible */}
          {message && (
            <div className="register-message">
              <p>{message}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="register-form">
            <button type="submit" className="btn-inscrire">
              Confirmer mon inscription
            </button>
          </form>

          <div className="formation-learn">
            <h2>Ce que vous allez apprendre</h2>
            <ul>
              <li>Maîtriser les outils et techniques liés à la formation</li>
              <li>Acquérir des compétences pratiques et certifiantes</li>
              <li>Comprendre les enjeux professionnels du domaine</li>
              <li>Être opérationnel dès la fin du module</li>
            </ul>
          </div>
        </>
      ) : (
        <p>{message || "Chargement en cours..."}</p>
      )}
    </div>
  );
};

export default FormationRegister;
