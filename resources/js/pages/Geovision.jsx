import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/home.css";
import "../styles/geovision-categories.css";
import { getCategories } from "../services/ProduitService";

export default function Geovision() {
  const navigate = useNavigate();
  const location = useLocation();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activePill, setActivePill] = useState("all");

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
    { id: 1000, title: "Cameras IP & thermiques", desc: "Cameras fixes, dômes, PTZ et thermiques pour tous les environnements.", image: "/images/geovision/cam1.png" },
    { id: 1001, title: "Enregistreurs & NVR", desc: "NVR haute capacité, stockage sécurisé et redondance.", image: "/images/geovision/cam1.png" },
    { id: 1002, title: "VMS & analytics", desc: "Logiciel de gestion vidéo, analyses IA, alertes intelligentes.", image: "/images/geovision/cam1.png" },
    { id: 1003, title: "Controle d'acces", desc: "Badges, lecteurs, contrôle visiteurs et intégrations.", image: "/images/geovision/cam1.png" },
    { id: 1004, title: "LPR / ANPR", desc: "Reconnaissance de plaques, barrières et parking.", image: "/images/geovision/cam1.png" },
    { id: 1005, title: "PoE & réseau", desc: "Switches PoE, alimentation, extensions réseau.", image: "/images/geovision/cam1.png" },
    { id: 1006, title: "Murs d'images", desc: "Moniteurs de supervision, affichage multi-écrans.", image: "/images/geovision/cam1.png" },
    { id: 1007, title: "Accessoires", desc: "Supports, boitiers, câbles et modules complémentaires.", image: "/images/geovision/cam1.png" },
  ];

  const geovisionProducts = [
    // Cameras IP & thermiques
    { id: 101, nom: "Caméra IP Dôme 2MP", type: "cameras ip & thermiques", description: "Dôme IP 2MP, zoom optique, PoE", image: "/images/geovision/cam1.png" },
    { id: 102, nom: "Caméra PTZ 4K", type: "cameras ip & thermiques", description: "PTZ 4K, 30x zoom, IR 150m", image: "/images/geovision/cam1.png" },
    { id: 103, nom: "Caméra Thermique 640p", type: "cameras ip & thermiques", description: "Thermique 640x512, détection de feu", image: "/images/geovision/cam1.png" },
    // Enregistreurs & NVR
    { id: 201, nom: "NVR 16 canaux 12MP", type: "enregistreurs & nvr", description: "NVR 16ch, 2x HDD 4TB, RAID", image: "/images/geovision/cam1.png" },
    { id: 202, nom: "NVR 32 canaux 4K", type: "enregistreurs & nvr", description: "NVR 32ch, 4TB RAID, redondance", image: "/images/geovision/cam1.png" },
    { id: 203, nom: "Enregistreur Compact", type: "enregistreurs & nvr", description: "Enregistreur 8ch compact, PoE", image: "/images/geovision/cam1.png" },
    // VMS & analytics
    { id: 301, nom: "VMS Professional", type: "vms & analytics", description: "Logiciel VMS illimité, IA intégrée", image: "/images/geovision/cam1.png" },
    { id: 302, nom: "Suite Analytics", type: "vms & analytics", description: "Analyse vidéo, comptage flux, détection", image: "/images/geovision/cam1.png" },
    // Controle d'acces
    { id: 401, nom: "Lecteur Badge RFID", type: "controle d'acces", description: "Lecteur RFID, sortie relai, LED", image: "/images/geovision/cam1.png" },
    { id: 402, nom: "Lecteur Biométrique", type: "controle d'acces", description: "Reconnaissance faciale/empreinte", image: "/images/geovision/cam1.png" },
    { id: 403, nom: "Gestion Visiteurs", type: "controle d'acces", description: "Logiciel contrôle accès intégré", image: "/images/geovision/cam1.png" },
    // LPR / ANPR
    { id: 501, nom: "Caméra LPR Full HD", type: "lpr / anpr", description: "Reconnaissance plaques, 30 fps", image: "/images/geovision/cam1.png" },
    { id: 502, nom: "Barrière ANPR", type: "lpr / anpr", description: "Barrière automatique, gestion parking", image: "/images/geovision/cam1.png" },
    // PoE & réseau
    { id: 601, nom: "Switch PoE 24 ports", type: "poe & réseau", description: "PoE+ 24p, 240W budget", image: "/images/geovision/cam1.png" },
    { id: 602, nom: "Injecteur PoE", type: "poe & réseau", description: "Injecteur simple 60W", image: "/images/geovision/cam1.png" },
    { id: 603, nom: "Câble RJ45 blindé", type: "poe & réseau", description: "Câble 305m, catégorie 6A", image: "/images/geovision/cam1.png" },
    // Murs d'images
    { id: 701, nom: "Moniteur 55\" CCTV", type: "murs d'images", description: "Moniteur 55\" Full HD, PoE", image: "/images/geovision/cam1.png" },
    { id: 702, nom: "Contrôleur Mur vidéo", type: "murs d'images", description: "Contrôleur 4K, 16 sorties HDMI", image: "/images/geovision/cam1.png" },
    // Accessoires
    { id: 801, nom: "Support mural ajustable", type: "accessoires", description: "Support aluminium, charge 3kg", image: "/images/geovision/cam1.png" },
    { id: 802, nom: "Boîtier protection IP67", type: "accessoires", description: "Boîtier aluminium IP67 pour outdoor", image: "/images/geovision/cam1.png" },
    { id: 803, nom: "Adaptateur PoE", type: "accessoires", description: "Adaptateur PoE 12V 2A", image: "/images/geovision/cam1.png" },
  ];

  const normalizedCategories = categories || [];
  const allItems = [
    ...geovisionTypes.map(t => ({ ...t, id: t.id, nom: t.title, description: t.desc, type: "gamme", image: t.image })),
    ...normalizedCategories.map(c => ({ ...c, type: "categorie", nom: c.nom, description: c.description })),
    ...geovisionProducts
  ];
  
  const visibleCategories = allItems.filter((item) => {
    const name = (item.nom || "").toLowerCase();
    const type = (item.type || "").toLowerCase();
    const key = (item.slug || item.nom || "").toLowerCase();
    
    const matchesPill = activePill === "all" ? true : 
      key.includes(activePill) || 
      name.includes(activePill) ||
      type.includes(activePill);
    
    const matchesSearch = searchQuery ? name.includes(searchQuery.toLowerCase()) || (item.description || "").toLowerCase().includes(searchQuery.toLowerCase()) : true;
    
    return matchesPill && matchesSearch;
  });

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
        <div className="pp-container pp-hero">
          <div className="pp-heading">
            <svg viewBox="0 0 24 24" className="pp-heading-icon" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path><path d="M20 3v4"></path><path d="M22 5h-4"></path><path d="M4 17v2"></path><path d="M5 18H3"></path></svg>
            <h2>Catalogues par categorie</h2>
          </div>

          <div className="pp-category-pills" role="tablist" aria-label="Catégories principales">
            <button type="button" className={`pp-pill ${activePill === 'all' ? 'is-active' : ''}`} aria-pressed={activePill === 'all'} title="Toutes catégories" onClick={() => { setActivePill('all'); setSearchQuery(''); }}>Toutes</button>
            {categories.slice(0,6).map((c) => {
              const key = (c.slug || c.nom || '').toLowerCase();
              return (
                <button
                  key={c.id_categorie || c.id}
                  type="button"
                  className={`pp-pill ${activePill === key ? 'is-active' : ''}`}
                  title={c.nom}
                  onClick={() => { setActivePill(key); setSearchQuery(''); }}
                >{c.nom}</button>
              );
            })}
            {geovisionTypes.map((t) => {
              const pillKey = (t.title || '').toLowerCase();
              return (
                <button
                  key={`type-${pillKey}`}
                  type="button"
                  className={`pp-pill ${activePill === pillKey ? 'is-active' : ''}`}
                  title={t.title}
                  onClick={() => { setActivePill(pillKey); setSearchQuery(''); }}
                >{t.title}</button>
              );
            })}
          </div>

          <div className="pp-search-wrap">
            <div className="pp-search">
              <svg viewBox="0 0 24 24" className="pp-search-icon" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
              <input
                className="pp-search-input"
                placeholder="Rechercher"
                aria-label="Rechercher des produits"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="pp-filters-wrap">
            <div className="pp-filters-mobile">
              <div className="pp-filters-mobile-top">
                <button type="button" className="pp-filter-btn">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><line x1="21" x2="14" y1="4" y2="4"></line><line x1="10" x2="3" y1="4" y2="4"></line><line x1="21" x2="12" y1="12" y2="12"></line><line x1="8" x2="3" y1="12" y2="12"></line><line x1="21" x2="16" y1="20" y2="20"></line><line x1="12" x2="3" y1="20" y2="20"></line><line x1="14" x2="14" y1="2" y2="6"></line><line x1="8" x2="8" y1="10" y2="14"></line><line x1="16" x2="16" y1="18" y2="22"></line></svg>
                  Filtres
                  <svg className="pp-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
                </button>
                <span className="pp-count">{loading ? '...' : Math.max(0, visibleCategories.length) + ' résultats'}</span>
              </div>
            </div>
            <div className="pp-filters-desktop">
              <svg viewBox="0 0 24 24" className="pp-filter-icon" aria-hidden="true"><line x1="21" x2="14" y1="4" y2="4"></line><line x1="10" x2="3" y1="4" y2="4"></line><line x1="21" x2="12" y1="12" y2="12"></line><line x1="8" x2="3" y1="12" y2="12"></line><line x1="21" x2="16" y1="20" y2="20"></line><line x1="12" x2="3" y1="20" y2="20"></line><line x1="14" x2="14" y1="2" y2="6"></line><line x1="8" x2="8" y1="10" y2="14"></line><line x1="16" x2="16" y1="18" y2="22"></line></svg>
              <div className="pp-filters-row">
                <select>
                  <option value="">Tout</option>
                  {categories.map((c) => (
                    <option key={c.id_categorie || c.id} value={c.id_categorie || c.id}>{c.nom}</option>
                  ))}
                  {geovisionTypes.map((t) => (
                    <option key={`opt-${t.title}`} value={t.title}>{t.title}</option>
                  ))}
                </select>
                <select>
                  <option value="all">Tous états</option>
                  <option value="disponible">Disponible</option>
                  <option value="occasion">Occasion</option>
                </select>
                <select>
                  <option value="recent">Plus récents</option>
                  <option value="nom_asc">Nom A-Z</option>
                  <option value="nom_desc">Nom Z-A</option>
                </select>
              </div>
              <span className="pp-count">{loading ? '...' : Math.max(0, visibleCategories.length) + ' résultats'}</span>
            </div>
          </div>

          <div className="pp-grid" aria-label="Gammes Geovision">
            {geovisionTypes.map((type) => (
              <article key={type.id} className="pp-card">
                <a className="pp-image-wrap" href={`#/geovision/gamme/${type.id}`} onClick={(e) => { e.preventDefault(); navigate(`/geovision/gamme/${type.id}`, { state: { from: location.pathname + location.search } }); }}>
                  <img alt={type.title} className="pp-image" loading="lazy" src={type.image} onError={(e) => { e.target.src = "/images/geovision/cam1.png"; }} />
                  <div className="pp-image-overlay"></div>
                  <span className="pp-badge pp-badge--neuf">Catégorie</span>
                  <div className="pp-img-actions">
                    <button className="pp-icon-btn pp-icon-btn--fav" type="button" aria-label="Ajouter aux favoris" onClick={(e) => e.preventDefault()}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                    </button>
                    <button className="pp-icon-btn pp-icon-btn--view" type="button" aria-label="Aperçu rapide" onClick={(e) => e.preventDefault()}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    </button>
                  </div>
                </a>
                <div className="pp-body">
                  <h3 className="pp-title">{type.title}</h3>
                  <p className="pp-desc">{type.desc}</p>
                  <div className="pp-footer-row">
                    <button className="pp-add-btn" onClick={() => navigate(`/geovision/gamme/${type.id}`, { state: { from: location.pathname + location.search } })}>Explorer →</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
