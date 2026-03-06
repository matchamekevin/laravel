import React from "react";
import { useNavigate } from "react-router-dom";


export default function Solutions() {
    const navigate = useNavigate();

    const solutions = [
        {
            title: "Solutions de gestion d'entreprise",
            description: "ERP, CRM, achat, vente, stock et finance dans une plateforme unique.",
            image: "/images/solutions/im1.jpg",
            points: ["Suivi des operations", "Tableaux de bord temps reel", "Workflows de validation"]
        },
        {
            title: "Digitalisation des processus",
            description: "Automatisation des taches repetitives pour gagner en rapidite et fiabilite.",
            image: "/images/solutions/im2.jpg",
            points: ["Reduction des erreurs manuelles", "Tracabilite complete", "Pilotage par indicateurs"]
        },
        {
            title: "Integration et interoperabilite",
            description: "Connexion de vos outils metier pour une circulation de donnees fluide.",
            image: "/images/solutions/im3.jpg",
            points: ["APIs et connecteurs", "Referentiels unifies", "Supervision des echanges"]
        }
    ];

    return (
        <div className="bg-slate-50 py-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <section className="text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold text-[#172243]">Nos Solutions</h1>
                    <p className="mt-4 text-slate-600 max-w-3xl mx-auto leading-relaxed">
                        Nous concevons des solutions metier sur mesure pour structurer vos operations,
                        accelerer la prise de decision et soutenir votre croissance durable.
                    </p>
                </section>

                <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {solutions.map((item) => (
                        <article key={item.title} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                            <img src={item.image} alt={item.title} className="w-full h-52 object-cover" />
                            <div className="p-5">
                                <h2 className="text-lg font-semibold text-[#172243]">{item.title}</h2>
                                <p className="mt-3 text-slate-600 leading-relaxed">{item.description}</p>
                                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                                    {item.points.map((point) => (
                                        <li key={point} className="flex gap-2">
                                              <span className="text-amber-500">-</span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                </section>

                <section className="mt-10 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                    <h2 className="text-xl font-semibold text-[#172243]">Notre methode de deploiement</h2>
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-700">
                        <p>1. Diagnostic de vos processus et priorisation des besoins.</p>
                        <p>2. Conception de la solution cible et plan de migration.</p>
                        <p>3. Parametrage, integration et tests de validation.</p>
                        <p>4. Formation des equipes et accompagnement post-go-live.</p>
                    </div>
                </section>

                <section className="mt-10 text-center flex flex-wrap gap-3 justify-center">
                    <button
                        type="button"
                        onClick={() => navigate("/contact")}
                        className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#172243] text-white font-medium hover:opacity-95"
                    >
                        Demander une demonstration
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate("/inscription")}
                        className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-amber-400 text-[#172243] font-semibold hover:bg-amber-300"
                    >
                        Souscrire
                    </button>
                </section>
            </div>
        </div>
    );
}