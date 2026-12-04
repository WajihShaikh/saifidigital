import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Saifi Digital. Tell us about your business and we usually reply within 1 to 3 hours.",
};

const channels = [
  { label: "WhatsApp", value: "Chat with us now", href: site.whatsapp },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Fiverr", value: "fiverr.com/moiz54", href: site.socials.fiverr },
  { label: "LinkedIn", value: "in/abdul-moiz-ghazanfar", href: site.socials.linkedin },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={["Let's build", { em: "yours next." }]}
        description="Message us on WhatsApp or Fiverr, or send an email. Tell us about your business, your timeline and what success looks like."
      />
      <section className="container-x grid gap-10 pb-28 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <ContactForm />
        </Reveal>
        <div className="flex flex-col gap-4">
          <Stagger className="flex flex-col gap-3">
            {channels.map((c) => (
              <StaggerItem key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.07] bg-card p-6 transition-colors hover:border-primary/30"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{c.label}</p>
                    <p className="mt-1 truncate font-medium">{c.value}</p>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all group-hover:rotate-45 group-hover:text-primary" />
                </a>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="rounded-2xl bg-primary p-6 text-primary-foreground">
            <Mail className="size-5" />
            <p className="mt-6 text-xl font-semibold tracking-tight">We reply within 1 to 3 hours.</p>
            <p className="mt-2 text-sm opacity-75">
              Every inquiry is read by a senior team member, not a sales rep. You will get a clear next step, not a sales
              script.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
