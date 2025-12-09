import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  // ✅ State pour gérer les champs du formulaire
  const [formData, setFormData] = useState({
    email: "",
    mot_de_passe: ""
  });

  // ✅ State pour gérer les messages d'erreur et succès
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // ✅ State pour afficher/masquer le mot de passe
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const API_BASE = "http://localhost:8000"; // ton backend Laravel

  // ✅ Fonction pour mettre à jour les champs du formulaire
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // ✅ Fonction de soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      // 🔹 Étape 1 : envoi des identifiants au backend
      const res = await axios.post(`${API_BASE}/api/auth/login`, formData);

      if (res.data.token) {
        // 🔹 Étape 2 : stocker le token dans localStorage
        localStorage.setItem("token", res.data.token);

        // 🔹 Étape 3 : récupérer le profil utilisateur avec le token
        const profil = await axios.get(`${API_BASE}/api/auth/profile`, {
          headers: {
            Authorization: `Bearer ${res.data.token}`,
          },
        });

        // ✅ Vérification : logge ce que ton API renvoie
        console.log("Réponse profil :", profil.data);

        // 🔹 Certains backends renvoient { user: {...} }, d’autres renvoient directement {...}
        const user = profil.data.user ? profil.data.user : profil.data;

        if (user) {
          // ✅ Stocker l'utilisateur complet (nom, prenom, email, id_pays, etc.)
          localStorage.setItem("user", JSON.stringify(user));

          // ✅ Stocker le pays séparément si besoin (clé = id_pays)
          if (user.id_pays) {
            localStorage.setItem("pays", user.id_pays);
          }

          // ✅ Notifier le Header qu'un utilisateur est connecté
          window.dispatchEvent(new Event("userUpdated"));
        }
      }

      // 🔹 Étape 4 : message de succès + redirection
      setSuccess("Connexion réussie ✅");
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      console.error("Erreur Axios:", err);
      if (err.response && err.response.data) {
        setError(
          err.response.data.errors ||
          err.response.data.message ||
          "Erreur serveur"
        );
      } else {
        setError("Erreur réseau");
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">Connexion</h1>

        {/* ✅ Formulaire de connexion */}
        <form onSubmit={handleSubmit} className="login-form">
          {/* Champ email */}
          <div className="input-group">
            <i className="fas fa-envelope icon"></i>
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="input"
              required
            />
          </div>

          {/* Champ mot de passe */}
          <div className="input-group">
            <i className="fas fa-lock icon"></i>
            <input
              type={showPassword ? "text" : "password"}
              name="mot_de_passe"
              placeholder="Mot de passe"
              value={formData.mot_de_passe}
              onChange={handleChange}
              className="input"
              required
            />
            {/* Icône pour afficher/masquer le mot de passe */}
            <i
              className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"} toggle-icon`}
              onClick={() => setShowPassword(!showPassword)}
            ></i>
          </div>

          {/* Bouton de connexion */}
          <button type="submit" className="submit-btn">
            <i className="fas fa-sign-in-alt"></i> Se connecter
          </button>
        </form>

        {/* Lien mot de passe oublié */}
        <div className="forgot-password">
          <a href="/forgot-password" className="forgot-link">
            <i className="fas fa-question-circle"></i> Mot de passe oublié ?
          </a>
        </div>

        {/* Messages de succès ou d'erreur */}
        {success && <div className="success-msg">✅ {success}</div>}
        {error && (
          <div className="error-msg">
            ❌ {typeof error === "object" ? JSON.stringify(error) : error}
          </div>
        )}
      </div>
    </div>
  );
}