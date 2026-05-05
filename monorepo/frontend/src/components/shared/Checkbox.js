import React from 'react';

function Checkbox({ children, checked = false, className = '', ...props }) {
  const baseClasses =
    'flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition';
  const stateClasses = checked
    ? 'border-emerald-300 bg-emerald-50 shadow-sm'
    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50';

  return (
    <label className={`${baseClasses} ${stateClasses} ${className}`}>
      <input
        checked={checked}
        className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 accent-emerald-600 focus:ring-emerald-500"
        type="checkbox"
        {...props}
      />
      <span className="text-sm leading-5 text-slate-700">{children}</span>
    </label>
  );
}

export default Checkbox;
