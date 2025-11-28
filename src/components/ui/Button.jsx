/**
 * Reusable Button component
 */
const Button = ({
  children,
  onClick,
  variant = "default",
  size = "md",
  className = "",
  disabled = false,
  type = "button",
  ...props
}) => {
  const baseStyles = "transition-colors font-medium flex items-center gap-2";

  const variants = {
    default: "bg-[#325BAF] text-white hover:bg-[#274177]",
    outline: "border border-[#0C365A] text-[#325BAF] hover:bg-gray-50",
    ghost: "text-[#9AC0FA] hover:bg-white/10",
    emerald: "bg-emerald-50 text-[#017E3E] hover:bg-emerald-100",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${
        sizes[size]
      } ${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
