import type { Metadata } from "next";
import Link from "next/link";
import ServicesShell from "@/components/services/ServicesShell";
import ServicesCta from "@/components/services/ServicesCta";
import ServiceIcon from "@/components/services/ServiceIcon";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Android App Development | WebEaz",
  description:
    "Leading Android App Development Company. Access Your Business Anywhere, Anytime. Creating Highly Interactive and Feature Rich Android Applications Exclusively for Your Business",
  alternates: { canonical: "/android-app-development" },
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

function IconBadge({ name, warm = false }: { name: "mobile" | "funnel" | "ads" | "software"; warm?: boolean }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 ${warm ? "bg-[linear-gradient(140deg,#9a3412,#b45309)]" : "bg-[linear-gradient(140deg,#0b4b7d,#1076bc)]"}`}>
      <ServiceIcon name={name} className="h-6 w-6 text-white" />
    </span>
  );
}

export default function AndroidAppPage() {
  return (
    <>
      <ServicesShell
        eyebrow="Services — Android App Development"
        title="Leading Android App Development Company"
        description="Access Your Business Anywhere, Anytime. Creating Highly Interactive and Feature Rich Android Applications Exclusively for Your Business"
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
                { label: "Apps Built", value: "500+" },
                { label: "Satisfied", value: "200+" },
                { label: "Android", value: "100%" },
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
              <span className="ml-4 text-xs opacity-70">Android App</span>
            </div>
            <div className="p-8 sm:p-10">
              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-orange-soft shadow-lg">
                    <ServiceIcon name="mobile" className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange-deep text-xs font-bold text-white">
                    5.0
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="h-5 w-40 rounded bg-brand-blue/15" />
                  <div className="flex gap-3">
                    <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue-deep">4.9★</span>
                    <span className="text-xs font-semibold text-brand-orange-deep">10K+ Downloads</span>
                  </div>
                  <div className="h-3 w-56 rounded bg-brand-blue/8" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div id="benefits" className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="card-panel">
            <PanelBand title="ANDROID APP DEVELOPMENT" accent="orange" />
            <div className="space-y-4 px-6 pb-6 pt-5">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                CUSTOM-MADE DEVELOPMENT SERVICE TO BUILD SCALABLE ANDROID APPS
              </h2>
              <p className="text-base leading-8 text-ink/70">
                Being an entrepreneur, if you are not having a business app on the Google Play store, you might miss over 84% of the potential customers that are routine smartphone users. Webeaz Technologies has been at the forefront of developing Android mobile applications that are spontaneous, visually appealing, and technically challenging for leading businesses.
              </p>
              <p className="text-sm leading-7 text-ink/70">
                The main objective of every business is to maximise profits. Android app development aims at increasing this by reaching the target audience directly through mobile applications on Android phones.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="mobile" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Increased Visibility</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Reach millions of Android users directly through the Google Play Store with a custom app.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="funnel" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Increased Sales &amp; Customers</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Drive direct sales through in-app purchases, subscriptions, and mobile payment systems.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="ads" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">High ROI on Low Investment</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Android apps provide better ROI compared to traditional marketing channels with lower development costs.
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="software" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Easy Customization</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Easy to customise as per changing business requirements and scale with your growing business.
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