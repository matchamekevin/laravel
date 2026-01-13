import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/FormationRegister.css";

const FormationRegister = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formation, setFormation] = useState(null);
  const [message, setMessage] = useState("");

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user")); // ⚡ récupérer l’utilisateur connecté

    try {
      const res = await axios.post(
        `http://localhost:8000/api/formations/${id}/register`,
        {
          ...formData,
          id_utilisateur: user.id_utilisateur, // ⚡ obligatoire pour le backend
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // ⚡ Utiliser le message du backend si dispo
      setMessage(res.data.message || "Inscription réussie ✅");
      setTimeout(() => navigate("/profile"), 1500);
    } catch (err) {
      console.error("Erreur API:", err.response?.data || err.message);
      setMessage("Erreur lors de l'inscription ❌");
    }
  };

  return (
    <div className="register-page">
      {formation ? (
        <>
          <header className="formation-header">
            <h1>{formation.titre}</h1>
          </header>

          <div className="register-info">
            <p><strong>Durée :</strong> {formation.duree}h</p>
            <p><strong>Prix :</strong> {formation.prix} FCFA</p>
            <p><strong>Catégorie :</strong> {formation.categorie}</p>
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
            <h2>Responsable de l'inscription</h2>
            <input type="text" name="responsable_nom" placeholder="Nom" onChange={handleChange} />
            <input type="text" name="responsable_prenom" placeholder="Prénom" onChange={handleChange} />
            <select name="civilite" onChange={handleChange}>
              <option value="">Civilité</option>
              <option value="Monsieur">Monsieur</option>
              <option value="Madame">Madame</option>
              <option value="Mademoiselle">Mademoiselle</option>
            </select>
            <input type="text" name="fonction" placeholder="Fonction" onChange={handleChange} />
            <input type="email" name="email" placeholder="Email" onChange={handleChange} />
            <input type="text" name="telephone" placeholder="Téléphone" onChange={handleChange} />
            <input type="text" name="mobile" placeholder="Mobile" onChange={handleChange} />
            <input type="text" name="societe" placeholder="Nom de société" onChange={handleChange} />
            <input type="text" name="adresse_societe" placeholder="Adresse de la société" onChange={handleChange} />

            <h2>Participant(s)</h2>
            {formData.participants.map((p, i) => (
              <div key={i} className="participant-block">
                <input type="text" name="nom" placeholder="Nom" value={p.nom} onChange={(e) => handleParticipantChange(i, e)} />
                <input type="text" name="prenom" placeholder="Prénom" value={p.prenom} onChange={(e) => handleParticipantChange(i, e)} />
                <input type="text" name="fonction" placeholder="Fonction" value={p.fonction} onChange={(e) => handleParticipantChange(i, e)} />
                <input type="text" name="contact" placeholder="Contact" value={p.contact} onChange={(e) => handleParticipantChange(i, e)} />
                <input type="text" name="prix" placeholder="Prix HT+" value={p.prix} onChange={(e) => handleParticipantChange(i, e)} />
              </div>
            ))}
            <button type="button" onClick={addParticipant}>+ Ajouter un participant</button>

            <h2>Facturation</h2>
            <label>
              <input type="radio" name="facturation" value="participant" checked={formData.facturation === "participant"} onChange={handleChange} />
              Au participant
            </label>
            <label>
              <input type="radio" name="facturation" value="societe" checked={formData.facturation === "societe"} onChange={handleChange} />
              A la société
            </label>

            <button type="submit" className="btn-inscrire">Confirmer mon inscription</button>
          </form>
        </>
      ) : (
        <p>{message || "Chargement en cours..."}</p>
      )}
    </div>
  );
};

export default FormationRegister;
