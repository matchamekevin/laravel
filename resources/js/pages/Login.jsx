import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/login.css"; // ✅ Import du fichier CSS

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    mot_de_passe: ""
  });

  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showPassword, setShowPassword] = useState(false); // 👁️ état pour toggle mot de passe

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    axios
      .post("http://localhost:8000/api/auth/login", formData)
      .then((res) => {
        console.log("Status:", res.status);
        console.log("Réponse:", res.data);

        if (res.data.token) {
          localStorage.setItem("token", res.data.token);
        }

        setSuccess("Connexion réussie ✅");
        navigate("/");
      })
      .catch((err) => {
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
      });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">Connexion</h1>
        <form onSubmit={handleSubmit} className="login-form">
          {/* Champ email avec icône */}
          <div className="input-group">
            <i className="fas fa-envelope icon"></i>
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="input"
            />
          </div>

          {/* Champ mot de passe avec toggle 👁️ */}
          <div className="input-group">
            <i className="fas fa-lock icon"></i>
            <input
              type={showPassword ? "text" : "password"}
              name="mot_de_passe"
              placeholder="Mot de passe"
              value={formData.mot_de_passe}
              onChange={handleChange}
              className="input"
            />
            <i
              className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"} toggle-icon`}
              onClick={() => setShowPassword(!showPassword)}
            ></i>
          </div>

          <button type="submit" className="submit-btn">
            <i className="fas fa-sign-in-alt"></i> Se connecter
          </button>
        </form>

        {/* 🔗 Lien mot de passe oublié avec icône */}
        <div className="forgot-password">
          <a href="/forgot-password" className="forgot-link">
            <i className="fas fa-question-circle"></i> Mot de passe oublié ?
          </a>
        </div>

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