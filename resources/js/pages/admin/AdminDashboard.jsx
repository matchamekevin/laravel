import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("adminToken"); // ✅ récupère le token

    axios
      .get("/api/admin/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`, // ✅ ajoute le token
        },
      })
      .then((res) => setStats(res.data))
      .catch((err) => {
        setError(err.response?.data?.message || "Erreur d'accès au dashboard");
      });
  }, []);

  return (
    <>
      <style>{`
        .dashboard-wrapper { padding: 2rem; }
        .dashboard-title { font-size: 2rem; font-weight: bold; margin-bottom: 2rem; color: #0f1e4a; }
        .dashboard-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .card { background: white; padding: 1.5rem; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .card:hover { transform: translateY(-4px); box-shadow: 0 6px 16px rgba(0,0,0,0.15); }
        .card h2 { font-size: 1.2rem; font-weight: 600; margin-bottom: 0.5rem; color: #333; }
        .card p { font-size: 2rem; font-weight: bold; color: #0f1e4a; }
        .error { color: red; margin-top: 1rem; }
      `}</style>

      <div className="dashboard-wrapper">
        <h1 className="dashboard-title">Tableau de bord Admin</h1>

        {error && <p className="error">{error}</p>}

        <div className="dashboard-grid">
          <div className="card">
            <h2>Utilisateurs</h2>
            <p>{stats.utilisateurs_total}</p>
          </div>
          <div className="card">
            <h2>Admins</h2>
            <p>{stats.admins_total}</p>
          </div>
          <div className="card">
            <h2>Formations</h2>
            <p>{stats.formations_total}</p>
          </div>
        </div>
      </div>
    </>
  );
}