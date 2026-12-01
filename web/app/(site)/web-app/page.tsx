import type { Metadata } from "next";
import Link from "next/link";
import ServicesShell from "@/components/services/ServicesShell";
import ServicesCta from "@/components/services/ServicesCta";
import ServiceIcon from "@/components/services/ServiceIcon";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Web Application Development | WebEaz",
  description:
    "Web Application Development. Build feature-rich web applications that solve real business problems with scalable solutions.",
  alternates: { canonical: "/web-app" },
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

function IconBadge({ name, warm = false }: { name: "software" | "funnel" | "ads" | "website"; warm?: boolean }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 ${warm ? "bg-[linear-gradient(140deg,#9a3412,#b45309)]" : "bg-[linear-gradient(140deg,#0b4b7d,#1076bc)]"}`}>
      <ServiceIcon name={name} className="h-6 w-6 text-white" />
    </span>
  );
}

export default function WebAppPage() {
  return (
    <>
      <ServicesShell
        eyebrow="Services — Web Application Development"
        title="Build Feature-Rich Web Applications That Solve Real Business Problems"
        description="Scalable web solutions that drive growth and deliver measurable results for businesses of all sizes"
        variant="cobalt"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
              Start Your Project <span aria-hidden="true">→</span>
            </Link>
            <Link href="#lifecycle" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-brand-blue-deep backdrop-blur-sm transition-colors duration-200 hover:border-brand-orange-on-dark hover:text-brand-orange-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Our Process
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
                { label: "Apps Built", value: "200+" },
                { label: "Happy Clients", value: "150+" },
                { label: "Formats", value: "20+" },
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
              <span className="ml-4 text-xs opacity-70">Web Application Dashboard</span>
            </div>
            <div className="p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-3">
                  <div className="rounded-lg border border-line/40 bg-brand-blue/5 p-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-brand-orange-deep" />
                      <span className="text-sm font-semibold text-muted">Active Users</span>
                    </div>
                    <div className="mt-2 text-2xl font-bold text-brand-blue-deep">24.5K</div>
                    <div className="mt-1 text-xs text-brand-orange-deep">+12% this month</div>
                  </div>
                  <div className="rounded-lg border border-line/40 bg-brand-orange/5 p-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-brand-blue-deep" />
                      <span className="text-sm font-semibold text-muted">Revenue</span>
                    </div>
                    <div className="mt-2 text-2xl font-bold text-brand-orange-deep">$48K</div>
                    <div className="mt-1 text-xs text-brand-blue-deep">+8% this month</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 w-32 rounded bg-brand-blue/15" />
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-10 rounded bg-brand-orange/10" />
                    <div className="h-10 rounded bg-brand-blue/5" />
                  </div>
                  <div className="h-10 w-full rounded bg-brand-blue/5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Services Section */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="card-panel">
            <PanelBand title="WEB APPLICATION DEVELOPMENT" accent="orange" />
            <div className="space-y-4 px-6 pb-6 pt-5">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                WE DEVELOP CUSTOM WEB APPLICATIONS
              </h2>
              <p className="text-base leading-8 text-ink/70">
                Web applications have become the backbone of businesses today. From enterprise software and workflow automation to customer portals and data management systems, we design and build scalable web applications that solve real business problems.
              </p>
              <p className="text-sm leading-7 text-ink/70">
                We combine strategic design thinking with deep technical expertise. The result is a web application that is intuitive, reliable, and grows with your business.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="software" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Enterprise Web Apps</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Scalable applications for internal teams and business processes, connecting people and data.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="funnel" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Business Portals</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Centralized web portals for customers and partners with secure access and management tools.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="ads" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Web Solutions</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Custom solutions built around your business model, workflows, and data requirements.
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="website" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Full Cycle Development</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Planning, design, development, testing, and deployment - a complete end-to-end web app journey.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Development Lifecycle Section */}
        <div id="lifecycle" className="mt-14 card-panel overflow-hidden p-0">
          <PanelBand title="DEVELOPMENT LIFECYCLE" accent="orange" />
          <div className="px-6 pb-6 pt-5">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">How We Build Web Applications</h2>
            <p className="mt-2 text-sm leading-7 text-ink/70">
              Our Process — A systematic, proven process that ensures quality and reliability at every stage
            </p>
          </div>
          <div className="grid gap-5 px-6 pb-6 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="funnel" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">1. Discovery &amp; Analysis</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Understanding requirements, user needs, and business goals before development begins.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="website" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">2. Design &amp; Prototyping</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Wireframes, mockups, and interactive prototypes for user validation and feedback.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="software" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">3. Development &amp; Testing</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Agile development with continuous integration and comprehensive testing throughout.
                </p>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="ads" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">4. Launch &amp; Support</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Deployment, performance monitoring, and ongoing maintenance support.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </ServicesShell>

      {/* Final CTA Section */}
      <ServicesCta
        title="HAVE A BRILLIANT IDEA FOR A WEB APPLICATION?"
        body="Let's build a web application that drives business growth and delivers measurable results."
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