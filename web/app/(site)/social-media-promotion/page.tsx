import type { Metadata } from "next";
import Link from "next/link";
import ServicesShell from "@/components/services/ServicesShell";
import ServicesCta from "@/components/services/ServicesCta";
import ServiceIcon from "@/components/services/ServiceIcon";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "SMM (Social Media Marketing) | WebEaz",
  description:
    "Social Media Marketing services. Build a strong social media presence and connect with your customers where they already spend time.",
  alternates: { canonical: "/social-media-promotion" },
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

function IconBadge({ name, warm = false }: { name: "social" | "content" | "funnel" | "ads"; warm?: boolean }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 ${warm ? "bg-[linear-gradient(140deg,#9a3412,#b45309)]" : "bg-[linear-gradient(140deg,#0b4b7d,#1076bc)]"}`}>
      <ServiceIcon name={name} className="h-6 w-6 text-white" />
    </span>
  );
}

export default function SsmPage() {
  return (
    <>
      <ServicesShell
        eyebrow="Services — Social Media Marketing"
        title="4.7 Billion People Use Social Media! Is Your Business Active There?"
        description="Build a Strong Social Media Presence for Your Business with Us. We'll Connect with Your Customers via Social Media."
        variant="ember"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
              Connect Now <span aria-hidden="true">→</span>
            </Link>
            <Link href="#benefits" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-brand-blue-deep backdrop-blur-sm transition-colors duration-200 hover:border-brand-orange-on-dark hover:text-brand-orange-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              See Benefits
            </Link>
          </div>
        }
      >
        {/* Stats bar — kept exactly as before */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Social Media Users", value: "4.9B+" },
            { label: "Engagement Rate", value: "5.2%" },
            { label: "Platforms", value: "15+" },
            { label: "Years", value: "8+" },
          ].map((stat) => (
            <div key={stat.label} className="card-panel p-4 text-center">
              <div className="text-2xl font-bold text-brand-blue-deep">{stat.value}</div>
              <div className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-muted">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Social Media Handling Section */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="card-panel">
            <PanelBand title="Social Media Handling & Management" />
            <div className="space-y-4 px-6 pb-6 pt-5">
              <p className="text-base leading-8 text-ink/70">
                We create and manage a social presence that connects the business to its customers. Our social media handling covers profile setup and branding, content planning, and management. We build and manage a social presence that connects the business to its customers, including Facebook Marketing and Mobile App Marketing for products.
              </p>
              <ul className="mt-2 space-y-3">
                {[
                  "Profile and page setup and branding",
                  "Content planning, creating and publishing",
                  "Social promotions and campaigns",
                  "Audience engagement and community response",
                  "Mobile App Marketing for launched applications",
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
                <IconBadge name="social" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Profile &amp; Page Setup</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Profile and page setup and branding across social media platforms.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="content" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Content Planning &amp; Publishing</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Regular content creation, scheduling and publishing of engaging posts and stories.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="funnel" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Social Promotions</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Running campaigns and special promotions to boost brand visibility and engagement.
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="ads" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Audience Engagement</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Active community management, responding to comments and messages to build relationships.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Benefits Section */}
        <div id="benefits" className="mt-14 card-panel overflow-hidden p-0">
          <PanelBand title="Benefits of SMM — Advantages of Social Media Marketing" accent="orange" />
          <p className="mt-5 px-6 text-sm leading-7 text-ink/70">
            Why social media is essential for your business growth.
          </p>
          <div className="mt-5 grid gap-5 px-6 pb-6 sm:grid-cols-2 lg:grid-cols-3">
            <Reveal>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="funnel" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Stronger Brand Presence</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  A consistent, visible brand presence that customers recognize and remember.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="social" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Direct Customer Connection</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Direct connection with existing customers and immediate engagement opportunities.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="content" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Increased Reach &amp; Engagement</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Support for both organic discovery and paid campaigns to expand reach.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </ServicesShell>

      {/* CTA Section */}
      <ServicesCta
        title="Ready to Boost Your Social Media Presence?"
        body="Start building a strong social media presence for your brand today."
      >
        <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
          Get Started Today <span aria-hidden="true">→</span>
        </Link>
      </ServicesCta>
    </>
  );
}