import React from "react";

interface FormInputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  placeholder?: string;
  textarea?: boolean;
  rows?: number;
}

export function FormInput({
  label,
  type = "text",
  value,
  onChange,
  required = false,
  placeholder = "",
  textarea = false,
  rows = 3
}: FormInputProps) {
  const inputStyle = "w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary";
  const labelStyle = "block text-sm font-medium text-gray-700 mb-2";

  return (
    <div>
      <label className={labelStyle}>{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={onChange}
          className={inputStyle}
          required={required}
          placeholder={placeholder}
          rows={rows}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          className={inputStyle}
          required={required}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}