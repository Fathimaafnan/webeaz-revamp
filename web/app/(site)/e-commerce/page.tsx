import type { Metadata } from "next";
import Link from "next/link";
import ServicesShell from "@/components/services/ServicesShell";
import ServicesCta from "@/components/services/ServicesCta";
import ServiceIcon from "@/components/services/ServiceIcon";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "E-Commerce Solutions | WebEaz",
  description:
    "Get a Customized E-commerce Website That Turns Visitors into Customers. End-to-End E-Commerce solutions for your business.",
  alternates: { canonical: "/e-commerce" },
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

function IconBadge({ name, warm = false }: { name: "ecommerce" | "marketing"; warm?: boolean }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 ${warm ? "bg-[linear-gradient(140deg,#9a3412,#b45309)]" : "bg-[linear-gradient(140deg,#0b4b7d,#1076bc)]"}`}>
      <ServiceIcon name={name} className="h-6 w-6 text-white" />
    </span>
  );
}

export default function ECommercePage() {
  return (
    <>
      <ServicesShell
        eyebrow="Services — E-Commerce Solutions"
        title="E-commerce website development"
        description="Get a Customized E-commerce Website That Turns Visitors into Customers. High-converting online stores built to drive sales and revenue."
        variant="cobalt"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
              Let&apos;s Talk <span aria-hidden="true">→</span>
            </Link>
            <Link href="#ecommerce-section" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-brand-blue-deep backdrop-blur-sm transition-colors duration-200 hover:border-brand-orange-on-dark hover:text-brand-orange-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              See Our Features
            </Link>
          </div>
        }
      >
        {/* Stats bar + hero visual — content kept exactly as before */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="card-panel overflow-hidden p-0">
            <PanelBand title="E-COMMERCE SOLUTIONS" />
            <div className="grid grid-cols-2 gap-4 p-6 sm:grid-cols-4">
              {[
                { label: "Stores", value: "100+" },
                { label: "Products", value: "500K+" },
                { label: "Conversions", value: "35%" },
                { label: "Years", value: "10+" },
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
              <span className="ml-4 text-xs opacity-70">Online Store Dashboard</span>
            </div>
            <div className="space-y-5 p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue-soft">
                  <ServiceIcon name="ecommerce" className="h-7 w-7 text-white" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-40 rounded bg-brand-orange/15" />
                  <div className="h-3 w-28 rounded bg-brand-blue/10" />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Electronics", "Clothing", "Home & Living", "Beauty", "Sports"].map((cat, i) => (
                  <span key={cat} className={`rounded-full px-4 py-2 text-xs font-semibold ${i % 2 === 0 ? "bg-brand-orange/10 text-brand-orange-deep" : "bg-brand-blue/8 text-brand-blue-deep"}`}>
                    {cat}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex aspect-square items-center justify-center rounded-xl border border-line/40 bg-gradient-to-br from-white to-brand-blue/5">
                    <ServiceIcon name="ecommerce" className="h-8 w-8 text-brand-blue-deep opacity-60" />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-brand-blue/8 p-4">
                <div>
                  <div className="text-sm font-bold text-brand-orange-deep">$99.00</div>
                  <div className="text-xs text-ink/70">Free Shipping &amp; Returns</div>
                </div>
                <span className="rounded-full bg-brand-orange px-4 py-2 text-xs font-bold text-ink">Buy Now</span>
              </div>
            </div>
          </div>
        </div>

        {/* E-commerce Solutions Section */}
        <div id="ecommerce-section" className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="card-panel">
            <PanelBand title="E-COMMERCE SOLUTIONS" accent="orange" />
            <div className="space-y-4 px-6 pb-6 pt-5">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Give Your Customers a Personalised Shopping Experience
              </h2>
              <p className="text-base leading-8 text-ink/70">
                E-commerce web development has become a necessity medium to drive greater traffic. To offer an engaging experience, turn your clients to conversion, lessen the abandoned cart rate, and raise the ROI, your online store design should be well-structured and follow certain essential rules.
              </p>
              <ul className="mt-2 space-y-3">
                {[
                  "Custom online store design and development",
                  "Secure payment gateway integration",
                  "Inventory and order management systems",
                  "Product catalog with advanced search and filtering",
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
                <IconBadge name="ecommerce" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">End-to-End Solutions</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Create your online store, get more orders, and increase your revenue. Our comprehensive approach handles every aspect of your e-commerce business.
                </p>
                <ul className="mt-4 space-y-2">
                  <li className="text-sm text-ink/70">Store setup and configuration</li>
                  <li className="text-sm text-ink/70">Product catalog management</li>
                  <li className="text-sm text-ink/70">Order processing and fulfillment</li>
                  <li className="text-sm text-ink/70">Analytics and performance tracking</li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="marketing" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Market &amp; Promote with Ease</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Drive traffic and sales with our integrated marketing solutions.
                </p>
                <ul className="mt-4 space-y-2">
                  <li className="text-sm text-ink/70">Automated engagement tools (notifications, SMS, emails)</li>
                  <li className="text-sm text-ink/70">Digital advertisement campaigns on Google, Facebook, Instagram</li>
                  <li className="text-sm text-ink/70">Automated payment processing</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </ServicesShell>

      {/* Final CTA Section */}
      <ServicesCta
        title="SHARE YOUR IDEAS, AND OUR EXPERTS WILL MAKE IT HAPPEN"
        body="Let's build a 360-degree e-commerce solution for your brand that gives your business access to a vast global market."
      >
        <div className="flex flex-col gap-3">
          <span className="text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-orange-light sm:text-center">
            SHARE YOUR IDEAS · Let&apos;s Build Together
          </span>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
              Contact Now <span aria-hidden="true">→</span>
            </Link>
            <Link href="/services/technology" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-brand-orange-on-dark hover:text-brand-orange-on-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              View Success Stories
            </Link>
          </div>
        </div>
      </ServicesCta>
    </>
  );
}