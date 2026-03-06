import React from "react";
import { useNavigate } from "react-router-dom";

export default function Expertise() {
  const navigate = useNavigate();

  const domaines = [
    {
      title: "Architecture & développement",
      description: "Conception d'applications web et métiers robustes, évolutives et sécurisées.",
    },
    {
      title: "Intégration de solutions",
      description: "Mise en place d'ERP, CRM et outils de pilotage adaptés à vos processus internes.",
    },
    {
      title: "Infrastructure & performance",
      description: "Optimisation des environnements, supervision et amélioration continue des performances.",
    },
  ];

  const methodologie = [
    "Analyse des besoins et cadrage fonctionnel",
    "Conception technique orientée résultat",
    "Déploiement progressif et transfert de compétences",
    "Suivi qualité et accompagnement post-projet",
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <section className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#172243]">Expertise et savoir-faire</h1>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto leading-relaxed">
          ISD AFRIK mobilise une équipe pluridisciplinaire pour transformer vos enjeux opérationnels
          en solutions concrètes, mesurables et durables.
        </p>
      </section>

      <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {domaines.map((item, index) => (
          <article key={index} className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-[#172243]">{item.title}</h2>
            <p className="mt-3 text-gray-600 leading-relaxed">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="mt-10 bg-gray-50 border border-gray-200 rounded-xl p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-[#172243]">Notre méthodologie</h2>
        <ul className="mt-4 space-y-3 text-gray-700">
          {methodologie.map((etape, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-[#172243]"></span>
              <span>{etape}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 text-center">
        <p className="text-gray-600">Besoin d'un diagnostic de votre projet ?</p>
        <button
          type="button"
          onClick={() => navigate("/contact")}
          className="mt-4 inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#172243] text-white font-medium hover:opacity-95"
        >
          Parler à un expert
        </button>
      </section>
    </div>
  );
}