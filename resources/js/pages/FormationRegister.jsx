import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/FormationRegister.css";

const FormationRegister = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formation, setFormation] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false); // ✅ AJOUTÉ

  const [formData, setFormData] = useState({
    responsable_nom: "",
    responsable_prenom: "",
    civilite: "",
    fonction: "",
    email: "",
    telephone: "",
    mobile: "",
    societe: "",
    adresse_societe: "",
    participants: [{ nom: "", prenom: "", fonction: "", contact: "", prix: "" }],
    facturation: "participant",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get(`http://localhost:8000/api/formations/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setFormation(res.data))
      .catch(() => setMessage("Erreur chargement formation ❌"));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleParticipantChange = (index, e) => {
    const { name, value } = e.target;
    const updated = [...formData.participants];
    updated[index][name] = value;
    setFormData((prev) => ({ ...prev, participants: updated }));
  };

  const addParticipant = () => {
    setFormData((prev) => ({
      ...prev,
      participants: [
        ...prev.participants,
        { nom: "", prenom: "", fonction: "", contact: "", prix: "" },
      ],
    }));
  };

  const removeParticipant = (index) => {
    if (formData.participants.length > 1) {
      const updated = formData.participants.filter((_, i) => i !== index);
      setFormData((prev) => ({ ...prev, participants: updated }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // ✅ Démarrer le loading
    
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    try {
      // ✅ ÉTAPE 1 : Enregistrer l'inscription
      const registerRes = await axios.post(
        `http://localhost:8000/api/formations/${id}/register`,
        {
          ...formData,
          id_utilisateur: user.id_utilisateur,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("Inscription réussie:", registerRes.data);
      setMessage(registerRes.data.message || "Inscription réussie ✅");

      // ✅ ÉTAPE 2 : Rediriger vers la page de paiement
      if (registerRes.data.paiement && registerRes.data.paiement.id_paiement) {
        navigate(`/paiement/${registerRes.data.paiement.id_paiement}`);
      } else {
        setMessage("Erreur: paiement non créé ❌");
        setLoading(false);
      }

    } catch (err) {
      console.error("Erreur API:", err.response?.data || err.message);
      setMessage(err.response?.data?.message || "Erreur lors de l'inscription ❌");
      setLoading(false);
    }
  };
  
  return (
    <div className="register-page">
      {formation ? (
        <>
          <header className="formation-header">
            <h1>📝 Inscription à la formation</h1>
            <h2>{formation.titre}</h2>
          </header>

          <div className="register-info">
            <div className="info-item">
              <i className="fas fa-clock"></i>
              <span><strong>Durée :</strong> {formation.duree}h</span>
            </div>
            <div className="info-item">
              <i className="fas fa-money-bill-wave"></i>
              <span><strong>Prix :</strong> {parseInt(formation.prix).toLocaleString()} FCFA</span>
            </div>
            <div className="info-item">
              <i className="fas fa-tag"></i>
              <span><strong>Catégorie :</strong> {formation.categorie}</span>
            </div>
          </div>

          {/* ✅ Message avec style success/error */}
          {message && (
            <div
              className={`register-message ${
                message.includes("✅") ? "success" : "error"
              }`}
            >
              <p>{message}</p>
            </div>
          )}

          {/* ✅ Formulaire complet */}
          <form onSubmit={handleSubmit} className="register-form">
            <section className="form-section">
              <h2>👤 Responsable de l'inscription</h2>
              <div className="form-grid">
                <input 
                  type="text" 
                  name="responsable_nom" 
                  placeholder="Nom *" 
                  required
                  onChange={handleChange} 
                />
                <input 
                  type="text" 
                  name="responsable_prenom" 
                  placeholder="Prénom *" 
                  required
                  onChange={handleChange} 
                />
                <select name="civilite" onChange={handleChange}>
                  <option value="">Civilité</option>
                  <option value="Monsieur">Monsieur</option>
                  <option value="Madame">Madame</option>
                  <option value="Mademoiselle">Mademoiselle</option>
                </select>
                <input 
                  type="text" 
                  name="fonction" 
                  placeholder="Fonction" 
                  onChange={handleChange} 
                />
                <input 
                  type="email" 
                  name="email" 
                  placeholder="Email *" 
                  required
                  onChange={handleChange} 
                />
                <input 
                  type="text" 
                  name="telephone" 
                  placeholder="Téléphone" 
                  onChange={handleChange} 
                />
                <input 
                  type="text" 
                  name="mobile" 
                  placeholder="Mobile" 
                  onChange={handleChange} 
                />
                <input 
                  type="text" 
                  name="societe" 
                  placeholder="Nom de société" 
                  onChange={handleChange} 
                />
                <input 
                  type="text" 
                  name="adresse_societe" 
                  placeholder="Adresse de la société" 
                  className="full-width"
                  onChange={handleChange} 
                />
              </div>
            </section>

            <section className="form-section">
              <h2>👥 Participant(s)</h2>
              {formData.participants.map((p, i) => (
                <div key={i} className="participant-block">
                  <div className="participant-header">
                    <h3>Participant {i + 1}</h3>
                    {formData.participants.length > 1 && (
                      <button 
                        type="button" 
                        className="btn-remove"
                        onClick={() => removeParticipant(i)}
                      >
                        <i className="fas fa-times"></i> Retirer
                      </button>
                    )}
                  </div>
                  <div className="form-grid">
                    <input 
                      type="text" 
                      name="nom" 
                      placeholder="Nom *" 
                      required
                      value={p.nom} 
                      onChange={(e) => handleParticipantChange(i, e)} 
                    />
                    <input 
                      type="text" 
                      name="prenom" 
                      placeholder="Prénom *" 
                      required
                      value={p.prenom} 
                      onChange={(e) => handleParticipantChange(i, e)} 
                    />
                    <input 
                      type="text" 
                      name="fonction" 
                      placeholder="Fonction" 
                      value={p.fonction} 
                      onChange={(e) => handleParticipantChange(i, e)} 
                    />
                    <input 
                      type="text" 
                      name="contact" 
                      placeholder="Contact" 
                      value={p.contact} 
                      onChange={(e) => handleParticipantChange(i, e)} 
                    />
                    <input 
                      type="number" 
                      name="prix" 
                      placeholder="Prix (optionnel)" 
                      value={p.prix} 
                      onChange={(e) => handleParticipantChange(i, e)} 
                    />
                  </div>
                </div>
              ))}
              <button 
                type="button" 
                className="btn-add-participant"
                onClick={addParticipant}
              >
                <i className="fas fa-plus"></i> Ajouter un participant
              </button>
            </section>

            <section className="form-section">
              <h2>💳 Facturation</h2>
              <div className="radio-group">
                <label className="radio-label">
                  <input 
                    type="radio" 
                    name="facturation" 
                    value="participant" 
                    checked={formData.facturation === "participant"} 
                    onChange={handleChange} 
                  />
                  <span>Au participant</span>
                </label>
                <label className="radio-label">
                  <input 
                    type="radio" 
                    name="facturation" 
                    value="societe" 
                    checked={formData.facturation === "societe"} 
                    onChange={handleChange} 
                  />
                  <span>À la société</span>
                </label>
              </div>
            </section>

            <div className="form-actions">
              <button 
                type="button" 
                className="btn-cancel"
                onClick={() => navigate(-1)}
              >
                Annuler
              </button>
              <button 
                type="submit" 
                className="btn-inscrire"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Traitement en cours...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check-circle"></i> Confirmer et payer
                  </>
                )}
              </button>
            </div>
          </form>
        </>
      ) : (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>{message || "Chargement en cours..."}</p>
        </div>
      )}
    </div>
  );
};

export default FormationRegister;