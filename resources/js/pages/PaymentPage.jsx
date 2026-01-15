import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; // 👈 ajout useNavigate
import axios from "axios";
import "../styles/PaymentPage.css";

const PaymentPage = () => {
  const { id } = useParams(); // id_paiement
  const navigate = useNavigate(); // 👈 pour redirection
  const [paiement, setPaiement] = useState(null);
  const [message, setMessage] = useState("");
  const [typePaiement, setTypePaiement] = useState(""); // mobile ou carte
  const [sousMoyen, setSousMoyen] = useState(""); // flooz, tmoney, orange
  const [formData, setFormData] = useState({ numero: "", code: "", cardNumber: "", expiry: "", cvv: "" });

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
    if (typePaiement === "mobile" && !sousMoyen) {
      setMessage("Veuillez choisir un opérateur mobile ❌");
      return;
    }
    if (typePaiement === "mobile" && !formData.numero) {
      setMessage("Veuillez entrer votre numéro ❌");
      return;
    }
    if (typePaiement === "carte" && (!formData.cardNumber || !formData.expiry || !formData.cvv)) {
      setMessage("Veuillez remplir toutes les informations de la carte ❌");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8000/api/paiement/callback",
        {
          reference_transaction: paiement.reference_transaction,
          moyen_paiement: typePaiement === "mobile" ? sousMoyen : "carte",
          infos: formData, // ✅ envoyer les infos saisies
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setMessage(res.data.message || "Paiement validé ✅");
      setPaiement(res.data.paiement);
    } catch (err) {
      console.error("Erreur API:", err.response?.data || err.message);
      setMessage("Erreur lors du paiement ❌");
    }
  };

  return (
    <div className="payment-page">
      {paiement ? (
        <>
          <h1 className="payment-title">💳 Paiement de la formation</h1>
          <div className="payment-details">
            <p><strong>Référence :</strong> {paiement.reference_transaction}</p>
            <p><strong>Montant :</strong> {parseInt(paiement.montant).toLocaleString()} FCFA</p>
            <p><strong>Statut :</strong> {paiement.statut_paiement}</p>
          </div>

          {message && (
            <div className={`payment-message ${message.includes("✅") ? "success" : "error"}`}>
              <p>{message}</p>
            </div>
          )}

          {/* ✅ Si paiement en attente → afficher les options */}
          {paiement.statut_paiement === "en_attente" && (
            <>
              <h2 className="payment-subtitle">Choisissez votre type de paiement</h2>
              <div className="payment-options">
                <button
                  className={`option-btn ${typePaiement === "mobile" ? "selected" : ""}`}
                  onClick={() => { setTypePaiement("mobile"); setSousMoyen(""); }}
                >
                  📱 Mobile Money
                </button>
                <button
                  className={`option-btn ${typePaiement === "carte" ? "selected" : ""}`}
                  onClick={() => { setTypePaiement("carte"); setSousMoyen(""); }}
                >
                  💳 Carte Bancaire
                </button>
              </div>

              {/* ✅ Si Mobile Money choisi */}
              {typePaiement === "mobile" && (
                <div className="mobile-section">
                  <h3>Choisissez votre opérateur</h3>
                  <div className="sub-options">
                    {["flooz", "tmoney", "orange"].map((op) => (
                      <button
                        key={op}
                        className={`sub-btn ${sousMoyen === op ? "selected" : ""}`}
                        onClick={() => setSousMoyen(op)}
                      >
                        {op.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  {sousMoyen && (
                    <div className="form-grid">
                      <input
                        type="text"
                        placeholder="Numéro de téléphone"
                        value={formData.numero}
                        onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
                      />
                      <input
                        type="password"
                        placeholder="Code de sécurité"
                        value={formData.code}
                        onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* ✅ Si Carte Bancaire choisi */}
              {typePaiement === "carte" && (
                <div className="card-section">
                  <h3>Informations de la carte</h3>
                  <div className="form-grid">
                    <input
                      type="text"
                      placeholder="Numéro de carte"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    />
                    <input
                      type="text"
                      placeholder="Date d'expiration (MM/AA)"
                      value={formData.expiry}
                      onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                    />
                    <input
                      type="password"
                      placeholder="CVV"
                      value={formData.cvv}
                      onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                    />
                  </div>
                </div>
              )}

              <button className="btn-pay" onClick={handlePay}>
                ✅ Confirmer et payer
              </button>
            </>
          )}

          {/* ✅ Si paiement réussi → bouton Voir la facture */}
          {paiement.statut_paiement === "réussi" && (
            <button
              className="btn-facture"
              onClick={() => navigate(`/facture/${paiement.id_paiement}`)}
            >
              🧾 Voir la facture
            </button>
          )}
        </>
      ) : (
        <p>{message || "Chargement en cours..."}</p>
      )}
    </div>
  );
};

export default PaymentPage;