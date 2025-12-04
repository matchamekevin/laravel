import React, { useState } from "react";
import axios from "axios";

export default function Register() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    mot_de_passe: "",
    mot_de_passe_confirmation: "",
    role: "client",
    is_admin: false
  });

  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    axios
      .post("http://localhost:8000/api/auth/register", formData)
      .then((res) => {
        console.log("Status:", res.status);
        console.log("Réponse:", res.data);
        setSuccess(res.data.message || "Inscription réussie ✅");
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
          Créer un compte
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="nom"
            placeholder="Nom"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            name="prenom"
            placeholder="Prénom"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            name="telephone"
            placeholder="Téléphone"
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
          <input
            type="password"
            name="mot_de_passe_confirmation"
            placeholder="Confirmer mot de passe"
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="client">Client</option>
            <option value="admin">Admin</option>
          </select>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="is_admin"
              checked={formData.is_admin}
              onChange={handleChange}
              className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
            />
            <span>Admin ?</span>
          </label>
          <button
            type="submit"
            className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700 transition"
          >
            Inscription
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