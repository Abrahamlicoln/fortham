"use client";

import Select, { type StylesConfig } from "react-select";

type Option = { value: string; label: string };

type SelectFieldProps = {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  colSpan?: 1 | 2;
};

const styles: StylesConfig<Option, false> = {
  control: (base, state) => ({
    ...base,
    backgroundColor: "#fff",
    borderRadius: "0.375rem",
    borderColor: state.isFocused ? "#D92F20" : "#d4d4d8",
    boxShadow: state.isFocused ? "0 0 0 1px #D92F20" : "none",
    padding: "0.55rem 0.25rem",
    minHeight: "auto",
    fontSize: "0.875rem",
    "&:hover": { borderColor: "#D92F20" },
  }),
  placeholder: (base) => ({ ...base, color: "#a1a1aa" }),
  option: (base, state) => ({
    ...base,
    fontSize: "0.875rem",
    backgroundColor: state.isSelected
      ? "#D92F20"
      : state.isFocused
        ? "#fce8e6"
        : "#fff",
    color: state.isSelected ? "#fff" : "#202325",
    cursor: "pointer",
  }),
  menu: (base) => ({ ...base, borderRadius: "0.375rem", overflow: "hidden", zIndex: 30 }),
};

export function SelectField({
  label,
  name,
  options,
  required,
  placeholder = "Select...",
  value,
  onChange,
  colSpan = 1,
}: SelectFieldProps) {
  const opts: Option[] = options.map((o) => ({ value: o, label: o }));

  return (
    <div className={colSpan === 2 ? "sm:col-span-2" : "sm:col-span-1"}>
      <label className="block mb-2 font-heading font-semibold text-sm text-[#202325]">
        {label}
        {required && <span className="text-[#D92F20]"> *</span>}
      </label>
      <Select<Option>
        inputId={name}
        instanceId={name}
        options={opts}
        isSearchable
        isClearable
        placeholder={placeholder}
        value={opts.find((o) => o.value === value) ?? null}
        onChange={(opt) => onChange?.(opt?.value ?? "")}
        styles={styles}
        classNamePrefix="fortham-select"
      />
    </div>
  );
}
