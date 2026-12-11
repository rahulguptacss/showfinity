"use client";

import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import type { ContactField, QuoteData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

function todayIso() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

function DateField({ field, className }: { field: ContactField; className: string }) {
  const [value, setValue] = useState("");
  const [min, setMin] = useState("");

  useEffect(() => {
    setMin(todayIso());
  }, []);

  return (
    <div className="relative mt-1">
      {!value ? (
        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-[#151515]/45">
          {field.label}
        </span>
      ) : null}
      <input
        name={field.name}
        type="date"
        min={min || undefined}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className={`${className} mt-0 ${value ? "" : "text-transparent"} [color-scheme:light]`}
      />
    </div>
  );
}

function SelectField({ field, invalid }: { field: ContactField; invalid: boolean }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  return (
    <div className="relative mt-1">
      <input type="hidden" name={field.name} value={value} />
      <button type="button" aria-expanded={open} onClick={() => setOpen((current) => !current)} className={`flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-left text-sm ${invalid ? "border-[#800020]" : "border-black/10"} ${value ? "text-[#151515]" : "text-[#151515]/45"}`}>
        {value || field.label}
        <ChevronDown className={`h-4 w-4 text-[#800020] transition ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.ul initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} className="absolute z-20 mt-1 max-h-52 w-full overflow-auto rounded-xl border border-[#C5A059]/50 bg-white py-1 shadow-lg">
            {field.options?.map((option) => (
              <li key={option}>
                <button type="button" onClick={() => { setValue(option); setOpen(false); }} className={`w-full px-3 py-2 text-left text-sm hover:bg-[#800020] hover:text-white ${value === option ? "bg-[#F8F5F0] font-semibold text-[#800020]" : "text-[#151515]"}`}>
                  {option}
                </button>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function Quote({ data }: { data: QuoteData }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next: Record<string, string> = {};
    data.fields.forEach((field) => {
      const value = String(form.get(field.name) ?? "").trim();
      if (field.required && !value) next[field.name] = `${field.label} is required.`;
      if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) next[field.name] = "Enter a valid email.";
      if (field.type === "tel" && value && !/^\d+$/.test(value)) next[field.name] = "Enter numbers only.";
      if (field.type === "number" && value && !/^\d+$/.test(value)) next[field.name] = "Enter numbers only.";
      if (field.type === "date" && value && value < todayIso()) next[field.name] = "Choose a date from today onward.";
    });
    setErrors(next);
    setSent(Object.keys(next).length === 0);
  };

  return (
    <section id={data.id} className="bg-white px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center gap-3">
            <span className="h-0.5 w-8 bg-[#C5A059]" />
            <p className="text-xs font-bold tracking-[0.22em] text-[#800020] uppercase">{data.eyebrow}</p>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.06, ease }} className="mt-3 font-display text-4xl leading-tight text-[#151515] sm:text-5xl">
            {data.title} <span className="text-[#800020]">{data.title_accent}</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mt-4 max-w-md text-sm leading-7 text-[#5c534c]">
            {data.description}
          </motion.p>
          <ul className="mt-6 space-y-3">
            {data.points.map((point, index) => (
              <motion.li key={point} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 * index }} className="flex items-start gap-3 text-sm text-[#151515]">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#800020] text-[#C5A059]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {point}
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.form onSubmit={onSubmit} noValidate initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid gap-3 rounded-[24px] border border-black/10 bg-[#f5f5f5] p-4 sm:grid-cols-2 sm:p-5">
          {data.fields.map((field) => {
            const className = "mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-[#800020]";
            return (
              <label key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                <span className="text-xs font-semibold text-[#151515]">{field.label}{field.required ? " *" : ""}</span>
                {field.type === "textarea" ? (
                  <textarea name={field.name} rows={3} placeholder={field.label} className={className} />
                ) : field.type === "select" ? (
                  <SelectField field={field} invalid={Boolean(errors[field.name])} />
                ) : field.type === "date" ? (
                  <DateField field={field} className={className} />
                ) : field.type === "tel" ? (
                  <input
                    name={field.name}
                    type="tel"
                    inputMode="numeric"
                    placeholder={field.label}
                    className={className}
                    onInput={(event) => {
                      event.currentTarget.value = digitsOnly(event.currentTarget.value);
                    }}
                  />
                ) : field.type === "number" ? (
                  <input
                    name={field.name}
                    type="text"
                    inputMode="numeric"
                    placeholder={field.label}
                    className={className}
                    onInput={(event) => {
                      event.currentTarget.value = digitsOnly(event.currentTarget.value);
                    }}
                  />
                ) : (
                  <input name={field.name} type={field.type} placeholder={field.label} className={className} />
                )}
                {errors[field.name] && <span className="mt-1 block text-xs text-[#800020]">{errors[field.name]}</span>}
              </label>
            );
          })}
          <div className="sm:col-span-2">
            <button type="submit" className="group inline-flex items-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-1 pr-1 pl-4 text-sm font-semibold text-white">
              {data.submit_text}
              <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
            {sent && <p className="mt-3 text-sm text-[#151515]">{data.success_text}</p>}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
