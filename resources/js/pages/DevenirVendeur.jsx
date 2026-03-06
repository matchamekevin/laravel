import React from "react";
import { Link } from "react-router-dom";

export default function DevenirVendeur() {
  const avantages = [
    "Visibilite de vos produits sur un reseau regional",
    "Accompagnement commercial et support operationnel",
    "Processus de validation rapide et transparent",
    "Opportunites B2B et B2C selon votre offre"
  ];

  const etapes = [
    "Soumettez votre profil entreprise",
    "Validation de conformite et categorisation",
    "Integration de votre catalogue",
    "Lancement avec suivi des performances"
  ];

  return (
    <div className="bg-slate-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-6 sm:p-8 lg:p-10">
              <h1 className="text-3xl font-bold text-[#172243]">Devenir vendeur partenaire</h1>
              <p className="mt-4 text-slate-700 leading-relaxed">
                Rejoignez notre ecosysteme commercial pour distribuer vos solutions et toucher un marche plus large.
              </p>

              <h2 className="mt-8 text-xl font-semibold text-[#172243]">Pourquoi nous rejoindre ?</h2>
              <ul className="mt-4 space-y-3">
                {avantages.map((item) => (
                  <li key={item} className="text-slate-700 flex gap-3">
                    <span className="text-amber-500 mt-1">-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 lg:p-10 bg-[#172243] text-white">
              <h2 className="text-xl font-semibold">Comment ca marche ?</h2>
              <ol className="mt-5 space-y-3">
                {etapes.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-400 text-[#172243] font-bold text-sm">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/inscription"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-amber-400 text-[#172243] font-semibold hover:bg-amber-300"
                >
                  Commencer l'inscription
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-white/10 text-white font-semibold hover:bg-white/20"
                >
                  Parler a l'equipe
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
