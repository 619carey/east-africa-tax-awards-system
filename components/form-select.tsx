import React from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface FormSelectProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: SelectOption[];
  required?: boolean;
  placeholder?: string;
}

export function FormSelect({
  label,
  value,
  onChange,
  options,
  required = false,
  placeholder = "Select an option"
}: FormSelectProps) {
  const inputStyle = "w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary";
  const labelStyle = "block text-sm font-medium text-gray-700 mb-2";

  return (
    <div>
      <label className={labelStyle}>{label}</label>
      <select
        value={value}
        onChange={onChange}
        className={inputStyle}
        required={required}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}