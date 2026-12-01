import type { Metadata } from "next";
import Link from "next/link";
import ServicesShell from "@/components/services/ServicesShell";
import ServicesCta from "@/components/services/ServicesCta";
import ServiceIcon from "@/components/services/ServiceIcon";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Cross Platform App Development | WebEaz",
  description:
    "Cross Platform App Development Company. Build a multi-platform experience for your users, business, and industry with HTML5, CSS3 & Javascript frameworks.",
  alternates: { canonical: "/cross-platform-development" },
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

function IconBadge({ name, warm = false }: { name: "mobile" | "ads" | "software" | "funnel"; warm?: boolean }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 ${warm ? "bg-[linear-gradient(140deg,#9a3412,#b45309)]" : "bg-[linear-gradient(140deg,#0b4b7d,#1076bc)]"}`}>
      <ServiceIcon name={name} className="h-6 w-6 text-white" />
    </span>
  );
}

export default function CrossPlatformPage() {
  return (
    <>
      <ServicesShell
        eyebrow="Services — Cross Platform App Development"
        title="Build a Multi-Platform Experience for Your Users, Business, and Industry"
        description="Professional Cross-Platform Mobile Application Development Services"
        variant="cobalt"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
              Have a Brilliant Idea? <span aria-hidden="true">→</span>
            </Link>
            <Link href="#benefits" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-brand-blue-deep backdrop-blur-sm transition-colors duration-200 hover:border-brand-orange-on-dark hover:text-brand-orange-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              View Benefits
            </Link>
          </div>
        }
      >
        {/* Stats bar + hero visual — kept exactly as before */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="card-panel overflow-hidden p-0">
            <PanelBand title="MOBILITY SERVICES" />
            <div className="grid grid-cols-2 gap-4 p-6 sm:grid-cols-4">
              {[
                { label: "Years", value: "10+" },
                { label: "Platforms", value: "50+" },
                { label: "Cost", value: "30-40%" },
                { label: "Satisfied", value: "200+" },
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
              <span className="ml-4 text-xs opacity-70">Cross-Platform Development</span>
            </div>
            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div className="relative">
                  <div className="absolute inset-0 rounded-2xl bg-brand-orange-soft blur-sm" />
                  <div className="relative flex h-32 items-center justify-center rounded-2xl border-2 border-brand-orange/30 bg-white sm:h-40">
                    <ServiceIcon name="mobile" className="h-10 w-10 text-brand-orange-deep" />
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 rounded-2xl bg-brand-blue-soft blur-sm" />
                  <div className="relative flex h-32 items-center justify-center rounded-2xl border-2 border-brand-blue/30 bg-white sm:h-40">
                    <ServiceIcon name="mobile" className="h-10 w-10 text-brand-blue-deep" />
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 rounded-2xl bg-brand-orange-soft blur-sm" />
                  <div className="relative flex h-32 items-center justify-center rounded-2xl border-2 border-brand-orange/30 bg-white sm:h-40">
                    <ServiceIcon name="software" className="h-10 w-10 text-brand-orange-deep" />
                  </div>
                </div>
              </div>
              <div className="relative -mt-8 h-8">
                <div className="absolute left-0 top-4 w-1/2 border-t-2 border-dashed border-brand-orange/40" />
                <div className="absolute left-1/2 top-4 w-1/2 border-t-2 border-dashed border-brand-blue/40" />
              </div>
            </div>
          </div>
        </div>

        {/* Perfect Application Section */}
        <div id="benefits" className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="card-panel">
            <PanelBand title="CROSS-PLATFORM DEVELOPMENT" accent="orange" />
            <div className="space-y-4 px-6 pb-6 pt-5">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                PERFECT APPLICATION THAT EXPRESSES YOUR IDEA
              </h2>
              <p className="text-base leading-8 text-ink/70">
                Give your business a competitive edge with our top-notch cross-platform mobile application development services. Our experienced app developers possess professionals who have mastered web technologies such as HTML5, CSS3 &amp; JavaScript.
              </p>
              <ul className="mt-2 space-y-3">
                {[
                  "Research, analysis & invention for your businesses",
                  "Custom iPad App Development",
                  "iOS app UX/UI Design",
                  "iPad Application Development",
                  "iPad apps support & maintenance",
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
                <IconBadge name="mobile" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Time-Saving Development</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Code once, deploy on all platforms. Faster development cycles and quicker time to market.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="ads" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Cost-Effective</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  30%–40% less than native development. Multiple platforms supported from a single codebase.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="software" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Less Maintenance</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Simplified maintenance with high code reuse across platforms.
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="funnel" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Reusable Codes</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Write code once and reuse across all platforms, reducing repetitive tasks and workload.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </ServicesShell>

      {/* Final CTA Section */}
      <ServicesCta
        title="HAVE A BRILLIANT IDEA FOR AN ANDROID APP?"
        body="Want your App to stand out in the ocean of ordinary? Contact us and watch your idea turn into something popular and highly valued"
      >
        <div className="flex flex-col gap-3">
          <span className="text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-orange-light sm:text-center">
            READY TO BUILD · Let&apos;s Get Started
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