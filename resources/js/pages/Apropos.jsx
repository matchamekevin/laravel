import "../styles/global.css"; // si ce n’est pas déjà fait

export default function Apropos() {
    return (
        <div className="max-w-4xl mx-auto p-6 text-center">
            <h1 className="text-3xl font-bold text-[#172243]">À propos de ISD AFRIK</h1>
            <p className="mt-4 text-gray-600">
                Le Groupe ISD AFRIK est dédié à l’innovation, la formation et les solutions digitales
                pour accompagner la transformation des entreprises et des particuliers en Afrique.
            </p>

            <div className="mt-8 grid md:grid-cols-3 gap-6">
                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-xl font-semibold text-[#172243]">Notre mission</h2>
                    <p className="mt-2 text-gray-600">
                        Offrir des solutions technologiques adaptées aux besoins locaux et internationaux.
                    </p>
                </div>
                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-xl font-semibold text-[#172243]">Notre vision</h2>
                    <p className="mt-2 text-gray-600">
                        Être un acteur majeur de la transformation digitale en Afrique.
                    </p>
                </div>
                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-xl font-semibold text-[#172243]">Nos valeurs</h2>
                    <p className="mt-2 text-gray-600">
                        Innovation, excellence, collaboration et impact social durable.
                    </p>
                </div>
            </div>
        </div>
    );
}