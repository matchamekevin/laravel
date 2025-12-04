import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ pour redirection

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    mot_de_passe: ""
  });

  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const navigate = useNavigate(); // ✅ hook de React Router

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

        // ✅ Stocker le token si Laravel le renvoie
        if (res.data.token) {
          localStorage.setItem("token", res.data.token);
        }

        setSuccess("Connexion réussie ✅");

        // ✅ Redirection vers la page d'accueil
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
    <div className="min-h-screen bg-gray-100 pt-32 px-4">
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-2xl font-bold text-center text-orange-600 mb-6">
          Connexion
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="password"
            name="mot_de_passe"
            placeholder="Mot de passe"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <button
            type="submit"
            className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700 transition"
          >
            Se connecter
          </button>
        </form>

        {success && (
          <div className="mt-4 p-3 bg-green-100 text-green-700 rounded text-sm">
            ✅ {success}
          </div>
        )}
        {error && (
          <div className="mt-4 p-3 bg-red-100 text-red-700 rounded text-sm">
            ❌ {typeof error === "object" ? JSON.stringify(error) : error}
          </div>
        )}
      </div>
    </div>
  );
}