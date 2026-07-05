"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import DotPattern from "@/components/ui/DotPattern";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const inputClasses =
  "w-full bg-white border border-zinc-300 rounded-lg px-5 py-3.5 text-[#202325] text-sm font-sans placeholder:text-zinc-400 outline-none focus:border-[#D92F20] transition-colors duration-300";

type Status = "idle" | "loading" | "success" | "error";

export default function Newsletter() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = e.currentTarget;
    const payload = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      organisation: (
        form.elements.namedItem("organisation") as HTMLInputElement
      ).value,
    };

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Subscription failed.");
      setStatus("success");
      setMessage("You're subscribed! Watch your inbox for updates.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Subscription failed.");
    }
  }

  return (
    <section
      id="newsletter"
      className="relative w-full bg-[#FDFBF7] py-16 md:py-24 overflow-hidden"
    >
      {/* Soft animated glow */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [-40, 40, -40], scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
        className="absolute left-1/2 -translate-x-1/2 bottom-[-320px] w-[640px] h-[640px] rounded-full bg-[#0072BC] opacity-10 blur-[140px]"
      />

      {/* Faint dots — top left */}
      <div
        aria-hidden="true"
        className="absolute top-10 left-4 md:left-10 hidden md:block opacity-40"
      >
        <DotPattern rows={5} cols={8} color="#D92F20" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <motion.h2
          {...fadeUp}
          className="text-[#202325] font-heading font-extrabold text-3xl sm:text-4xl tracking-tight"
        >
          Stay Updated
        </motion.h2>

        <motion.p
          {...fadeUp}
          className="mt-5 text-zinc-600 font-sans text-sm sm:text-base leading-relaxed"
        >
          Subscribe to receive event updates, exhibitor information, speaker
          announcements, programme schedules, and important notices.
        </motion.p>

        <motion.form
          {...fadeUp}
          onSubmit={handleSubmit}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left"
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            required
            className={inputClasses}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className={inputClasses}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className={inputClasses}
          />
          <input
            type="text"
            name="organisation"
            placeholder="Organisation"
            className={inputClasses}
          />

          <div className="sm:col-span-2 flex flex-col items-center gap-3 mt-4">
            <Button
              label={status === "loading" ? "Subscribing..." : "Subscribe"}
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
        </motion.form>
      </div>
    </section>
  );
}
