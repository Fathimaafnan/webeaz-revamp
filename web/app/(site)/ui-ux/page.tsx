import type { Metadata } from "next";
import Link from "next/link";
import ServicesShell from "@/components/services/ServicesShell";
import ServicesCta from "@/components/services/ServicesCta";
import ServiceIcon from "@/components/services/ServiceIcon";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "UI/UX Design | WebEaz",
  description:
    "User experience and interface design services. Create intuitive, engaging digital experiences that drive user engagement and conversion.",
  alternates: { canonical: "/ui-ux" },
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

function IconBadge({ name, warm = false }: { name: "website" | "product" | "software" | "funnel"; warm?: boolean }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 ${warm ? "bg-[linear-gradient(140deg,#9a3412,#b45309)]" : "bg-[linear-gradient(140deg,#0b4b7d,#1076bc)]"}`}>
      <ServiceIcon name={name} className="h-6 w-6 text-white" />
    </span>
  );
}

export default function UIDesignPage() {
  return (
    <>
      <ServicesShell
        eyebrow="Services — UI/UX Design"
        title="It Does Not Matter What You Offer, It's How You Present It"
        description="We Capture Your Ideas and Develop Responsive Interfaces by Adapting New Technologies to Delight Users and Drive Engagement."
        variant="cobalt"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
              Let&apos;s Talk <span aria-hidden="true">→</span>
            </Link>
            <Link href="#ux-section" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-brand-blue-deep backdrop-blur-sm transition-colors duration-200 hover:border-brand-orange-on-dark hover:text-brand-orange-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Our Design Process
            </Link>
          </div>
        }
      >
        {/* Stats bar + hero visual — content kept exactly as before */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="card-panel overflow-hidden p-0">
            <PanelBand title="UI/UX DESIGN SERVICES" />
            <div className="grid grid-cols-2 gap-4 p-6 sm:grid-cols-4">
              {[
                { label: "Years", value: "8+" },
                { label: "Projects", value: "300+" },
                { label: "Designs", value: "50K+" },
                { label: "Satisfied", value: "100+" },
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
              <span className="ml-4 text-xs opacity-70">UX/UI Wireframe Preview</span>
            </div>
            <div className="space-y-5 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded border border-dashed border-brand-orange/40" />
                <div className="h-6 w-36 rounded bg-brand-orange-soft" />
              </div>
              <div className="h-28 w-full rounded border border-dashed border-line/40 bg-brand-blue/5" />
              <div className="grid gap-3 sm:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-14 rounded bg-brand-orange-soft/60" />
                ))}
              </div>
              <div className="flex gap-3">
                <div className="h-10 flex-1 rounded bg-brand-blue/8" />
                <div className="h-10 flex-1 rounded bg-brand-orange-soft/60" />
              </div>
            </div>
          </div>
        </div>

        {/* UX Research & Interface Design Section */}
        <div id="ux-section" className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="card-panel">
            <PanelBand title="UX & UI DESIGN" accent="orange" />
            <div className="space-y-4 px-6 pb-6 pt-5">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                User Experience Research &amp; Interface Design
              </h2>
              <p className="text-base leading-8 text-ink/70">
                We understand your users&apos; needs, behaviors, and pain points through comprehensive research. Our evidence-based approach ensures design decisions that resonate with your target audience and create intuitive digital experiences that drive engagement.
              </p>
              <ul className="mt-2 space-y-3">
                {[
                  "User research and persona development",
                  "Usability testing and feedback analysis",
                  "User journey mapping and flow optimization",
                  "Visual interface design and branding integration",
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
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">User Interface Design</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Visual interfaces that are both beautiful and intuitive. We create interfaces that guide users naturally through your digital product while reinforcing your brand identity.
                </p>
                <ul className="mt-4 space-y-2">
                  <li className="text-sm text-ink/70">Visual design and branding integration</li>
                  <li className="text-sm text-ink/70">Typography and color system design</li>
                  <li className="text-sm text-ink/70">Interactive element design</li>
                  <li className="text-sm text-ink/70">Responsive interface design</li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="product" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">UX Strategy</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  A comprehensive UX strategy that aligns with your business goals and user needs. We ensure every interaction serves a purpose and drives your objectives forward.
                </p>
                <ul className="mt-4 space-y-2">
                  <li className="text-sm text-ink/70">Information architecture</li>
                  <li className="text-sm text-ink/70">Interaction design strategy</li>
                  <li className="text-sm text-ink/70">Usability guidelines and standards</li>
                  <li className="text-sm text-ink/70">Design system creation</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Digital Transformation Through Design */}
        <div className="mt-14 card-panel overflow-hidden p-0">
          <PanelBand title="DIGITAL TRANSFORMATION" accent="orange" />
          <div className="px-6 pb-6 pt-5">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Digital Transformation Through Design</h2>
            <p className="mt-2 text-sm leading-7 text-ink/70">
              Through Design — We specialize in creating digital experiences that help your business reach its goals. From user research to final design, our UI/UX services ensure every user interaction feels natural and smooth.
            </p>
          </div>
          <div className="grid gap-5 px-6 pb-6 sm:grid-cols-3">
            <Reveal>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="product" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Design System Creation</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Building consistent, scalable design systems that align with your brand and accelerate design workflow.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="software" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Wireframe &amp; Prototype</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Low-fidelity wireframes and interactive prototypes to validate your ideas before development begins.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="funnel" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Usability Testing</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Data-driven usability testing and heuristic evaluations to identify issues before launch.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </ServicesShell>

      {/* Final CTA Section */}
      <ServicesCta
        title="Let's Create Something Amazing Together"
        body="Tell us about your project and we'll help you create a digital experience your users will love."
      >
        <div className="flex flex-col gap-3">
          <span className="text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-orange-light sm:text-center">
            LET&apos;S CREATE TOGETHER · Let&apos;s Create Something Amazing
          </span>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
              Start Your Project <span aria-hidden="true">→</span>
            </Link>
            <Link href="/services/technology" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-brand-orange-on-dark hover:text-brand-orange-on-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              View UX Portfolio
            </Link>
          </div>
        </div>
      </ServicesCta>
    </>
  );
}