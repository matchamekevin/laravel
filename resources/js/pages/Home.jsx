import React, { useEffect, useState } from "react";
import "../styles/global.css";
import Footer from "../components/Footer";
import "../styles/home.css";

export default function Home() {
  const heroSlides = [
    { src: "/images/home/hero-1.jpg", alt: "Ingénierie et innovation ISD AFRIK" },
    { src: "/images/home/hero-2.jpg", alt: "Solutions sur mesure pour entreprises" },
    { src: "/images/home/hero-3.jpg", alt: "Formation et accompagnement" },
    { src: "/images/home/hero-4.jpg", alt: "Nos produits" },
  ];
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const whyUs = [
    { title: "Expertise et savoir-faire", desc: "Équipes qualifiées et processus maîtrisés.", icon: "🎓" },
    { title: "Solutions sur mesure", desc: "Adaptées à vos besoins métiers.", icon: "🧩" },
    { title: "Large gamme de services", desc: "De l’ingénierie à la formation.", icon: "🛠️" },
    { title: "Présence régionale et réactivité", desc: "Support local, délais réduits.", icon: "⚡" },
    { title: "Engagement envers la formation", desc: "Montée en compétence continue.", icon: "📈" },
    { title: "Fiabilité et qualité", desc: "Livrables testés et conformes.", icon: "✅" },
  ];

  const offers = [
    { 
      title: "Pack Digital Starter", 
      desc: "Site vitrine + hébergement 1 an", 
      price: "99 000 FCFA", 
    
      img: "/images/offers/offre1.jpg" 
    },
    { 
      title: "Pack Gestion PME", 
      desc: "ERP + formation utilisateurs", 
      price: "249 000 FCFA", 
      
      img: "/images/offers/offre2.jpg" 
    },
    { 
      title: "Pack Formation Express", 
      desc: "Modules certifiants en 2 semaines", 
      price: "149 000 FCFA", 
     
      img: "/images/offers/offre3.jpg" 
    },
  ];
  const promotions = [
    { title: "Promo Fin d’année", desc: "Réduction -20% sur nos solutions ERP", icon: "🎉" },
    { title: "Offre spéciale étudiants", desc: "Formations à moitié prix", icon: "📚" },
    { title: "Bonus partenaires", desc: "1 mois gratuit de support technique", icon: "🤝" },
  ];

  const sectors = [
    { title: "Ingénierie informatique", desc: "Architecture, dev, déploiement.", icon: "💻" },
    { title: "Solutions de gestion", desc: "ERP, CRM, BI, workflows.", icon: "📊" },
    { title: "Formations professionnelles", desc: "Certifiantes et pratiques.", icon: "🎓" },
    { title: "Projets digitaux", desc: "Sites, apps, intégrations.", icon: "🚀" },
    { title: "Conseil & audit", desc: "Sécurité, performance, qualité.", icon: "🧠" },
    { title: "Drones & pilotage", desc: "Cartographie, inspection, data.", icon: "🚁" },
  ];

  const collaborators = [
    "/images/collab-1.png","/images/collab-2.png","/images/collab-3.png",
    "/images/collab-4.png","/images/collab-5.png"
  ];

  const testimonials = [
    { name: "A. K.", role: "DG", text: "Service rapide et qualité au rendez-vous.", rating: 5 },
    { name: "M. D.", role: "Manager", text: "Équipe à l’écoute, solutions efficaces.", rating: 4 },
    { name: "E. S.", role: "Entrepreneur", text: "Formation utile et opérationnelle.", rating: 5 },
  ];

  const partners = [
    "/images/partner-1.png","/images/partner-2.png","/images/partner-3.png",
    "/images/partner-4.png","/images/partner-5.png"
  ];

  const featuredProducts = [
    { title: "Suite Gestion Pro", price: "299 000 FCFA", img: "/images/prod-1.jpg" },
    { title: "Module Formation LMS", price: "199 000 FCFA", img: "/images/prod-2.jpg" },
    { title: "Pack Site Corporate", price: "149 000 FCFA", img: "/images/prod-3.jpg" },
  ];

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        {heroSlides.map((s, i) => (
          <img key={i} src={s.src} alt={s.alt} className={`hero-slide ${i === slideIndex ? "active" : ""}`} />
        ))}
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>L’excellence au service de votre transformation digitale</h1>
          <p>Ingénierie, solutions sur mesure, formation et projets innovants pour accélérer votre croissance.</p>
          <div className="hero-buttons">
            <a href="#offers" className="btn-primary">Nos Offres</a>
            <a href="#products" className="btn-secondary">Voir nos produits</a>
          </div>
        </div>
      </section>

      <section className="why-visual">
  <h2>POURQUOI CHOISIR ISD AFRIK ?</h2>
  <div className="grid">
    {[
      { img: "/images/why/expertise.jpg", title: "EXPERTISE ET SAVOIR FAIRE", link: "/expertise" },
      { img: "/images/why/solution.jpg", title: "SOLUTIONS SUR MESURE", link: "/solutions" },
      { img: "/images/why/services.jpg", title: "LARGE GAMME DE SERVICES", link: "/services" },
      { img: "/images/why/presence.jpg", title: "PRESENCE REGIONALE ET REACTIVITE", link: "/presence" },
      { img: "/images/why/formation.jpg", title: "ENGAGEMENT ENVERS LA FORMATION", link: "/formations" }, 
      { img: "/images/why/fiabilite.jpg", title: "FIABILITE ET QUALITE", link: "/fiabilite" },
    ].map((item, idx) => (
      <a key={idx} href={item.link} className="card">
        <img src={item.img} alt={item.title} />
        <h3>{item.title}</h3>
      </a>
    ))}
  </div>
</section>

<section id="offers" className="offers">
  <h2>Nos Offres</h2>
  <div className="cards">
    {offers.map((o, idx) => (
      <div key={idx} className="card">
        {/* Image */}
        <img src={o.img} alt={o.title} className="card-img" />

        {/* Icône */}
        <div className="icon">{o.icon}</div>

        {/* Contenu */}
        <h3>{o.title}</h3>
        <p>{o.desc}</p>
        <p className="price">{o.price}</p>

        {/* Bouton */}
        <a href="/contact" className="btn-primary">Je profite</a>
      </div>
    ))}
  </div>
</section>

      {/* Promotions */}
      <section id="promotions" className="promotions">
        <h2>Promotions</h2>
        <div className="cards">
          {promotions.map((p, idx) => (
            <div key={idx} className="card highlight">
              <div className="icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <a href="/boutique" className="btn-secondary">Voir détails</a>
            </div>
          ))}
        </div>
      </section>

      {/* Secteurs */}
      <section id="sectors" className="sectors">
        <h2>Nos secteurs d’activité</h2>
        <div className="cards">
          {sectors.map((s, idx) => (
            <div key={idx} className="card">
              <div className="icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a href={`/secteur/${encodeURIComponent(s.title.toLowerCase())}`} className="link">En savoir plus</a>
            </div>
          ))}
        </div>
      </section>

      {/* Produits phares */}
      <section id="products" className="products">
        <h2>Produits phares</h2>
        <div className="cards">
          {featuredProducts.map((p, i) => (
            <div key={i} className="card">
              <img src={p.img} alt={p.title} className="product-img" />
              <h3>{p.title}</h3>
              <p>{p.price}</p>
              <div className="actions">
                <a href={`/produit/${i}`} className="btn-primary">Voir</a>
                <a href="/boutique" className="btn-secondary">Boutique</a>
              </div>
            </div>
          ))}
        </div>
      </section>

           {/* Devenir vendeur */}
      <section className="seller">
        <img src="/images/seller-banner.jpg" alt="Devenir vendeur" className="seller-bg" />
        <div className="seller-content">
          <h2>Devenir vendeur</h2>
          <p>
            Rejoignez notre marketplace et bénéficiez d’un accompagnement technique, 
            d’une mise en avant de vos produits et d’outils de gestion.
          </p>
          <a href="/vendeur" className="btn-primary">Je commence</a>
        </div>
      </section>

      {/* Formations */}
      <section id="formations" className="formations">
        <h2>Formations</h2>
        <div className="cards">
          <div className="card">
            <h3>Étudiant</h3>
            <p>
              Parcours pratiques, projets guidés, mise en situation pour accélérer votre employabilité.
            </p>
            <a href="/formations/etudiant" className="btn-primary">En savoir plus</a>
          </div>
          <div className="card">
            <h3>Particulier</h3>
            <p>
              Modules flexibles, accompagnement personnalisé, certification et suivi.
            </p>
            <a href="/formations/particulier" className="btn-primary">En savoir plus</a>
          </div>
        </div>
      </section>

      {/* Collaborateurs */}
      <section className="collaborators">
        <h2>Nos collaborateurs prestigieux</h2>
        <div className="logos">
          {collaborators.map((logo, i) => (
            <img key={i} src={logo} alt={`Collaborateur ${i + 1}`} />
          ))}
        </div>
      </section>

      {/* Avis clients */}
      <section className="testimonials">
        <h2>Avis des clients</h2>
        <div className="cards">
          {testimonials.map((t, i) => (
            <div key={i} className="card">
              <h3>{t.name} — {t.role}</h3>
              <p>{t.text}</p>
              <div className="stars">{"★".repeat(t.rating)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Partenaires */}
      <section className="partners">
        <h2>Nos partenaires</h2>
        <div className="logos">
          {partners.map((logo, i) => (
            <img key={i} src={logo} alt={`Partenaire ${i + 1}`} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}