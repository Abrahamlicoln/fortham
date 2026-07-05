"use client";

import type { ReactNode } from "react";

type BaseProps = {
  label: string;
  name: string;
  required?: boolean;
  icon?: ReactNode;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  colSpan?: 1 | 2;
};

type FormFieldProps = BaseProps & {
  type?: "text" | "email" | "tel" | "number" | "date" | "url";
};

const fieldWrap = (colSpan: 1 | 2) =>
  colSpan === 2 ? "sm:col-span-2" : "sm:col-span-1";

const control =
  "w-full bg-white border border-zinc-300 rounded-md py-4 text-[#202325] text-sm font-sans placeholder:text-zinc-400 outline-none focus:border-[#D92F20] focus:ring-1 focus:ring-[#D92F20] transition-colors duration-200";

export function FormField({
  label,
  name,
  type = "text",
  required,
  icon,
  placeholder,
  value,
  onChange,
  colSpan = 1,
}: FormFieldProps) {
  return (
    <div className={fieldWrap(colSpan)}>
      <label
        htmlFor={name}
        className="block mb-2 font-heading font-semibold text-sm text-[#202325]"
      >
        {label}
        {required && <span className="text-[#D92F20]"> *</span>}
      </label>
      <div className="relative">
        {icon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none">
            {icon}
          </span>
        )}
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className={`${control} ${icon ? "pl-11 pr-4" : "px-4"}`}
        />
      </div>
    </div>
  );
}

export function TextAreaField({
  label,
  name,
  required,
  placeholder,
  value,
  onChange,
  colSpan = 2,
}: BaseProps) {
  return (
    <div className={fieldWrap(colSpan)}>
      <label
        htmlFor={name}
        className="block mb-2 font-heading font-semibold text-sm text-[#202325]"
      >
        {label}
        {required && <span className="text-[#D92F20]"> *</span>}
      </label>
      <textarea
        id={name}
        name={name}
        required={required}
        placeholder={placeholder}
        rows={4}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={`${control} px-4 resize-none`}
      />
    </div>
  );
}

export function FileField({
  label,
  name,
  required,
  icon,
  onChange,
  colSpan = 1,
}: BaseProps) {
  return (
    <div className={fieldWrap(colSpan)}>
      <label
        htmlFor={name}
        className="block mb-2 font-heading font-semibold text-sm text-[#202325]"
      >
        {label}
        {required && <span className="text-[#D92F20]"> *</span>}
      </label>
      <div className="relative">
        {icon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none">
            {icon}
          </span>
        )}
        <input
          id={name}
          name={name}
          type="file"
          required={required}
          onChange={(e) => onChange?.(e.target.files?.[0]?.name ?? "")}
          className={`${control} ${icon ? "pl-11" : "px-4"} py-3.5 file:mr-4 file:rounded file:border-0 file:bg-[#D92F20]/10 file:px-3 file:py-1.5 file:text-[#D92F20] file:font-semibold file:text-xs`}
        />
      </div>
    </div>
  );
}
