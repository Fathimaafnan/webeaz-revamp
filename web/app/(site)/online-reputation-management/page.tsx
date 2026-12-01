import type { Metadata } from "next";
import Link from "next/link";
import ServicesShell from "@/components/services/ServicesShell";
import ServicesCta from "@/components/services/ServicesCta";
import ServiceIcon from "@/components/services/ServiceIcon";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Online Reputation Management | WebEaz",
  description:
    "Online Reputation Management services. Enhance your online credibility and brand recognition with our ORM services.",
  alternates: { canonical: "/online-reputation-management" },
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

function IconBadge({ name, warm = false }: { name: "funnel" | "social" | "ads" | "software"; warm?: boolean }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 ${warm ? "bg-[linear-gradient(140deg,#9a3412,#b45309)]" : "bg-[linear-gradient(140deg,#0b4b7d,#1076bc)]"}`}>
      <ServiceIcon name={name} className="h-6 w-6 text-white" />
    </span>
  );
}

export default function OnlineReputationManagementPage() {
  return (
    <>
      <ServicesShell
        eyebrow="Services — Online Reputation Management"
        title="Your Brand's Online Reputation is How Others See You When They Search for You Online"
        description="Enhance Your Online Credibility and Brand Recognition with Our Professional ORM Services"
        variant="ember"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
              Strengthen Your Brand <span aria-hidden="true">→</span>
            </Link>
            <Link href="#why-choose" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-brand-blue-deep backdrop-blur-sm transition-colors duration-200 hover:border-brand-orange-on-dark hover:text-brand-orange-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Why Choose Us
            </Link>
          </div>
        }
      >
        {/* Brand sentiment dashboard — kept exactly as before */}
        <div className="card-panel overflow-hidden p-0">
          <PanelBand title="Brand Sentiment Dashboard" accent="orange" />
          <div className="space-y-3 p-6 sm:p-8">
            {[
              { label: "Positive Reviews", value: "98%", color: "bg-brand-blue/20" },
              { label: "Negative Mentions", value: "0", color: "bg-brand-orange/15" },
              { label: "Brand Sentiment", value: "Positive", color: "bg-brand-blue-soft" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center justify-between rounded-lg bg-brand-blue/5 px-4 py-3">
                <span className="text-sm text-ink/70">{stat.label}</span>
                <span className={`text-sm font-bold text-brand-blue-deep ${stat.color} rounded-full px-4 py-1.5`}>
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Strengthen Your Brand Section */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="card-panel">
            <PanelBand title="Strengthen Your Brand's Online Presence" />
            <div className="space-y-4 px-6 pb-6 pt-5">
              <p className="text-base leading-8 text-ink/70">
                Your brand's reputation is everything. Don't allow negative comments about your company to hurt your bottom line. Customers searching information about your company will see these negative entries and decide to buy their products or services from another company. Webeaz's online reputation management services are designed to go deep into the world of social media, search results and much more. We help you erase all the negativity around your brand's name, products and brand and offer you a clean field to work upon. Through our online reputation management services, we protect your brand from negative publicity and at the same time help you understand the needs of a customer. For an increase in sales, brands should maintain their image to make it attractive and worth spending on. Our team of professionals work to cover unfavorable situations with sensitive processes so that there is no trail about that particular activity.
              </p>
              <p className="text-sm leading-7 text-ink/70">
                At Webeaz, we understand that content needs to be done right. Every editorial article, every single piece of copy goes through a rigorous standard, developed around a customized keyword plan and comprehensive research. Our professionals follow six simple, focused steps to produce error-free and high quality content.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="funnel" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Treat the Problem from Roots</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Instead of simply focusing on how to remove the negative comments, our professionals look into the matter and understand the reason behind the negative comments. In order to ensure that such negative comments do not affect your brand value, we deal with the problem at its core.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="social" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Quick Response</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  We are always active on social media and respond to comments and reviews in no time. By communicating with the customers we try to build the relationship with them.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="ads" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Establish a Positive Image</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  The main motive of Online Reputation Management is to build a positive image of your brand, products and services you offer. The only thing that needs to be understood is that ORM requires time to show the desired results.
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="software" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Business-Driven Results</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Our team of Online Reputation Management professionals are knowledgeable and highly qualified, therefore suggest relevant packages that will give your business the desired results. As far as image makeover is concerned, we are professional cosmetologists with well-trained team members in order to give a positive boost to your brand's image online.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div id="why-choose" className="mt-14 card-panel overflow-hidden p-0">
          <PanelBand title="Why Choose Us — Quality-Oriented Internet Reputation Services" accent="orange" />
          <p className="mt-5 px-6 text-sm leading-7 text-ink/70">
            We offer comprehensive Online Reputation Management services tailored to your business needs.
          </p>
          <div className="mt-5 grid gap-5 px-6 pb-6 sm:grid-cols-2">
            <Reveal>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="funnel" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Tailor-Made Solutions</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  We offer customized Online Reputation Management Services based on your requirements. We fulfill all your demands, whether it is cleanup of online reputation, safeguarding the personal data or enhancing the online reviews.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="ads" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Affordable Services</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Our main objective is to cater our valued customers with high quality online reputation management services and that too at an affordable pricing structures. You, as a customer can depend on us to make your brand reputed. We guarantee you that with our efforts, your brand will definitely experience an improved identity.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="card-panel card-panel-hover h-full p-6">
                <IconBadge name="software" warm />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Experienced Team</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Our ORM team is well-qualified, experienced and are well aware of the best ways to find the right solutions to every problem. And this is the reason why we have completed several campaigns successfully and have a lot of satisfied and happy customers.
                </p>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="card-panel card-panel-hover-cool h-full p-6">
                <IconBadge name="funnel" />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Business-Driven Results</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Our team of Online Reputation Management professionals are knowledgeable and highly qualified, therefore suggest relevant packages that will give your business the desired results. As far as image makeover is concerned, we are professional cosmetologists with well-trained team members in order to give a positive boost to your brand's image online.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </ServicesShell>

      {/* CTA Section */}
      <ServicesCta
        title="Having a Negative Reputation in the Market?"
        body="We Can Make It Positive for You!"
      >
        <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
          We Can Make It Positive <span aria-hidden="true">→</span>
        </Link>
      </ServicesCta>
    </>
  );
}