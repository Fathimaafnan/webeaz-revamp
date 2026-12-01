import type { Metadata } from "next";
import Link from "next/link";
import ServicesShell from "@/components/services/ServicesShell";
import ServicesCta from "@/components/services/ServicesCta";
import ServiceIcon from "@/components/services/ServiceIcon";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "SEO | WebEaz",
  description:
    "Search Engine Optimization services. Improve your online visibility and drive organic traffic to your website.",
  alternates: { canonical: "/search-engine-optimization" },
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

function IconBadge({ name, warm = false }: { name: "seo" | "ads" | "website" | "software" | "funnel"; warm?: boolean }) {
  return (
    <span className={`flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 ${warm ? "bg-[linear-gradient(140deg,#9a3412,#b45309)]" : "bg-[linear-gradient(140deg,#0b4b7d,#1076bc)]"}`}>
      <ServiceIcon name={name} className="h-6 w-6 text-white" />
    </span>
  );
}

export default function SeoPage() {
  return (
    <>
      <ServicesShell
        eyebrow="Services — Search Engine Optimization"
        title="Don't Look Beyond Page 1 of Search Results. Is Your Website Listed on Page 1 in Google?"
        description="If not, We Will Make it for You!"
        variant="ember"
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
              Contact Now <span aria-hidden="true">→</span>
            </Link>
            <Link href="#why-seo" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-semibold text-brand-blue-deep backdrop-blur-sm transition-colors duration-200 hover:border-brand-orange-on-dark hover:text-brand-orange-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Why SEO Matters
            </Link>
          </div>
        }
      >
        {/* Why SEO Section */}
        <div id="why-seo" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="card-panel space-y-4">
            <PanelBand title="Why SEO for your business?" />
            <div className="space-y-4 px-6 pb-6">
              <p className="text-base leading-8 text-ink/70">
                Every business wants to appear on the top of search results when customers are searching for product or service that they sell. Everyday millions of people turn to Google, Bing, Yahoo, and other search engines to get information on products and services. Reaching the top of the search results takes a lot of hard work and a solid SEO strategy. When done correctly, search engine optimisation can help attract more leads and sales, which results in more revenue. If you are not making an effort to improve your organic search engine ranking positions, you are missing opportunities for your business to grow.
              </p>
              <p className="text-sm leading-7 text-ink/70">
                SEO plays a significant role because it keeps the organic search results unbiased. Several researches have proved that nowadays users trust search engines and achieving a top position in the search engine ranking indicates to the users that your website is a reliable source. SEO also helps in improving user experience, making customers repeat buyers.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal>
              <div className="card-panel card-panel-hover overflow-hidden p-0">
                <div className="p-6">
                  <IconBadge name="seo" warm />
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Ranking in Organic Search</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    The significance of ranking highly for a keyword that has an average to high search volume is important for a business. So, to serve in the online landscape, your brand needs to have SEO that has the right understanding of the changing search engine algorithms.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="card-panel card-panel-hover-cool overflow-hidden p-0">
                <div className="p-6">
                  <IconBadge name="ads" />
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Cost Effectiveness</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    Compared to other marketing strategies, search engine optimisation is a better strategy because it helps you get your targeted customers, lessening the amount of money that you need to invest in other marketing strategies.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card-panel card-panel-hover overflow-hidden p-0">
                <div className="p-6">
                  <IconBadge name="website" warm />
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Increased Traffic</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    With the right Search Engine Optimisation services, you can increase the number of visitors who are actively looking for your products and services.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="card-panel card-panel-hover-cool overflow-hidden p-0">
                <div className="p-6">
                  <IconBadge name="software" />
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">Long Term Positioning</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    The results which one gets through search engine optimisation stay for a long period of time when compared to PPC, where costs and expenses are continuous and unpredictable.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* SEO Activities Section */}
        <div className="mt-14">
          <div className="card-panel overflow-hidden p-0">
            <PanelBand title="Our SEO Activities — Complete SEO Process" accent="orange" />
            <p className="mt-5 px-6 text-sm leading-7 text-ink/70">
              We use comprehensive SEO strategies to ensure your website ranks at the top of search results.
            </p>
            <div className="mt-5 grid gap-5 px-6 pb-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: "software" as const,
                  warm: true,
                  title: "On Page Optimization",
                  text: "Our team of SEO experts make sure to optimize your website to make it rank on top of the Search Engine Results Page.",
                },
                {
                  icon: "seo" as const,
                  warm: false,
                  title: "Off Page Optimization",
                  text: "We will improve the visibility of your site by building relevant links from credible websites. We concentrate on link building which helps in attracting high quality in-bound links.",
                },
                {
                  icon: "funnel" as const,
                  warm: true,
                  title: "Local SEO",
                  text: "We promote your website in such a manner that it reaches local customers when they search for your products and services. Few mediums through which customers can reach include Google Map & classifieds.",
                },
                {
                  icon: "software" as const,
                  warm: false,
                  title: "Mobile Responsiveness",
                  text: "With the growing number of mobile users today, we make sure that your website is totally mobile responsive.",
                },
                {
                  icon: "software" as const,
                  warm: true,
                  title: "Advanced SEO",
                  text: "After completing basic optimization, we incorporate advanced SEO tactics, such as creating SEO-optimized landing pages, placing links to high domain authority external sites, and thorough keyword research, which doubles the search traffic.",
                },
                {
                  icon: "funnel" as const,
                  warm: false,
                  title: "Rich Snippet Code",
                  text: "Rich snippets are extra piece of information that the search engine is able to recognize on the page. The snippet codes used by us like for example schema.org allows search engines to understand what information is contained in each and every web page.",
                },
              ].map((item, i) => (
                <Reveal key={item.title} delay={(i % 3) * 70}>
                  <div className="card-panel card-panel-hover h-full p-6">
                    <IconBadge name={item.icon} warm={item.warm} />
                    <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink/70">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </ServicesShell>

      {/* CTA Section */}
      <ServicesCta
        title="Do You Want Your Website to Appear on the 1st Page of Google Search Results?"
        body=""
      >
        <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand-orange/25 transition-all duration-200 hover:bg-brand-orange-deep hover:shadow-glow-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-light">
          Contact Now <span aria-hidden="true">→</span>
        </Link>
      </ServicesCta>
    </>
  );
}