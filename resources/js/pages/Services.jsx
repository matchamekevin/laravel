import React from "react";
import { useNavigate } from "react-router-dom";

export default function Services() {
  const navigate = useNavigate();

  const services = [
    {
      title: "Développement d'applications",
      description: "Conception d'applications web et métier adaptées à vos processus.",
      link: "/services/developpement",
    },
    {
      title: "Communication digitale",
      description: "Stratégies de visibilité, création de contenu et outils marketing performants.",
      link: "/services/communication",
    },
    {
      title: "Solutions TPE/PME",
      description: "Outils simples et robustes pour gérer la comptabilité, la relation client et les ventes.",
      link: "/services/tpe",
    },
    {
      title: "Services drones",
      description: "Fourniture, intégration et formation en pilotage professionnel de drones.",
      link: "/services/drones",
    },
    {
      title: "Services BTP",
      description: "Accompagnement numérique et technique pour les acteurs du bâtiment et des travaux publics.",
      link: "/services/btp",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <section className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#172243]">Large gamme de services</h1>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Nous proposons des services complémentaires pour couvrir toute la chaîne de valeur de vos
          projets digitaux, de l'idée initiale à l'exploitation terrain.
        </p>
      </section>

      <section className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <article key={index} className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-[#172243]">{service.title}</h2>
            <p className="mt-3 text-gray-600 leading-relaxed">{service.description}</p>
            <button
              type="button"
              onClick={() => navigate(service.link)}
              className="mt-5 inline-flex items-center justify-center px-4 py-2 rounded-lg border border-[#172243] text-[#172243] font-medium hover:bg-[#172243] hover:text-white"
            >
              Découvrir
            </button>
          </article>
        ))}
      </section>

      <section className="mt-10 bg-gray-50 border border-gray-200 rounded-xl p-6 sm:p-8 text-center">
        <h2 className="text-xl font-semibold text-[#172243]">Un interlocuteur unique pour vos besoins</h2>
        <p className="mt-3 text-gray-600 max-w-3xl mx-auto">
          Nos équipes coordonnent les expertises techniques et métiers pour livrer des services fiables,
          rapides et adaptés à vos contraintes.
        </p>
        <button
          type="button"
          onClick={() => navigate("/contact")}
          className="mt-5 inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#172243] text-white font-medium hover:opacity-95"
        >
          Demander un accompagnement
        </button>
      </section>
    </div>
  );
}