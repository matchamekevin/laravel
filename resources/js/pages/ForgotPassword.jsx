import React, { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const API_BASE = "http://localhost:8000";
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // ✅ Traduction des messages Laravel
  const translateMessage = (key) => {
    const messages = {
      "passwords.sent": "Lien envoyé à votre email ✅",
      "passwords.user": "Aucun utilisateur trouvé avec cet email ❌",
      "passwords.throttled": "Veuillez patienter avant de réessayer ❌",
      "passwords.token": "Le jeton de réinitialisation est invalide ❌",
      "passwords.reset": "Votre mot de passe a été réinitialisé ✅",
    };
    return messages[key] || key;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await axios.post(`${API_BASE}/api/auth/forgot-password`, { email });
      setMessage(res.data.message);
      setEmail(""); // ✅ vider le champ email

      // ✅ effacer le message après 3 secondes
      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (err) {
      const msg = err.response?.data?.message || "Erreur inconnue ❌";
      setError(msg);

      // ✅ effacer l’erreur après 3 secondes
      setTimeout(() => {
        setError("");
      }, 3000);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">
          Mot de passe oublié
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            placeholder="Votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
          />
          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition duration-200"
          >
            Envoyer le lien
          </button>
        </form>

        {message && <p className="text-green-600 mt-4">{translateMessage(message)}</p>}
        {error && <p className="text-red-600 mt-4">{translateMessage(error)}</p>}
      </div>
    </div>
  );
}