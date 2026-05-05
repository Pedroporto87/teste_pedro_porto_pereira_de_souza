import React, { useState } from 'react';
import Form from './components/Form/Form';
import RecommendationList from './components/RecommendationList/RecommendationList';

function App() {
  const [recommendations, setRecommendations] = useState([]);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <main className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            RD Station
          </p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
            Recomendador de Produtos
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Selecione suas preferencias e funcionalidades desejadas para
            encontrar os produtos mais aderentes ao momento do seu negocio.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 border-b border-slate-200 pb-5">
              <h2 className="text-xl font-semibold text-slate-950">
                Perfil da recomendacao
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Marque as opcoes que melhor representam suas necessidades. A
                recomendacao sera calculada por correspondencia entre suas
                escolhas e os produtos disponiveis.
              </p>
            </div>

            <Form onRecommendationsUpdate={setRecommendations} />
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <RecommendationList recommendations={recommendations} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
