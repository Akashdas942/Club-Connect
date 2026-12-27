import React from "react";

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 bg-white rounded-2xl border border-dashed border-slate-200">
      {Icon && (
        <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-4">
          <Icon size={20} className="text-slate-400" />
        </div>
      )}
      <p className="font-medium text-slate-700">{title}</p>
      {description && <p className="text-sm text-slate-400 mt-1 max-w-sm">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
