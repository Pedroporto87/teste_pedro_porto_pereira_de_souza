import React from 'react';

function SubmitButton({ disabled = false, text }) {
  return (
    <button
      className="inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
      disabled={disabled}
      type="submit"
    >
      {text}
    </button>
  );
}

export default SubmitButton;
