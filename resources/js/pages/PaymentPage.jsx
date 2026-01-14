import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../styles/PaymentPage.css";

const PaymentPage = () => {
  const { id } = useParams(); // id_paiement
  const [paiement, setPaiement] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get(`http://localhost:8000/api/paiement/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setPaiement(res.data.paiement))
      .catch(() => setMessage("Erreur chargement paiement ❌"));
  }, [id]);

  const handlePay = async () => {
    try {
      // ⚡ Simulation d’appel vers CinetPay (callback backend)
      const res = await axios.post(
        "http://localhost:8000/api/paiement/callback",
        { reference_transaction: paiement.reference_transaction },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setMessage(res.data.message || "Paiement validé ✅");
    } catch (err) {
      console.error("Erreur API:", err.response?.data || err.message);
      setMessage("Erreur lors du paiement ❌");
    }
  };

  return (
    <div className="payment-page">
      {paiement ? (
        <>
          <h1>Paiement Formation</h1>
          <p><strong>Référence :</strong> {paiement.reference_transaction}</p>
          <p><strong>Montant :</strong> {parseInt(paiement.montant).toLocaleString()} FCFA</p>
          <p><strong>Statut :</strong> {paiement.statut_paiement}</p>

          {message && (
            <div
              className={`payment-message ${
                message.includes("✅") ? "success" : "error"
              }`}
            >
              <p>{message}</p>
            </div>
          )}

          <button className="btn-pay" onClick={handlePay}>
            💳 Payer maintenant
          </button>
        </>
      ) : (
        <p>{message || "Chargement en cours..."}</p>
      )}
    </div>
  );
};

export default PaymentPage;