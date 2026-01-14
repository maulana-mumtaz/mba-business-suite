const Button = ({ children, onClick, variant = 'primary', size = 'default', disabled, className = '' }) => {
  const base = "inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20",
    secondary: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:text-slate-900",
    ghost: "text-slate-600 hover:bg-slate-100",
    outline: "border-2 border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900"
  };

  const sizes = {
    sm: "h-8 px-3 text-xs",
    default: "h-11 px-6 text-sm",
    icon: "h-10 w-10"
  };

  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </button>
  );
};

export default Button;