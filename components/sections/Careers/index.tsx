"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BarChart3, Briefcase, ChevronDown, Megaphone, Palette, Scale, Sparkles, Upload, Users, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CareerField, CareersData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

const perkIcons = { spark: Sparkles, users: Users, chart: BarChart3, scale: Scale };
const roleIcons = { briefcase: Briefcase, palette: Palette, megaphone: Megaphone };

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export default function Careers({ data }: { data: CareersData }) {
  const router = useRouter();
  const [selected, setSelected] = useState("");
  const [fileName, setFileName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const role = data.roles.find((item) => item.id === selected);

  const choose = (id: string) => {
    setSelected(id);
    document.getElementById("career-apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next: Record<string, string> = {};
    if (!selected) next.role = "Choose a role.";
    data.fields.forEach((field) => {
      const value = String(form.get(field.name) ?? "").trim();
      if (field.required && !value) next[field.name] = `${field.label} is required.`;
      if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) next[field.name] = "Enter a valid email.";
      if (field.type === "tel" && value && !/^\d+$/.test(value)) next[field.name] = "Enter numbers only.";
    });
    if (!fileName) next.resume = "Add a resume file name. This demo does not upload the file.";
    if (form.get("consent") !== "yes") next.consent = "Please agree to the Privacy Policy.";
    const cover = String(form.get("cover") ?? "").trim();
    if (!cover) next.cover = "Cover message is required.";
    setErrors(next);
    if (Object.keys(next).length === 0) router.push("/thank-you");
  };

  return (
    <section id={data.id} className="bg-[#F8F5F0] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-4xl text-[#800020] sm:text-5xl">{data.eyebrow}</h2>
            <p className="mt-3 max-w-md text-sm leading-7 text-[#5c534c]">{data.description}</p>
            <span className="mt-4 block h-0.5 w-16 bg-[#C5A059]" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08, ease }} className="relative h-56 overflow-hidden rounded-2xl sm:h-64">
            <Image src={data.image} alt={data.image_alt} fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
          </motion.div>
        </div>

        <h3 className="mt-14 font-display text-3xl text-[#800020] sm:text-4xl">{data.perks_title}</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.perks.map((perk, index) => {
            const Icon = perkIcons[perk.icon];
            return (
              <motion.article key={perk.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06, ease }} whileHover={{ y: -6 }} className="rounded-2xl border border-[#C5A059]/80 bg-[#F8F5F0] px-4 py-6 text-center">
                <Icon className="mx-auto h-7 w-7 text-[#C5A059]" strokeWidth={1.5} />
                <h4 className="mt-3 font-display text-lg text-[#800020]">{perk.title}</h4>
                <p className="mt-2 text-sm leading-6 text-[#5c534c]">{perk.text}</p>
              </motion.article>
            );
          })}
        </div>

        <h3 className="mt-14 font-display text-3xl text-[#800020] sm:text-4xl">{data.openings_title}</h3>
        <p className="mt-1 text-sm text-[#5c534c]">{data.openings_note}</p>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {data.roles.map((item) => {
            const Icon = roleIcons[item.icon];
            const on = selected === item.id;
            return (
              <motion.article key={item.id} whileHover={{ y: -4 }} className={`rounded-2xl border p-5 ${on ? "border-[#800020] bg-[#800020] text-white" : "border-[#C5A059]/80 bg-white text-[#151515]"}`}>
                <div className="flex items-start gap-3">
                  <Icon className={`h-5 w-5 ${on ? "text-[#C5A059]" : "text-[#800020]"}`} />
                  <div>
                    <h4 className="font-display text-xl">{item.title}</h4>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs ${on ? "bg-white/15 text-white" : "bg-[#F8F5F0] text-[#5c534c]"}`}>{item.category}</span>
                  </div>
                </div>
                <p className={`mt-3 text-sm leading-6 ${on ? "text-white/85" : "text-[#5c534c]"}`}>{item.text}</p>
                <button type="button" onClick={() => choose(item.id)} className={`mt-4 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${on ? "bg-[#C5A059] text-[#151515]" : "bg-[#800020] text-white"}`}>
                  {data.apply_label}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.article>
            );
          })}
        </div>

        <div id="career-apply" className="mt-14 scroll-mt-28 rounded-[28px] border border-[#C5A059] bg-[#F8F5F0] p-4 sm:p-6 lg:p-8">
          <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_0.7fr]">
          <motion.form onSubmit={onSubmit} noValidate initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="font-display text-3xl text-[#800020]">{data.form_title}</h3>
            <p className="mt-1 text-sm text-[#5c534c]">{data.form_text}</p>
            <p className="mt-4 text-sm text-[#151515]">
              <span className="font-semibold">{data.applying_label}</span>{" "}
              {role ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A059] bg-white px-3 py-1 text-xs">
                  <span className="font-semibold text-[#800020]">{role.title}</span>
                  <span className="text-[#5c534c]">{role.category}</span>
                  <button type="button" aria-label="Clear role" onClick={() => setSelected("")} className="text-[#800020]">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ) : (
                <span className="text-[#5c534c]">Select a role above</span>
              )}
            </p>
            {errors.role ? <p className="mt-1 text-xs text-[#800020]">{errors.role}</p> : null}
            <input type="hidden" name="role" value={role?.title ?? ""} />

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {data.fields.map((field) => (
                <label key={field.name} className={field.wide ? "sm:col-span-2" : ""}>
                  <Field field={field} />
                  {errors[field.name] ? <span className="mt-1 block text-xs text-[#800020]">{errors[field.name]}</span> : null}
                </label>
              ))}
            </div>

            <label className="mt-4 block">
              <span className="text-xs font-semibold text-[#151515]">{data.resume_label} <span className="text-[#800020]">*</span></span>
              <span className="mt-1 flex cursor-pointer flex-col items-center rounded-xl border border-dashed border-[#C5A059] bg-white px-4 py-3 text-center">
                <Upload className="h-5 w-5 text-[#800020]" />
                <span className="mt-2 text-sm font-semibold text-[#800020]">{fileName || data.resume_action}</span>
                <span className="mt-1 text-xs text-[#5c534c]">{data.resume_hint}</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="sr-only"
                  onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
                />
              </span>
              {errors.resume ? <span className="mt-1 block text-xs text-[#800020]">{errors.resume}</span> : null}
            </label>

            <label className="mt-4 block">
              <span className="text-xs font-semibold text-[#151515]">{data.cover_label} <span className="text-[#800020]">*</span></span>
              <textarea name="cover" rows={3} placeholder={data.cover_placeholder} className="mt-1 w-full rounded-lg border border-[#C5A059]/50 bg-white px-3 py-2 text-sm outline-none focus:border-[#800020]" />
              {errors.cover ? <span className="mt-1 block text-xs text-[#800020]">{errors.cover}</span> : null}
            </label>

            <label className="mt-4 flex items-start gap-2 text-sm text-[#5c534c]">
              <input name="consent" value="yes" type="checkbox" className="mt-1 accent-[#800020]" />
              <span>
                {data.consent_before}{" "}
                <Link href={data.privacy_href} className="font-semibold text-[#800020] underline">{data.consent_link}</Link>{" "}
                {data.consent_after}
              </span>
            </label>
            {errors.consent ? <p className="mt-1 text-xs text-[#800020]">{errors.consent}</p> : null}

            <button type="submit" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#800020] px-5 py-3 text-sm font-semibold text-white">
              {data.submit_text}
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>

          <motion.aside initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:sticky lg:top-24">
            <p className="text-right text-xs text-[#5c534c]">{data.form_badge}</p>
            <div className="relative mt-3 h-44 overflow-hidden rounded-2xl">
              <Image src={data.side_image} alt={data.side_image_alt} fill sizes="320px" className="object-cover object-[center_18%]" />
            </div>
            <h3 className="mt-4 font-display text-2xl text-[#800020]">{data.process_title}</h3>
            <p className="mt-1 text-sm leading-6 text-[#5c534c]">{data.process_text}</p>
            <ol className="mt-4 space-y-4">
              {data.steps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#C5A059] text-xs font-bold text-white">{index + 1}</span>
                  <div>
                    <p className="text-sm font-semibold text-[#800020]">{step.title}</p>
                    <p className="text-sm leading-6 text-[#5c534c]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.aside>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ field }: { field: CareerField }) {
  const className = "mt-1 w-full rounded-lg border border-[#C5A059]/50 bg-white px-3 py-2 text-sm outline-none focus:border-[#800020]";
  return (
    <>
      <span className="text-xs font-semibold text-[#151515]">
        {field.label}
        {field.required ? <span className="text-[#800020]"> *</span> : null}
      </span>
      {field.type === "select" ? (
        <SelectField name={field.name} placeholder={field.placeholder} options={field.options ?? []} />
      ) : (
        <input
          name={field.name}
          type={field.type === "tel" ? "text" : field.type}
          inputMode={field.type === "tel" ? "numeric" : undefined}
          placeholder={field.placeholder}
          className={className}
          onInput={field.type === "tel" ? (event) => { event.currentTarget.value = digitsOnly(event.currentTarget.value); } : undefined}
        />
      )}
    </>
  );
}

function SelectField({ name, placeholder, options }: { name: string; placeholder: string; options: string[] }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  return (
    <div className="relative mt-1">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className={`flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-left text-sm ${value ? "border-[#800020] text-[#151515]" : "border-[#C5A059]/50 text-[#151515]/45"}`}
      >
        {value || placeholder}
        <ChevronDown className={`h-4 w-4 text-[#800020] transition ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.ul initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} className="absolute z-20 mt-1 max-h-48 w-full overflow-auto rounded-xl border border-[#C5A059]/60 bg-white py-1 shadow-lg">
            {options.map((option) => (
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
