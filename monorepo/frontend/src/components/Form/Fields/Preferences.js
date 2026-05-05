import React, { useState } from 'react';
import Checkbox from '../../shared/Checkbox';

function Preferences({
  preferences,
  selectedPreferences = [],
  onPreferenceChange,
}) {
  const [currentPreferences, setCurrentPreferences] =
    useState(selectedPreferences);
  const uniquePreferences = [...new Set(preferences)];

  const handlePreferenceChange = (preference) => {
    const updatedPreferences = currentPreferences.includes(preference)
      ? currentPreferences.filter((pref) => pref !== preference)
      : [...currentPreferences, preference];

    setCurrentPreferences(updatedPreferences);
    onPreferenceChange(updatedPreferences);
  };

  return (
    <fieldset>
      <legend className="text-base font-semibold text-slate-950">
        Preferencias
      </legend>
      <p className="mt-1 text-sm text-slate-500">
        Escolha os objetivos ou necessidades mais importantes.
      </p>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {uniquePreferences.map((preference) => (
          <li key={preference}>
            <Checkbox
              value={preference}
              checked={currentPreferences.includes(preference)}
              onChange={() => handlePreferenceChange(preference)}
            >
              {preference}
            </Checkbox>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

export default Preferences;
