import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceIcon from "@/components/services/ServiceIcon";

export const metadata: Metadata = {
  title: "Cloud Solutions | WebEaz",
  description:
    "Cloud services that provide compute power, content delivery and database storage to help businesses scale and grow.",
  alternates: { canonical: "/cloud-solutions" },
};

export default function CloudSolutionsPage() {
  return (
    <main>
      {/* Hero Section - Premium */}
      <section className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 md:pt-44 lg:pt-52">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-80 sm:w-96 h-80 sm:h-96 bg-gradient-to-br from-brand-orange/25 via-brand-blue/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 sm:w-96 h-80 sm:h-96 bg-gradient-to-br from-brand-blue/20 to-transparent rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-orange-soft bg-brand-orange-soft/30 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-orange-deep">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-orange-deep animate-pulse" />
                  CLOUD SOLUTIONS
                </div>
                <SectionHeading
                  eyebrow="Cloud Solutions"
                  title="Secure Cloud Services for Business Growth"
                  description="Compute power, content delivery, and database storage that help businesses scale without limits."
                />
                <div className="flex flex-wrap gap-4">
                  <a href="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-semibold text-ink shadow-md shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
                    Contact Now
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>

              {/* Hero Visual - Cloud architecture mockup */}
              <div className="relative mt-8 lg:mt-0">
                <div className="overflow-hidden rounded-3xl border border-line/40 bg-white shadow-2xl">
                  <div className="flex items-center gap-2 border-b border-line/30 bg-brand-blue-deep px-6 py-4 text-white">
                    <span className="text-xs opacity-60">Cloud Dashboard</span>
                  </div>
                  <div className="space-y-4 p-6 sm:p-8">
                    <div className="h-3 w-40 rounded bg-brand-blue/15" />
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-16 rounded-xl bg-brand-orange/10 border border-brand-orange/20" />
                      <div className="h-16 rounded-xl bg-brand-blue/5" />
                    </div>
                    <div className="h-20 rounded-xl bg-brand-orange/5 border border-dashed border-line/30" />
                    <div className="flex gap-3">
                      <div className="h-10 flex-1 rounded bg-brand-blue/8" />
                      <div className="h-10 flex-1 rounded bg-brand-orange-soft/60" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Benefits - Premium */}
      <section className="py-20 sm:py-24 md:py-28 lg:py-32">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-2 md:gap-16 items-start">
            <div className="space-y-4">
              <Reveal>
                <h2 className="text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">Cloud Services That Scale Your Business</h2>
              </Reveal>
              <Reveal delay={80}>
                <p className="text-lead text-muted max-w-lg">
                  Cloud hosting gives businesses room to scale without buying hardware up front. WebEaz provides comprehensive cloud solutions on Amazon Web Services alongside the workspace and hosting services your growing team needs.
                </p>
              </Reveal>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Reveal>
                <div className="group overflow-hidden rounded-2xl border border-line/40 bg-gradient-to-br from-white to-brand-orange-soft/20 p-6 shadow-md hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300">
                  <ServiceIcon name="cloud" className="h-7 w-7 text-brand-orange-deep mb-4" />
                  <h3 className="font-semibold text-ink">Infrastructure Provisioning</h3>
                  <p className="mt-2 text-sm text-muted">Set up scalable cloud infrastructure on AWS with proper resource allocation.</p>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <div className="group overflow-hidden rounded-2xl border border-line/40 bg-gradient-to-br from-white to-brand-blue-soft/20 p-6 shadow-md hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300">
                  <ServiceIcon name="website" className="h-7 w-7 text-brand-blue-deep mb-4" />
                  <h3 className="font-semibold text-ink">Content Delivery</h3>
                  <p className="mt-2 text-sm text-muted">Set up reliable content delivery networks for fast, global access to your applications.</p>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <div className="group overflow-hidden rounded-2xl border border-line/40 bg-gradient-to-br from-white to-brand-orange-soft/20 p-6 shadow-md hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300">
                  <ServiceIcon name="software" className="h-7 w-7 text-brand-orange-deep mb-4" />
                  <h3 className="font-semibold text-ink">Database Storage</h3>
                  <p className="mt-2 text-sm text-muted">Configure secure database storage with backup and recovery solutions.</p>
                </div>
              </Reveal>
              <Reveal delay={240}>
                <div className="group overflow-hidden rounded-2xl border border-line/40 bg-gradient-to-br from-white to-brand-blue-soft/20 p-6 shadow-md hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300">
                  <ServiceIcon name="ads" className="h-7 w-7 text-brand-blue-deep mb-4" />
                  <h3 className="font-semibold text-ink">Business Productivity</h3>
                  <p className="mt-2 text-sm text-muted">Set up Microsoft 365 and Google Workspace for seamless business productivity.</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pt-12 pb-16 sm:pt-16 md:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Ready to Scale"
              title="Ready to Scale Your Business with Cloud Solutions?"
              description="Deploy secure cloud infrastructure that grows with your business."
            />
          </Reveal>
          <Reveal delay={120}>
            <a href="/contact" className="inline-flex items-center gap-2 mt-8 rounded-full bg-brand-orange px-8 py-3.5 text-sm font-semibold text-ink shadow-md hover:bg-brand-orange-deep transition-all duration-200">
              Contact Now
              <span>→</span>
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}