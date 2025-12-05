import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/profile.css";

export default function Profile() {
  const [utilisateur, setUtilisateur] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8000/api/auth/profile", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    .then((res) => {
      console.log("Réponse API :", res.data); // Debug
      setUtilisateur(res.data);
    })
    .catch((err) => console.error("Erreur API :", err));
  }, []);

  if (!utilisateur) return <div className="profile-container">Chargement du profil...</div>;

  return (
    <div className="profile-container">
      {/* En-tête */}
      <div className="profile-header">
        <img
          src={utilisateur.avatar || "/images/avatar.png"}
          alt="Avatar"
          className="avatar"
        />
        <h1>Mon Profil</h1>
        <p>Bienvenue, {utilisateur.nom} {utilisateur.prenom}</p>
      </div>

      {/* Infos personnelles */}
      <div className="profile-info">
        <p><strong>Nom :</strong> {utilisateur.nom} {utilisateur.prenom}</p>
        <p><strong>Email :</strong> {utilisateur.email}</p>
        <p><strong>Téléphone :</strong> {utilisateur.telephone}</p>
        <p><strong>Rôle :</strong> {utilisateur.role}</p>
        <p><strong>Date de création :</strong> {utilisateur.created_at}</p>
      </div>

      {/* Formations */}
      <div className="profile-section">
        <h2>Mes Formations</h2>
        {utilisateur.formations && utilisateur.formations.length > 0 ? (
          <ul>
            {utilisateur.formations.map((f, i) => (
              <li key={i}>{f.titre} — {f.date}</li>
            ))}
          </ul>
        ) : (
          <p>Aucune formation enregistrée.</p>
        )}
      </div>

      {/* Produits */}
      <div className="profile-section">
        <h2>Mes Produits</h2>
        {utilisateur.produits && utilisateur.produits.length > 0 ? (
          <ul>
            {utilisateur.produits.map((p, i) => (
              <li key={i}>{p.nom} — {p.prix} FCFA</li>
            ))}
          </ul>
        ) : (
          <p>Aucun produit enregistré.</p>
        )}
      </div>

      {/* Commandes */}
      <div className="profile-section">
        <h2>Mes Commandes</h2>
        {utilisateur.commandes && utilisateur.commandes.length > 0 ? (
          <ul>
            {utilisateur.commandes.map((c, i) => (
              <li key={i}>Commande #{c.id} — {c.status}</li>
            ))}
          </ul>
        ) : (
          <p>Aucune commande enregistrée.</p>
        )}
      </div>
    </div>
  );
}