const Card = ({ children, className = "", title, icon: Icon }) => (
  <div className={`bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden ${className}`}>
    {(title || Icon) && (
      <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
        {Icon && <div className="p-2 bg-white rounded-lg border border-slate-200 text-slate-600"><Icon size={18} /></div>}
        {title && <h3 className="font-semibold text-slate-900">{title}</h3>}
      </div>
    )}
    <div className="p-6">{children}</div>
  </div>
);

export default Card; // <--- INI WAJIB ADA