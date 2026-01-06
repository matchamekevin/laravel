import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const FormationDetail = () => {
  const { id } = useParams();
  const [formation, setFormation] = useState(null);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/formations/${id}`)
      .then(res => setFormation(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!formation) return <p>Chargement...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{formation.titre}</h1>
      <img src={formation.images[0]?.url} alt={formation.images[0]?.alt} className="w-full h-60 object-cover rounded my-4" />
      <p>{formation.description}</p>
      <p><strong>Pays :</strong> {formation.pays?.nom_pays}</p>

      {/* Formulaire d'inscription ici */}
      <form className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Inscription</h2>
        <input type="text" placeholder="Nom complet" className="block mb-2 p-2 border rounded w-full" />
        <input type="email" placeholder="Email" className="block mb-2 p-2 border rounded w-full" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">S'inscrire</button>
      </form>
    </div>
  );
};

export default FormationDetail;
