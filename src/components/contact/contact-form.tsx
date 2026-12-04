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
const budgets = ["Under $500", "$500 – $1,000", "$1,000 – $3,000", "$3,000 – $5,000", "$5,000+", "Not sure yet"];

function ChipGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-all duration-300",
              value === o
                ? "border-primary bg-primary text-primary-foreground"
                : "border-white/10 text-foreground/75 hover:border-white/30 hover:text-foreground",
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Inquiry form. Opens the visitor's email app with every field filled in, addressed to the studio. */
export function ContactForm() {
  const [type, setType] = useState(projectTypes[0]);
  const [budget, setBudget] = useState(budgets[2]);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Project type: ${type}`,
      `Budget: ${budget}`,
      "",
      String(data.get("details") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New project: ${type}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = "h-12 rounded-xl border-white/10 bg-white/[0.03] px-4 text-base focus-visible:border-primary/60";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8 rounded-3xl border border-white/[0.07] bg-card p-6 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Your name</Label>
          <Input id="name" name="name" required autoComplete="name" placeholder="Jane Cooper" className={field} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={field} />
        </div>
      </div>
      <ChipGroup label="Project type" options={projectTypes} value={type} onChange={setType} />
      <ChipGroup label="Budget" options={budgets} value={budget} onChange={setBudget} />
      <div className="flex flex-col gap-2">
        <Label htmlFor="details">Project details</Label>
        <Textarea
          id="details"
          name="details"
          rows={5}
          placeholder="Tell us about your business, your timeline and what success looks like."
          className="min-h-36 rounded-xl border-white/10 bg-white/[0.03] p-4 text-base focus-visible:border-primary/60"
        />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">Opens your email app with everything filled in.</p>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-8 font-medium text-primary-foreground"
        >
          {sent ? "Opening your email app…" : "Send inquiry"} <ArrowUpRight className="size-4" />
        </motion.button>
      </div>
    </form>
  );
}
