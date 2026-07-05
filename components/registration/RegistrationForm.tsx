"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { FormField, TextAreaField, FileField } from "@/components/ui/FormField";
import { SelectField } from "@/components/ui/SelectField";
import Button from "@/components/ui/Button";
import { registrationTypes, type Field } from "./config";

type Status = "idle" | "loading" | "success" | "error";

export default function RegistrationForm() {
  const searchParams = useSearchParams();
  const [type, setType] = useState(registrationTypes[0].value);
  const [values, setValues] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  // Auto-select registration type from ?type= query parameter
  useEffect(() => {
    const queryType = searchParams.get("type");
    if (queryType) {
      const match = registrationTypes.find((t) => t.value === queryType);
      if (match) {
        setType(match.value);
        setValues({});
        setStatus("idle");
        setMessage("");
      }
    }
  }, [searchParams]);

  const active = useMemo(
    () => registrationTypes.find((t) => t.value === type)!,
    [type],
  );

  function setValue(name: string, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function placeholderFor(field: Field) {
    if (field.name === "email") return "you@example.com";
    if (field.name === "phone") return "e.g. 08012345678";
    if (field.kind === "url") return "https://...";
    if (field.kind === "number") return "0";
    if (field.kind === "select") return `Select ${field.label.toLowerCase()}`;
    return `Enter ${field.label.toLowerCase()}`;
  }

  function renderField(field: Field) {
    const common = {
      key: field.name,
      label: field.label,
      name: field.name,
      required: field.required,
      colSpan: field.colSpan,
      placeholder: placeholderFor(field),
      value: values[field.name] ?? "",
      onChange: (v: string) => setValue(field.name, v),
    };

    if (field.kind === "select") {
      return <SelectField {...common} options={field.options ?? []} />;
    }
    if (field.kind === "textarea") {
      return <TextAreaField {...common} />;
    }
    if (field.kind === "file") {
      return <FileField {...common} icon={field.icon} />;
    }
    return <FormField {...common} type={field.kind} icon={field.icon} />;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const roleOf = (r: string) =>
      active.fields.find((f) => f.role === r)?.name;
    const nameKey = roleOf("name");
    const orgKey = roleOf("org");

    const payload = {
      type,
      fullName: nameKey ? values[nameKey] : "",
      email: values["email"] ?? "",
      phone: values["phone"] ?? "",
      organisation: orgKey ? values[orgKey] : null,
      data: values,
    };

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Registration failed.");
      setStatus("success");
      setMessage(
        "Registration received! We'll be in touch with the next steps.",
      );
      setValues({});
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Registration failed.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8"
    >
      {/* Registration type selector */}
      <div className="mb-8">
        <SelectField
          label="Registration Type"
          name="registration-type"
          options={registrationTypes.map((t) => t.label)}
          value={active.label}
          onChange={(label) => {
            const found = registrationTypes.find((t) => t.label === label);
            if (found) {
              setType(found.value);
              setValues({});
              setStatus("idle");
              setMessage("");
            }
          }}
          colSpan={2}
        />
        <p className="mt-3 text-zinc-500 font-sans text-sm">{active.blurb}</p>
      </div>

      {/* Dynamic fields — two per row */}
      <motion.div
        key={type}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5"
      >
        {active.fields.map(renderField)}
      </motion.div>

      <div className="mt-8 flex flex-col items-start gap-3">
        <Button
          label={status === "loading" ? "Submitting..." : "Submit Registration"}
          type="submit"
          variant="secondary"
        />
        {message && (
          <p
            className={`font-sans text-sm ${
              status === "success" ? "text-[#1A8B46]" : "text-[#D92F20]"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
