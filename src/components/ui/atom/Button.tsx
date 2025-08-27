import React, { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: "primary" | "secondary";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  label,
  variant = "primary",
  type = "button",
  icon,
  iconPosition = "right",
  className = "",
  disabled = false,
  loading = false,
  ...rest
}) => {
  const baseClasses =
    "cursor-pointer w-full h-12 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2";

  const variantClasses =
    variant === "primary"
      ? "bg-white text-gray-900 hover:bg-gray-100"
      : "bg-transparent text-white border border-gray-600";

  const disabledClasses =
    "bg-gray-500 text-gray-300 cursor-not-allowed opacity-70";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${baseClasses} ${
        disabled || loading ? disabledClasses : variantClasses
      } ${className}`}
      {...rest}
    >
      {loading ? (
        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      ) : (
        <>
          {icon && iconPosition === "left" && icon}
          <span>{label}</span>
          {icon && iconPosition === "right" && icon}
        </>
      )}
    </button>
  );
};

export default Button;
