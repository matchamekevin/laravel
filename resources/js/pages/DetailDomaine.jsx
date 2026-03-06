import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { DETAIL_TYPES } from "../data/homeDetails";

export default function DetailDomaine() {
  const { type, slug } = useParams();
  const navigate = useNavigate();

  const group = DETAIL_TYPES[type];
  const item = group?.items?.[slug];

  if (!group || !item) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-800">Detail introuvable</h1>
          <p className="text-slate-600 mt-3">Cette fiche n'existe pas ou a ete deplacee.</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-5 py-2.5 rounded-lg bg-slate-100 text-slate-800 font-medium hover:bg-slate-200"
            >
              Retour
            </button>
            <Link to="/" className="px-5 py-2.5 rounded-lg bg-[#172243] text-white font-medium hover:opacity-95">
              Accueil
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-5 text-sm text-slate-500 flex items-center gap-2">
          <Link to="/" className="hover:text-slate-700">Accueil</Link>
          <span>/</span>
          <span>{group.label}</span>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="h-72 lg:h-full bg-slate-100">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 sm:p-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#172243]">{item.title}</h1>
              <p className="mt-3 text-slate-600 leading-relaxed">{item.subtitle}</p>

              <div className="mt-6 space-y-2">
                {item.highlights.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <span className="mt-1 text-amber-500">-</span>
                    <p className="text-slate-700">{point}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to={item.ctaLink}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#172243] text-white font-semibold hover:opacity-95"
                >
                  {item.ctaLabel}
                </Link>
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-slate-100 text-slate-800 font-semibold hover:bg-slate-200"
                >
                  Retour
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-[#172243]">Ce qu'il faut savoir</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {item.details.map((paragraph) => (
                <p key={paragraph} className="text-slate-700 leading-relaxed bg-slate-50 rounded-lg p-4 border border-slate-200">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
