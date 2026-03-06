import React from "react";
import { Link } from "react-router-dom";

export default function Ingenierie() {
    const piliers = [
        {
            title: "Architecture et urbanisation SI",
            text: "Conception de systemes evolutifs, securises et alignes avec vos objectifs metier.",
            image: "/images/solutions/im3.jpg"
        },
        {
            title: "Developpement applicatif",
            text: "Applications web, mobile et API sur mesure avec bonnes pratiques de qualite logicielle.",
            image: "/images/solutions/im2.jpg"
        },
        {
            title: "Integration de systemes",
            text: "Connexion ERP, CRM, outils metier et services tiers pour fluidifier vos operations.",
            image: "/images/solutions/im1.jpg"
        }
    ];

    const livrables = [
        "Document d'architecture cible",
        "Plan de migration et gestion des risques",
        "Tableaux de bord de supervision",
        "Documentation technique et transfert de competence"
    ];

    return (
        <div className="bg-slate-50 py-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <section className="text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold text-[#172243]">Ingenierie informatique et industrielle</h1>
                    <p className="mt-4 text-slate-600 max-w-3xl mx-auto leading-relaxed">
                        Nous accompagnons les organisations dans la conception, l'industrialisation et
                        l'optimisation de leurs systemes d'information avec une approche orientee performance.
                    </p>
                </section>

                <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {piliers.map((item) => (
                        <article key={item.title} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                            <img src={item.image} alt={item.title} className="w-full h-52 object-cover" />
                            <div className="p-5">
                                <h2 className="text-lg font-semibold text-[#172243]">{item.title}</h2>
                                <p className="mt-3 text-slate-600 leading-relaxed">{item.text}</p>
                            </div>
                        </article>
                    ))}
                </section>

                <section className="mt-10 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                    <h2 className="text-xl font-semibold text-[#172243]">Ce que vous obtenez</h2>
                    <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                        {livrables.map((item) => (
                            <li key={item} className="text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
                                {item}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mt-10 text-center flex flex-wrap justify-center gap-3">
                    <Link
                        to="/contact"
                        className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#172243] text-white font-medium hover:opacity-95"
                    >
                        Lancer un projet
                    </Link>
                    <Link
                        to="/details/sectors/ingenierie-informatique-industrielle"
                        className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-slate-100 text-slate-800 font-medium hover:bg-slate-200"
                    >
                        Voir la fiche detaillee
                    </Link>
                </section>
            </div>
        </div>
    );
}