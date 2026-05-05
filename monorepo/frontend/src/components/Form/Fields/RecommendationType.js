import React from 'react';

const recommendationOptions = [
  {
    label: 'Produto unico',
    value: 'SingleProduct',
    description: 'Retorna somente o produto com maior score.',
  },
  {
    label: 'Multiplos produtos',
    value: 'MultipleProducts',
    description: 'Retorna todos os produtos com correspondencia.',
  },
];

function RecommendationType({
  selectedRecommendationType,
  onRecommendationTypeChange,
}) {
  return (
    <fieldset>
      <legend className="text-base font-semibold text-slate-950">
        Tipo de recomendacao
      </legend>
      <p className="mt-1 text-sm text-slate-500">
        Defina se deseja uma recomendacao direta ou uma lista de alternativas.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {recommendationOptions.map((option) => {
          const isSelected = selectedRecommendationType === option.value;

          return (
            <label
              key={option.value}
              className={`cursor-pointer rounded-lg border p-4 transition ${
                isSelected
                  ? 'border-emerald-300 bg-emerald-50 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <input
                checked={isSelected}
                className="sr-only"
                name="recommendationType"
                type="radio"
                value={option.value}
                onChange={() => onRecommendationTypeChange(option.value)}
              />
              <span className="block text-sm font-semibold text-slate-900">
                {option.label}
              </span>
              <span className="mt-1 block text-sm leading-5 text-slate-500">
                {option.description}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default RecommendationType;
