import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/home.css";
import { getCategories } from "../services/ProduitService";

export default function Geovision() {
  const navigate = useNavigate();
  const location = useLocation();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getCategories()
      .then((res) => {
        const cats = res.data?.data || res.data || [];
        const filtered = cats.filter((c) => {
          const segment = (c.segment || "").toLowerCase();
          const image = (c.image || c.image_url || "").toLowerCase();
          const slug = (c.slug || "").toLowerCase();
          const name = (c.nom || "").toLowerCase();
          return (
            segment === "geovision" ||
            image.includes("geovision") ||
            slug.includes("geovision") ||
            name.includes("geovision")
          );
        });
        if (active) setCategories(filtered);
      })
      .catch(() => {
        if (active) setCategories([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const geovisionTypes = [
    { title: "Cameras IP & thermiques", desc: "Cameras fixes, dômes, PTZ et thermiques pour tous les environnements." },
    { title: "Enregistreurs & NVR", desc: "NVR haute capacité, stockage sécurisé et redondance." },
    { title: "VMS & analytics", desc: "Logiciel de gestion vidéo, analyses IA, alertes intelligentes." },
    { title: "Controle d'acces", desc: "Badges, lecteurs, contrôle visiteurs et intégrations." },
    { title: "LPR / ANPR", desc: "Reconnaissance de plaques, barrières et parking." },
    { title: "PoE & réseau", desc: "Switches PoE, alimentation, extensions réseau." },
    { title: "Murs d'images", desc: "Moniteurs de supervision, affichage multi-écrans." },
    { title: "Accessoires", desc: "Supports, boitiers, câbles et modules complémentaires." },
  ];

  return (
    <div className="home geovision-page">
      <section className="geovision-hero">
        <div className="geovision-hero-inner">
          <div className="section-header">
            <h2>Geovision</h2>
            <p>Camera IP, controle d'acces, VMS, PoE, signaletique et accessoires.</p>
          </div>
          <div className="geovision-hero-actions">
            <button className="btn-primary" onClick={() => navigate("/contact")}>Parler a un expert</button>
            <button className="btn-secondary" onClick={() => navigate("/produits")}>Voir la boutique</button>
          </div>
        </div>
      </section>

      <section className="geovision-categories">
        <div className="section-header">
          <h2>Types d'equipements Geovision</h2>
          <p>Une gamme complete d'outils de surveillance et de securite.</p>
        </div>
        <div className="geovision-categories-grid">
          {geovisionTypes.map((item) => (
            <article key={item.title} className="geovision-card">
              <div className="geovision-card-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="geovision-categories">
        <div className="section-header">
          <h2>Catalogues par categorie</h2>
          <p>Explorez chaque gamme avec des fiches produits detaillees.</p>
        </div>
        <div className="geovision-categories-grid">
          {loading && (
            <div className="geovision-empty">
              <p>Chargement des categories...</p>
            </div>
          )}
          {!loading && categories.length === 0 && (
            <div className="geovision-empty">
              <p>Aucune categorie Geovision pour le moment.</p>
            </div>
          )}
          {!loading && categories.map((cat) => (
            <article key={cat.id_categorie || cat.id} className="geovision-card">
              <div className="geovision-card-image">
                <img
                  src={cat.image || cat.image_url || "/images/geovision/cam1.png"}
                  alt={cat.nom}
                  onError={(e) => { e.target.src = "/images/geovision/cam1.png"; }}
                />
              </div>
              <div className="geovision-card-body">
                <h3>{cat.nom}</h3>
                <p>{cat.description || "Solutions et equipements professionnels"}</p>
                <button className="btn-primary" onClick={() => navigate(`/geovision/categorie/${cat.id_categorie || cat.id}`, { state: { from: location.pathname + location.search } })}>
                  Explorer
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
