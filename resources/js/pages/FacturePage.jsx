import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import jsPDF from "jspdf";
import "../styles/facture.css";

// 🔹 Fonction pour formater la date en heure locale automatique
function formatDate(dateString) {
  const options = { 
    year: "numeric", 
    month: "long", 
    day: "numeric", 
    hour: "2-digit", 
    minute: "2-digit" 
  };
  return new Date(dateString).toLocaleString("fr-FR", options);
}

function FacturePage() {
  const { id } = useParams();
  const [paiement, setPaiement] = useState(null);
  const [error, setError] = useState(null);

  // 🔹 Récupération des infos depuis Laravel
  useEffect(() => {
    axios.get(`http://localhost:8000/api/paiement/${id}`)
      .then((res) => {
        setPaiement(res.data.paiement);
      })
      .catch((err) => {
        console.error("Erreur API :", err);
        setError("Impossible de récupérer les informations du paiement.");
      });
  }, [id]);

  // 🔹 Génération du PDF
  const generatePDF = () => {
    if (!paiement) return;

    const doc = new jsPDF();

    const img = new Image();
    img.src = "/images/logo.png"; // ✅ logo dans public/images/logo.png
    img.onload = () => {
      doc.addImage(img, "PNG", 14, 10, 30, 30);

      doc.setFontSize(18);
      doc.text("Facture", 60, 20); // ✅ titre simplifié
      doc.setFontSize(12);

      doc.text("Numéro facture : FAC-" + paiement.id_paiement, 14, 50);
      doc.text("Référence : " + paiement.reference_transaction, 14, 60);
      doc.text("Date : " + formatDate(paiement.date_paiement), 14, 70);
      doc.text("Montant : " + paiement.montant + " FCFA", 14, 80);
      doc.text("Statut : " + paiement.statut_paiement, 14, 90);
      doc.text("Moyen : " + paiement.moyen_paiement, 14, 100);

      if (paiement.nom_formation) {
        doc.text("Formation : " + paiement.nom_formation, 14, 110);
      }

      doc.text("Merci pour votre confiance ", 14, 130);

      doc.save("facture_" + paiement.reference_transaction + ".pdf");
    };
  };

  if (error) return <p className="facture-error">{error}</p>;
  if (!paiement) return <p className="facture-loading">Chargement de la facture...</p>;

  return (
    <div className="facture-wrapper">
      <div className="facture-container">
        {/* ✅ Logo et titre sur la même ligne */}
        <div className="facture-header">
          <img src="/images/logo.png" alt="Logo ISD" className="facture-logo" />
          <h1 className="facture-title">Facture</h1>
        </div>

        <div className="facture-content">
          <p><strong>Numéro facture :</strong> FAC-{paiement.id_paiement}</p>
          <p><strong>Nom de la Formation :</strong> {paiement.formation?.titre}</p>
          <p><strong>Référence :</strong> {paiement.reference_transaction}</p>
          <p><strong>Date :</strong> {formatDate(paiement.date_paiement)}</p>
          <p><strong>Montant :</strong> {paiement.montant} FCFA</p>
          <p><strong>Statut :</strong> {paiement.statut_paiement}</p>
          <p><strong>Moyen de paiement :</strong> {paiement.moyen_paiement}</p>

          <p className="facture-thanks">Merci pour votre confiance </p>

          <button onClick={generatePDF} className="facture-button">
            📥 Télécharger en PDF
          </button>
        </div>
      </div>
    </div>
  );
}

export default FacturePage;