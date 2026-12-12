"use client";

import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Lock } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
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

const inputClass = "mt-1.5 w-full rounded-lg border border-[#C5A059]/45 bg-white px-3 py-2.5 text-sm text-[#151515] outline-none transition placeholder:text-[#151515]/40 focus:border-[#800020]";

function DateField({ field, invalid }: { field: ContactField; invalid: boolean }) {
  const [value, setValue] = useState("");
  const [min, setMin] = useState("");

  useEffect(() => {
    setMin(todayIso());
  }, []);

  return (
    <div className="relative mt-1.5">
      {!value ? (
        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-[#151515]/40">
          {field.placeholder ?? field.label}
        </span>
      ) : null}
      <input
        name={field.name}
        type="date"
        min={min || undefined}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className={`${inputClass} mt-0 ${invalid ? "border-[#800020]" : ""} ${value ? "" : "text-transparent"} [color-scheme:light]`}
      />
    </div>
  );
}

function SelectField({ field, invalid }: { field: ContactField; invalid: boolean }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  return (
    <div className="relative mt-1.5">
      <input type="hidden" name={field.name} value={value} />
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className={`flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2.5 text-left text-sm ${invalid ? "border-[#800020]" : "border-[#C5A059]/45"} ${value ? "text-[#151515]" : "text-[#151515]/40"}`}
      >
        {value || field.placeholder || field.label}
        <ChevronDown className={`h-4 w-4 text-[#800020] transition ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.ul initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} className="absolute z-20 mt-1 max-h-52 w-full overflow-auto rounded-xl border border-[#C5A059]/50 bg-white py-1 shadow-lg">
            {field.options?.map((option) => (
              <li key={option}>
                <button
                  type="button"
                  onClick={() => {
                    setValue(option);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-sm hover:bg-[#800020] hover:text-white ${value === option ? "bg-[#F8F5F0] font-semibold text-[#800020]" : "text-[#151515]"}`}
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

function FieldControl({ field, invalid }: { field: ContactField; invalid: boolean }) {
  if (field.type === "textarea") {
    return <textarea name={field.name} rows={4} placeholder={field.placeholder ?? field.label} className={`${inputClass} resize-y ${invalid ? "border-[#800020]" : ""}`} />;
  }
  if (field.type === "select") return <SelectField field={field} invalid={invalid} />;
  if (field.type === "date") return <DateField field={field} invalid={invalid} />;
  if (field.type === "tel" || field.type === "number") {
    return (
      <input
        name={field.name}
        type="text"
        inputMode="numeric"
        placeholder={field.placeholder ?? field.label}
        className={`${inputClass} ${invalid ? "border-[#800020]" : ""}`}
        onInput={(event) => {
          event.currentTarget.value = digitsOnly(event.currentTarget.value);
        }}
      />
    );
  }
  return <input name={field.name} type={field.type} placeholder={field.placeholder ?? field.label} className={`${inputClass} ${invalid ? "border-[#800020]" : ""}`} />;
}

export default function Quote({ data }: { data: QuoteData }) {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});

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
    if (Object.keys(next).length === 0) router.push("/thank-you");
  };

  return (
    <section id={data.id} className="bg-[#F8F5F0] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[1.35fr_0.75fr]">
        <motion.form
          onSubmit={onSubmit}
          noValidate
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ease }}
          className="rounded-[28px] border border-[#C5A059]/70 bg-[#F8F5F0] p-5 shadow-[0_10px_30px_rgba(21,21,21,0.04)] sm:p-7"
        >
          <h2 className="font-display text-3xl text-[#800020] sm:text-4xl">
            {data.title} {data.title_accent}
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#5c534c]">{data.form_text}</p>

          <div className="mt-6 space-y-7">
            {data.groups.map((group) => {
              const fields = data.fields.filter((field) => field.group === group.id);
              return (
                <fieldset key={group.id}>
                  <legend className="flex w-full items-center gap-3">
                    <span className="font-display text-lg text-[#C5A059]">{group.number}</span>
                    <span className="font-display text-xl text-[#800020]">{group.title}</span>
                    <span className="h-px flex-1 bg-[#C5A059]/70" />
                  </legend>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {fields.map((field) => (
                      <label key={field.name} className={field.type === "textarea" || field.name === "budget" ? "sm:col-span-2" : ""}>
                        <span className="text-xs font-semibold text-[#151515]">
                          {field.label}
                          {field.required ? <span className="text-[#800020]"> *</span> : null}
                        </span>
                        <FieldControl field={field} invalid={Boolean(errors[field.name])} />
                        {errors[field.name] ? <span className="mt-1 block text-xs text-[#800020]">{errors[field.name]}</span> : null}
                      </label>
                    ))}
                  </div>
                </fieldset>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" className="group inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-lg bg-[#800020] px-6 py-3 text-sm font-semibold text-white">
              {data.submit_text}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
            <p className="flex items-start gap-2 text-xs leading-5 text-[#5c534c]">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#800020]" />
              {data.privacy}
            </p>
          </div>
        </motion.form>

        <div className="space-y-5 lg:sticky lg:top-24">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative h-64 overflow-hidden rounded-[24px] border border-[#C5A059]/70 sm:h-72">
            <Image src={data.image} alt={data.image_alt} fill sizes="420px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/75 via-[#151515]/15 to-transparent" />
            <p className="absolute right-5 bottom-5 left-5 font-display text-3xl leading-tight text-white italic sm:text-4xl">{data.image_caption}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }} className="rounded-[24px] border border-[#C5A059]/70 bg-[#F8F5F0] p-5">
            <h3 className="font-display text-2xl text-[#800020]">{data.next_title}</h3>
            <ol className="mt-4 space-y-4">
              {data.steps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#C5A059] text-xs font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#800020]">{step.title}</p>
                    <p className="mt-0.5 text-sm leading-6 text-[#5c534c]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
