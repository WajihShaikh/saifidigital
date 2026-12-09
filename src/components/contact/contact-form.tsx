"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";

const projectTypes = ["Business website", "Online store", "Landing page", "Redesign", "Migration", "Custom web app", "Not sure yet"];
const budgets = ["$750 – $1,000", "$1,000 – $1,500", "$1,500 – $2,500", "$2,500+", "Not sure yet"];

function ChipGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset><legend className="mb-3 text-sm font-medium">{label}</legend><div className="flex flex-wrap gap-2">{options.map((o) => (<button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)} className={cn("rounded-full border px-4 py-2 text-sm transition-all duration-300", value === o ? "border-primary bg-primary text-primary-foreground" : "border-white/10 text-foreground/75 hover:border-white/30 hover:text-foreground")}>{o}</button>))}</div></fieldset>
  );
}

export function ContactForm() {
  const [type, setType] = useState(projectTypes[0]);
  const [budget, setBudget] = useState(budgets[2]);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [`Name: ${data.get("name")}`, `Email: ${data.get("email")}`, `Project type: ${type}`, `Budget: ${budget}`, "", String(data.get("details") ?? "")].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New project: ${type}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = "h-12 rounded-xl border-white/10 bg-white/[0.03] px-4 text-base focus-visible:border-primary/60";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8 rounded-3xl border border-white/[0.07] bg-card p-6 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2"><div className="flex flex-col gap-2"><Label htmlFor="name">Your name</Label><Input id="name" name="name" required autoComplete="name" placeholder="Jane Cooper" className={field} /></div><div className="flex flex-col gap-2"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={field} /></div></div>
      <ChipGroup label="Project type" options={projectTypes} value={type} onChange={setType} />
      <ChipGroup label="Budget (USD)" options={budgets} value={budget} onChange={setBudget} />
      <div className="flex flex-col gap-2"><Label htmlFor="details">Tell us about the project</Label><Textarea id="details" name="details" required rows={6} placeholder="What do you need, and what should it do?" className="min-h-36 rounded-xl border-white/10 bg-white/[0.03] px-4 py-3 text-base focus-visible:border-primary/60" /></div>
      <motion.button type="submit" whileTap={{ scale: 0.98 }} className="group inline-flex h-12 items-center justify-center gap-2 self-start rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Send project enquiry<ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></motion.button>
      {sent && <p className="text-sm text-muted-foreground" role="status">Your email app should open with the project details ready to send.</p>}
    </form>
  );
}
