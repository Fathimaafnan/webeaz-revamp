import type { Metadata } from "next";
import Link from "next/link";
import ServicesShell from "@/components/services/ServicesShell";
import ServicesCta from "@/components/services/ServicesCta";
import ServiceIcon from "@/components/services/ServiceIcon";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "iOS App Development | WebEaz",
  description:
    "iOS App Development Company. Make Visual Statements by iOS Apps Developed by Us. We Specialise in Delivering Innovative, User-Friendly iPhone/iPad Mobile Applications for Your Business",
  alternates: { canonical: "/ios-app-development" },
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

function IconBadge({ name, warm = false }: { name: "mobile" | "software" | "funnel" | "ads"; warm?: boolean }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 ${warm ? "bg-[linear-gradient(140deg,#9a3412,#b45309)]" : "bg-[linear-gradient(140deg,#0b4b7d,#1076bc)]"}`}>
      <ServiceIcon name={name} className="h-6 w-6 text-white" />
    </span>
  );
}

export default function IosAppPage() {
  return (
    <>
      <ServicesShell
        eyebrow="Services — iOS App Development"
        title="Make Visual Statements by iOS Apps Developed by Us"
        description="We Specialise in Delivering Innovative, User-Friendly iPhone/iPad Mobile Applications for Your Business"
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
                { label: "Years", value: "8+" },
                { label: "iPhone", value: "50K+" },
                { label: "iPad", value: "25K+" },
                { label: "Satisfied", value: "150+" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-line/40 bg-surface p-4 text-center">
                  <div className="text-2xl font-bold text-brand-blue-deep">{stat.value}</div>
                  <div className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-panel overflow-hidden p-0">
            <div className="relative mx-auto w-48 sm:w-56">
              <div className="relative aspect-[9/20] overflow-hidden rounded-2xl border border-line/40 bg-brand-blue-deep/10">
                <div className="flex h-5 w-full items-center justify-between bg-black/80 px-6 pt-2 text-white">
                  <span className="text-[9px] font-semibold">9:41</span>
                  <div className="flex gap-1">
                    <div className="h-2 w-4 bg-white/50" />
                    <div className="h-2 w-4 bg-white/50" />
                  </div>
                </div>
                <div className="space-y-4 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange-soft">
                    <ServiceIcon name="mobile" className="h-6 w-6 text-white" />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="aspect-square rounded-lg bg-brand-blue/10" />
                    <div className="aspect-square rounded-lg bg-brand-orange/10" />
                    <div className="aspect-square rounded-lg bg-brand-blue/10" />
                  </div>
                  <div className="h-16 w-full rounded-lg bg-brand-blue/5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* iOS App Development Section */}
        <div id="benefits" className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="card-panel">
            <PanelBand title="IPHONE APP DEVELOPMENT" accent="orange" />
            <div className="space-y-4 px-6 pb-6 pt-5">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Custom Made iOS Apps For Your Business
              </h2>
              <p className="text-base leading-8 text-ink/70">
                Having an iOS app plays a vital role in the success of a business as it extends the business reach to a large number of high-end buyers. Not only our apps deliver fabulous user experiences, but at the same time also help your business earn a high ROI.
              </p>
              <p className="text-sm leading-7 text-ink/70">
                It is the same as developing a masterpiece, and we have the skill in it. Our professional developers have the expertise in developing incredible wireframes, advanced algorithms, and remarkable interfaces.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="mobile" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">iPhone App Development</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Professional developers with expertise in wireframes, advanced algorithms, and remarkable interfaces for iPhone apps.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="software" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">iPad App Development</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  High-quality iPad applications regardless of version and complexity. Our team understands how users interact with iPad apps.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="funnel" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">iOS UX/UI Design</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Research, analysis &amp; invention for your business. Custom iPad App Development with exceptional user experiences.
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="ads" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Support &amp; Maintenance</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  iPad apps support &amp; maintenance to ensure your app stays up-to-date with iOS updates.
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