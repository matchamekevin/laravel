import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const API_BASE = "http://localhost:8000";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_BASE}/api/auth/change-password`,
        {
          old: oldPassword,
          new: newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            Accept: "application/json",
          },
        }
      );

      setSuccess(res.data.message);

      // ✅ Sécurité : déconnexion après succès
      setTimeout(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Erreur lors du changement du mot de passe"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          🔐 Changer le mot de passe
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Ancien mot de passe */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Ancien mot de passe
            </label>
            <input
              type={show ? "text" : "password"}
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              required
              className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Nouveau mot de passe */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Nouveau mot de passe
            </label>
            <input
              type={show ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
              className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Show password */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={show}
              onChange={() => setShow(!show)}
              className="rounded"
            />
            <span className="text-sm text-gray-600">
              Afficher les mots de passe
            </span>
          </div>

          {/* Messages */}
          {error && (
            <div className="text-red-600 text-sm bg-red-100 p-2 rounded">
              ❌ {error}
            </div>
          )}

          {success && (
            <div className="text-green-600 text-sm bg-green-100 p-2 rounded">
              ✅ {success}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
  <button
    type="submit"
    disabled={loading}
    className="flex-1 bg-blue-900 text-white py-2 rounded-lg 
               hover:bg-blue-800 transition disabled:opacity-50"
  >
    {loading ? "Modification..." : "Changer"}
  </button>

  <button
    type="button"
    onClick={() => navigate("/profile")}
    className="flex-1 bg-blue-100 text-blue-900 py-2 rounded-lg 
               hover:bg-blue-200 transition"
  >
    Annuler
  </button>
</div>

        </form>
        </div>
    </div>
  );
}