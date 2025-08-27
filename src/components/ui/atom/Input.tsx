import React, { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  handleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; // optional for manual use
  value?: string; // optional, RHF controls it internally
  icons?: React.ReactNode;
  label?: string;
  className?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      handleChange,
      value,
      placeholder,
      type = "text",
      icons,
      label,
      className = "",
      ...rest
    },
    ref
  ) => {
    return (
      <div className="flex-1">
        {label && <p className="text-sm mb-1 text-white">{label}</p>}
        <div className="relative">
          {icons && (
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6D6D6D]">
              {icons}
            </span>
          )}
          <input
            ref={ref}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={(e) => {
              if (handleChange) handleChange(e);
              if (rest.onChange) rest.onChange(e); // RHF's onChange
            }}
            className={`w-full bg-[#202020] border border-[#3A3A3A] text-white placeholder:text-[#6D6D6D] ${
              icons ? "pl-10" : "pl-2"
            } h-12 rounded-lg focus:outline-none transition-all ${className}`}
            {...rest}
          />
        </div>
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
