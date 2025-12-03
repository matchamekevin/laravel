 
import React from "react";
import Button from "../components/Button";

export default function Home() {
    return (
        <div className="space-y-16">
            {/* Hero Section */}
            <section className="bg-[#172243] text-white py-20 text-center">
                <h1 className="text-4xl font-bold">
                    Bienvenue sur <span className="text-[#fb9c08]">ISD AFRIK</span>
                </h1>
                <p className="mt-4 text-lg">
                    Innovation, Formation et Solutions pour l’Afrique digitale 🚀
                </p>
                <div className="mt-6">
                    <Button text="Découvrir nos solutions" />
                </div>
            </section>

            {/* Présentation */}
            <section className="max-w-5xl mx-auto text-center px-6">
                <h2 className="text-2xl font-bold text-[#172243]">Qui sommes-nous ?</h2>
                <p className="mt-4 text-gray-600">
                    Le Groupe ISD AFRIK accompagne entreprises et particuliers dans la
                    transformation digitale, la formation et l’ingénierie.
                </p>
                <div className="mt-6">
                    <Button text="En savoir plus" />
                </div>
            </section>

            {/* Pôles d’activités */}
            <section className="bg-gray-100 py-12">
                <h2 className="text-2xl font-bold text-center text-[#172243] mb-8">
                    Nos pôles d’activités
                </h2>
                <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto px-6">
                    {[
                        { title: "Solutions de gestion", icon: "💼" },
                        { title: "Formations professionnelles", icon: "📚" },
                        { title: "Ingénierie informatique", icon: "🖥️" },
                        { title: "Drones & pilotage", icon: "🚁" },
                    ].map((item, idx) => (
                        <div
                            key={idx}
                            className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition"
                        >
                            <div className="text-4xl">{item.icon}</div>
                            <h3 className="mt-4 font-semibold text-[#172243]">{item.title}</h3>
                        </div>
                    ))}
                </div>
            </section>

            {/* Newsletter */}
            <section className="max-w-4xl mx-auto text-center px-6 py-12">
                <h2 className="text-2xl font-bold text-[#172243]">Restez informés</h2>
                <p className="mt-2 text-gray-600">
                    Inscrivez-vous à notre newsletter pour recevoir nos actualités.
                </p>
                <form className="mt-6 flex justify-center">
                    <input
                        type="email"
                        placeholder="Votre email"
                        className="px-4 py-2 border rounded-l-md w-64"
                    />
                    <Button text="S’inscrire" />
                </form>
            </section>
        </div>
    );
}