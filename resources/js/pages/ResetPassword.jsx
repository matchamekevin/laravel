import React, { useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import api from "../axios"; // 👉 fichier axios centralisé (baseURL = http://localhost:8000/api)

export default function ResetPassword() {
  const { token } = useParams();
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const translateMessage = (key) => {
    const messages = {
      "passwords.reset": "Votre mot de passe a été réinitialisé ✅",
      "passwords.token": "Le jeton de réinitialisation est invalide ❌",
      "passwords.user": "Aucun utilisateur trouvé avec cet email ❌",
    };
    return messages[key] || key;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await api.post("/auth/reset-password", {
        email,
        token,
        password,
        password_confirmation: passwordConfirmation,
      });

      setMessage(translateMessage(res.data.message));
      setPassword("");
      setPasswordConfirmation("");

      // ✅ Redirection après succès avec message
      setTimeout(() => {
        navigate("/login", {
          state: { success: "Mot de passe réinitialisé ✅" },
        });
      }, 2000);
    } catch (err) {
      const msg = err.response?.data?.message || "Erreur inconnue ❌";
      setError(translateMessage(msg));
      setTimeout(() => setError(""), 4000);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">
          Réinitialiser le mot de passe
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Champ mot de passe */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Nouveau mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
            >
              {showPassword ? "👁️" : "🙈"}
            </span>
          </div>

          {/* Champ confirmation */}
          <div className="relative">
            <input
              type={showConfirmation ? "text" : "password"}
              placeholder="Confirmer le mot de passe"
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
            <span
              onClick={() => setShowConfirmation(!showConfirmation)}
              className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
            >
              {showConfirmation ? "👁️" : "🙈"}
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition duration-200"
          >
            Réinitialiser
          </button>
        </form>

        {message && <p className="text-green-600 mt-4">{message}</p>}
        {error && <p className="text-red-600 mt-4">{error}</p>}
      </div>
    </div>
  );
}