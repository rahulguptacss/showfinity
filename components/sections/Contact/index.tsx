"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import type { ContactData, ContactField } from "../../types";

function SelectField({ field, invalid }: { field: ContactField; invalid: boolean }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  return (
    <div className="relative mt-1">
      <input type="hidden" name={field.name} value={value} />
      <button
        type="button"
        aria-expanded={open}
        aria-invalid={invalid}
        onClick={() => setOpen((current) => !current)}
        className={`flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-left text-sm ${invalid ? "border-[#800020]" : "border-black/10"} ${value ? "text-[#151515]" : "text-[#151515]/45"}`}
      >
        {value || field.label}
        <ChevronDown className={`h-4 w-4 text-[#800020] transition ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.ul
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="absolute z-20 mt-1 max-h-52 w-full overflow-auto rounded-xl border border-[#C5A059]/50 bg-white py-1 shadow-[0_12px_30px_rgba(21,21,21,0.12)]"
          >
            {field.options?.map((option) => (
              <li key={option}>
                <button
                  type="button"
                  onClick={() => {
                    setValue(option);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-sm transition hover:bg-[#800020] hover:text-white ${value === option ? "bg-[#F8F5F0] font-semibold text-[#800020]" : "text-[#151515]"}`}
                >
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

const ease = [0.22, 1, 0.36, 1] as const;

export default function Contact({ data }: { data: ContactData }) {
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
      if (field.type === "tel" && value && !/^[0-9+\-\s]{8,}$/.test(value)) next[field.name] = "Enter a valid phone number.";
    });
    setErrors(next);
    setSent(Object.keys(next).length === 0);
  };

  const details = [
    { icon: MapPin, label: data.address_label, text: data.address },
    { icon: Phone, label: data.phone_label, text: data.phone, href: data.phone_href },
    { icon: Mail, label: data.email_label, text: data.email, href: data.email_href },
    { icon: Clock, label: data.hours_label, text: data.hours },
  ];

  return (
    <section id={data.id} className="bg-white px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-center gap-3">
            <span className="h-0.5 w-8 bg-[#C5A059]" />
            <p className="text-xs font-bold tracking-[0.22em] text-[#800020] uppercase">{data.eyebrow}</p>
            <span className="h-0.5 w-8 bg-[#C5A059]" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.06, ease }} className="mt-3 font-display text-4xl text-[#151515] sm:text-5xl">
            {data.title} <span className="text-[#800020]">{data.title_accent}</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mt-3 text-sm leading-7 text-[#5c534c]">
            {data.description}
          </motion.p>
        </div>

        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[24px] border border-black/10 p-5 shadow-[0_10px_30px_rgba(21,21,21,0.04)] sm:p-6">
            <div className="grid h-full gap-5 sm:grid-cols-[1.05fr_0.95fr]">
              <div>
                <h3 className="font-display text-2xl text-[#151515]">
                  {data.info_title.split(" ").slice(0, -1).join(" ")} <span className="text-[#800020]">{data.info_title.split(" ").slice(-1)}</span>
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#5c534c]">{data.info_text}</p>
                <ul className="mt-5 space-y-4">
                  {details.map((item, index) => {
                    const Icon = item.icon;
                    const content = (
                      <span className="flex items-start gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#C5A059]/20 text-[#800020]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-[#151515]">{item.label}</span>
                          <span className="mt-0.5 block text-sm leading-5 text-[#5c534c]">{item.text}</span>
                        </span>
                      </span>
                    );
                    return (
                      <motion.li key={item.label} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.06 * index }}>
                        {item.href ? <a href={item.href} className="transition hover:text-[#800020]">{content}</a> : content}
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
              <div className="relative min-h-64 overflow-hidden rounded-2xl sm:min-h-full">
                <Image src={data.image} alt={data.image_alt} fill sizes="280px" className="object-cover" />
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, ease }}
            className="rounded-[24px] border border-black/10 p-4 sm:p-5"
          >
            <h3 className="font-display text-2xl text-[#800020]">{data.form_title}</h3>
            <p className="mt-1 text-sm leading-6 text-[#5c534c]">{data.form_text}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {data.fields.map((field) => {
                const className = "mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm outline-none transition focus:border-[#800020]";
                return (
                  <label key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                    <span className="text-xs font-semibold text-[#151515]">
                      {field.label}
                      {field.required ? " *" : ""}
                    </span>
                    {field.type === "textarea" ? (
                      <textarea name={field.name} rows={3} placeholder={field.label} aria-invalid={Boolean(errors[field.name])} className={className} />
                    ) : field.type === "select" ? (
                      <SelectField field={field} invalid={Boolean(errors[field.name])} />
                    ) : (
                      <input name={field.name} type={field.type} placeholder={field.label} aria-invalid={Boolean(errors[field.name])} className={className} />
                    )}
                    {errors[field.name] && <span className="mt-1 block text-xs text-[#800020]">{errors[field.name]}</span>}
                  </label>
                );
              })}
            </div>
            <button type="submit" className="group mt-4 flex w-full items-center justify-center rounded-full border border-[#C5A059]/80 bg-[#800020] py-2.5 text-sm font-semibold text-white">
              {data.submit_text}
              <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#C5A059] text-[#151515] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
            {sent && <p className="mt-3 text-sm text-[#151515]">{data.success_text}</p>}
          </motion.form>
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-6 overflow-hidden rounded-[24px] border border-black/10">
          <iframe title={data.map_title} src={data.map_src} className="h-80 w-full sm:h-[420px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </motion.div>
      </div>
    </section>
  );
}
