import type { Metadata } from "next";
import Link from "next/link";
import ServicesShell from "@/components/services/ServicesShell";
import ServicesCta from "@/components/services/ServicesCta";
import ServiceIcon from "@/components/services/ServiceIcon";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Custom Web Design | WebEaz",
  description:
    "Custom Web Design Solutions from the Best Website Design Company. We Build Unique, High Impact and Creative Web Presence for Your Brand.",
  alternates: { canonical: "/web-design" },
};

function PanelBand({ title, accent = "blue" }: { title: string; accent?: "blue" | "orange" }) {
  return (
    <div
      className={`svc-card-band flex h-16 items-center gap-3 px-6 ${
        accent === "orange"
          ? "bg-[linear-gradient(140deg,#9a3412,#b45309)]"
          : "bg-[linear-gradient(140deg,#0b4b7d,#1076bc)]"
      }`}
    >
      <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/90" />
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">{title}</h2>
    </div>
  );
}

function IconBadge({ name, warm = false }: { name: "website" | "software"; warm?: boolean }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 ${warm ? "bg-[linear-gradient(140deg,#9a3412,#b45309)]" : "bg-[linear-gradient(140deg,#0b4b7d,#1076bc)]"}`}>
      <ServiceIcon name={name} className="h-6 w-6 text-white" />
    </span>
  );
}

export default function WebDesignPage() {
  return (
    <>
      <ServicesShell
        eyebrow="Services — Custom Web Design"
        title="Unique Digital Presence for Your Brand"
        description="We build custom, responsive websites that help your brand stand out and engage your audience across all devices. Professional web design that converts visitors into customers."
        variant="cobalt"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
              Let&apos;s Talk <span aria-hidden="true">→</span>
            </Link>
            <Link href="#design-section" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-brand-blue-deep backdrop-blur-sm transition-colors duration-200 hover:border-brand-orange-on-dark hover:text-brand-orange-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              View Our Work
            </Link>
          </div>
        }
      >
        {/* Stats bar + hero visual — content kept exactly as before */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="card-panel overflow-hidden p-0">
            <PanelBand title="WEB DESIGN SERVICES" />
            <div className="grid grid-cols-2 gap-4 p-6 sm:grid-cols-4">
              {[
                { label: "Years", value: "10+" },
                { label: "Projects", value: "500+" },
                { label: "Satisfied", value: "200+" },
                { label: "Designs", value: "15K+" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-line/40 bg-surface p-4 text-center">
                  <div className="text-2xl font-bold text-brand-blue-deep">{stat.value}</div>
                  <div className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-panel overflow-hidden p-0">
            <div className="flex items-center gap-3 bg-brand-blue-deep px-6 py-4 text-white">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-white/40" />
                <span className="h-3 w-3 rounded-full bg-white/40" />
                <span className="h-3 w-3 rounded-full bg-white/40" />
              </div>
              <span className="ml-4 text-xs opacity-70">Custom Website Design</span>
            </div>
            <div className="space-y-4 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange-soft">
                  <ServiceIcon name="website" className="h-6 w-6 text-white" />
                </div>
                <div className="h-6 w-32 rounded bg-brand-blue/15" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="aspect-square rounded-lg border border-brand-orange/20 bg-brand-orange/8" />
                ))}
              </div>
              <div className="space-y-2">
                <div className="h-12 w-full rounded-lg bg-brand-blue/5" />
                <div className="flex gap-3">
                  <div className="h-10 flex-1 rounded-lg bg-brand-orange-soft" />
                  <div className="h-10 flex-1 rounded-lg bg-brand-blue/5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Web Design Expertise Section */}
        <div id="design-section" className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="card-panel">
            <PanelBand title="WEB DESIGN EXPERTISE" accent="orange" />
            <div className="space-y-4 px-6 pb-6 pt-5">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                ENHANCE YOUR ONLINE PRESENCE WITH A STUNNING WEB DESIGN
              </h2>
              <p className="text-base leading-8 text-ink/70">
                Website is regarded as the face of the business and the service that you offer. Having a quality responsive web design plays a vital role in creating a successful online presence. In today&apos;s competitive world, a customised responsive website is a beneficial business tool.
              </p>
              <ul className="mt-2 space-y-3">
                {[
                  "Responsive design that works perfectly on mobile, tablet, and desktop",
                  "Brand-focused design that sets you apart from competitors",
                  "Modern aesthetics with clean, intuitive layouts",
                  "Fast loading times and smooth user experience",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink/70">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="website" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">WordPress Web Design</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Expert WordPress design and development services. From custom themes to plugin integration, we build WordPress sites that are beautiful, fast, and easy to manage.
                </p>
                <ul className="mt-4 space-y-2">
                  <li className="text-sm text-ink/70">Custom WordPress theme development</li>
                  <li className="text-sm text-ink/70">Plugin integration and customization</li>
                  <li className="text-sm text-ink/70">WordPress website maintenance</li>
                  <li className="text-sm text-ink/70">SEO-friendly WordPress structure</li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="software" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Custom Website Design</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  We design smart and customised websites keeping your requirements in mind.
                </p>
                <ul className="mt-4 space-y-2">
                  <li className="text-sm text-ink/70">User friendly interface</li>
                  <li className="text-sm text-ink/70">Helps your brand stand apart from others</li>
                  <li className="text-sm text-ink/70">Guided by the best practices of search engine optimisation</li>
                  <li className="text-sm text-ink/70">Mobile friendly websites</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </ServicesShell>

      {/* Final CTA Section */}
      <ServicesCta
        title="Ready to Design a New Site for Your Business?"
        body="Let us build a unique, responsive website that reflects your brand and drives business growth. Our team is ready to help you stand out."
      >
        <div className="flex flex-col gap-3">
          <span className="text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-orange-light sm:text-center">
            READY TO DESIGN · Let&apos;s Get Started
          </span>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
              Contact Now <span aria-hidden="true">→</span>
            </Link>
            <Link href="/services/technology" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-brand-orange-on-dark hover:text-brand-orange-on-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              View Portfolio
            </Link>
          </div>
        </div>
      </ServicesCta>
    </>
  );
}