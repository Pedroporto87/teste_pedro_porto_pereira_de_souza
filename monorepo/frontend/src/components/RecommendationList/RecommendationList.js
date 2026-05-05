import React from 'react';

function RecommendationList({ recommendations }) {
  const hasRecommendations = recommendations.length > 0;

  return (
    <section aria-labelledby="recommendation-list-title" className="h-full">
      <div className="mb-5 flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">
            Resultado
          </p>
          <h2
            id="recommendation-list-title"
            className="mt-1 text-xl font-semibold text-slate-950"
          >
            Lista de Recomendacoes
          </h2>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
          {recommendations.length}
        </span>
      </div>

      {!hasRecommendations ? (
        <div className="flex min-h-64 flex-col justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
          <p className="text-base font-semibold text-slate-800">
            Nenhuma recomendacao encontrada.
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Escolha preferencias e funcionalidades no formulario para gerar uma
            recomendacao personalizada.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {recommendations.map((recommendation) => (
            <li
              key={recommendation.id}
              className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-200 hover:shadow-md"
            >
              <div className="mb-3 inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                {recommendation.category}
              </div>
              <h3 className="text-base font-semibold text-slate-950">
                {recommendation.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Produto recomendado com base nas preferencias e funcionalidades
                selecionadas.
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default RecommendationList;
