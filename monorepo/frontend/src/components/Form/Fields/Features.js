import React, { useState } from 'react';
import Checkbox from '../../shared/Checkbox';

function Features({ features, selectedFeatures = [], onFeatureChange }) {
  const [currentFeatures, setCurrentFeatures] = useState(selectedFeatures);
  const uniqueFeatures = [...new Set(features)];

  const handleFeatureChange = (feature) => {
    const updatedFeatures = currentFeatures.includes(feature)
      ? currentFeatures.filter((pref) => pref !== feature)
      : [...currentFeatures, feature];

    setCurrentFeatures(updatedFeatures);
    onFeatureChange(updatedFeatures);
  };

  return (
    <fieldset>
      <legend className="text-base font-semibold text-slate-950">
        Funcionalidades
      </legend>
      <p className="mt-1 text-sm text-slate-500">
        Marque recursos que voce espera encontrar na solucao.
      </p>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {uniqueFeatures.map((feature) => (
          <li key={feature}>
            <Checkbox
              value={feature}
              checked={currentFeatures.includes(feature)}
              onChange={() => handleFeatureChange(feature)}
            >
              {feature}
            </Checkbox>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

export default Features;
