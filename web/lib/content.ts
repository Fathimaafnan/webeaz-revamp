import "server-only";

import { permanentRedirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  DEFAULT_HOME,
  DEFAULT_HOMEPAGE_BLOG_SETTINGS,
  DEFAULT_SECTIONS,
  DEFAULT_SETTINGS,
  DEFAULT_STATS,
  DEFAULT_TESTIMONIALS,
  HOMEPAGE_BLOG_SETTING_KEYS,
  type HomeContent,
  type HomeSection,
  type HomeStat,
  type HomepageBlogSettings,
  type SiteSettings,
  type TestimonialItem,
} from "@/lib/defaults";
import {
  DEFAULT_CAPABILITIES,
  DEFAULT_CASE_STUDIES,
  DEFAULT_CLIENT_LOGOS,
  DEFAULT_FOOTER_LINKS,
  DEFAULT_FAQS,
  DEFAULT_FOOTER_SETTINGS,
  DEFAULT_OFFICES,
  DEFAULT_PARTNER_LOGOS,
  DEFAULT_PRODUCTS,
  type CapabilityData,
  type CaseStudyData,
  type FaqData,
  type FooterLinkData,
  type LogoData,
  type OfficeLocationData,
  type ProductData,
} from "@/lib/fallback-content";
import { insights, type Insight } from "@/lib/insights";
import { industries as defaultIndustries } from "@/lib/industries";
import {
  serviceCategories as defaultServiceCategories,
  type Service,
  type ServiceCategory,
} from "@/lib/services";

/**
 * Public content accessors.
 *
 * Each function reads published rows from the CMS database and falls
 * back to the pre-CMS defaults when the table is empty or the database
 * cannot be reached. That guarantees three things at once:
 *
 *   1. published CMS content is what visitors see,
 *   2. an unseeded or unreachable database never blanks the site,
 *   3. existing copy is preserved exactly during migration.
 *
 * Every accessor swallows database errors on purpose — the public site
 * must stay up when PostgreSQL is down; the admin dashboard reports the
 * connection state instead.
 */

function sectionMap(rows: HomeSection[]): Map<string, HomeSection> {
  return new Map(rows.map((s) => [s.key, s]));
}

/** Merge DB sections over the defaults so a partially seeded table
 *  still renders every section in its published state. */
function mergeSections(rows: HomeSection[]): HomeSection[] {
  const byKey = sectionMap(rows);
  const merged = DEFAULT_SECTIONS.map((d) => byKey.get(d.key) ?? d);
  for (const row of rows) {
    if (!DEFAULT_SECTIONS.some((d) => d.key === row.key)) merged.push(row);
  }
  return merged.sort((a, b) => a.order - b.order);
}

export async function getHomeContent(): Promise<HomeContent> {
  try {
    const row = await prisma.homepageContent.findFirst();
    if (row) {
      return {
        heroEyebrow: row.heroEyebrow,
        // Canonical homepage hero heading. The CMS row in some environments
        // still carries the legacy "Build. Transform. Automate. Grow." value,
        // so the exact published heading is enforced here at the source.
        heroTitle:
          "Digital Marketing Agency, Software Development & Business Solutions In Calicut",
        heroDescription: row.heroDescription,
        heroPrimaryLabel: row.heroPrimaryLabel,
        heroPrimaryHref: row.heroPrimaryHref,
        heroSecondaryLabel: row.heroSecondaryLabel,
        heroSecondaryHref: row.heroSecondaryHref,
        heroImage: row.heroImage ?? "",
        ctaEyebrow: row.ctaEyebrow,
        ctaTitle: row.ctaTitle,
        ctaDescription: row.ctaDescription,
        ctaLabel: row.ctaLabel,
        ctaHref: row.ctaHref,
      };
    }
  } catch {
    // database unavailable — fall through to defaults
  }
  return DEFAULT_HOME;
}

export async function getHomeSections(): Promise<HomeSection[]> {
  try {
    const rows = await prisma.homepageSection.findMany({ orderBy: { order: "asc" } });
    if (rows.length > 0) return mergeSections(rows);
  } catch {
    // fall through
  }
  return DEFAULT_SECTIONS;
}

export async function getHomeStats(group?: "trust" | "why"): Promise<HomeStat[]> {
  try {
    const [rows, total] = await Promise.all([
      prisma.homepageStat.findMany({
        where: group ? { group } : undefined,
        orderBy: { order: "asc" },
      }),
      prisma.homepageStat.count(),
    ]);
    if (total > 0) {
      return rows.map((r) => ({
        id: r.id,
        group: r.group as "trust" | "why",
        value: r.value,
        unit: r.unit,
        label: r.label,
        order: r.order,
        visible: r.visible,
      })).filter((stat) => stat.visible);
    }
  } catch {
    // fall through
  }
  return DEFAULT_STATS.filter((s) => (group ? s.group === group : true));
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  try {
    const [rows, total] = await Promise.all([
      prisma.testimonial.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { order: "asc" },
      }),
      prisma.testimonial.count(),
    ]);
    if (total > 0) {
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        role: r.role,
        company: r.company,
        companyLogo: r.companyLogo,
        image: r.image,
        quote: r.quote,
        rating: r.rating,
        order: r.order,
        visible: true,
      }));
    }
  } catch {
    // fall through
  }
  return DEFAULT_TESTIMONIALS;
}

export type PublishedBlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string | null;
  author: string;
  publishedAt: Date | null;
  seoTitle: string | null;
  seoDescription: string | null;
};

function toPublishedPost(row: {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string | null;
  author: string;
  publishedAt: Date | null;
  seoTitle: string | null;
  seoDescription: string | null;
}): PublishedBlogPost {
  return { ...row };
}

export async function getPublishedPosts(): Promise<PublishedBlogPost[]> {
  try {
    const [rows, total] = await Promise.all([
      prisma.blogPost.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ publishedAt: "desc" }, { updatedAt: "desc" }],
      }),
      prisma.blogPost.count(),
    ]);
    if (total > 0) return rows.map(toPublishedPost);
  } catch {
    // fall through
  }
  // Fallback keeps the pre-CMS insights page rendering identically.
  return insights.map((i, idx) => ({
    id: -(idx + 1),
    slug: "",
    title: i.title,
    excerpt: i.description,
    content: "",
    category: i.category,
    coverImage: i.image ?? null,
    author: "WebEaz Technologies",
    publishedAt: null,
    seoTitle: null,
    seoDescription: null,
  }));
}

export async function getPublishedPostBySlug(
  slug: string,
): Promise<PublishedBlogPost | null> {
  if (!slug) return null;
  try {
    const row = await prisma.blogPost.findUnique({ where: { slug } });
    if (row && row.status === "PUBLISHED") return toPublishedPost(row);

    // Admin-authorized slug moves keep the old URL resolving forever:
    // follow the permanent redirect to the post's current slug.
    if (!row) {
      const redirect = await prisma.blogSlugRedirect.findUnique({
        where: { oldSlug: slug },
        include: { blogPost: true },
      });
      if (redirect && redirect.blogPost.status === "PUBLISHED") {
        permanentRedirect(`/insights/${redirect.blogPost.slug}`);
      }
    }
    return null;
  } catch (error) {
    // permanentRedirect throws a control-flow error that must
    // propagate; everything else falls through to the not-found page.
    if (error && typeof error === "object" && "digest" in error) {
      throw error;
    }
    return null;
  }
}

/** Fallback shape so /insights can keep rendering when the DB is down. */
export type InsightFallback = Insight;

/**
 * Homepage Blogs settings (Explore More + contributor CTA + featured IDs).
 * Stored as SiteSetting key/value rows so no migration is required;
 * heading/subtitle/visibility live on the HomepageSection row (key "blogs").
 */
export async function getHomepageBlogSettings(): Promise<HomepageBlogSettings> {
  const fallback = DEFAULT_HOMEPAGE_BLOG_SETTINGS;
  try {
    const rows = await prisma.siteSetting.findMany({
      where: {
        key: {
          in: [
            HOMEPAGE_BLOG_SETTING_KEYS.exploreLabel,
            HOMEPAGE_BLOG_SETTING_KEYS.exploreHref,
            HOMEPAGE_BLOG_SETTING_KEYS.featuredIds,
            HOMEPAGE_BLOG_SETTING_KEYS.ctaVisible,
            HOMEPAGE_BLOG_SETTING_KEYS.ctaHeading,
            HOMEPAGE_BLOG_SETTING_KEYS.ctaDescription,
            HOMEPAGE_BLOG_SETTING_KEYS.ctaLabel,
            HOMEPAGE_BLOG_SETTING_KEYS.ctaHref,
          ],
        },
      },
    });
    const map = new Map(rows.map((r) => [r.key, r.value]));
    const get = (key: string) => map.get(key);
    let featuredIds: number[] | null = null;
    const rawIds = get(HOMEPAGE_BLOG_SETTING_KEYS.featuredIds);
    if (rawIds !== undefined) {
      try {
        const parsed: unknown = JSON.parse(rawIds);
        if (
          Array.isArray(parsed) &&
          parsed.every((v) => Number.isInteger(v) && typeof v === "number" && v > 0)
        ) {
          featuredIds = [...new Set(parsed as number[])].slice(0, 3);
        } else {
          featuredIds = [];
        }
      } catch {
        featuredIds = [];
      }
    }
    return {
      exploreLabel: get(HOMEPAGE_BLOG_SETTING_KEYS.exploreLabel) ?? fallback.exploreLabel,
      exploreHref: get(HOMEPAGE_BLOG_SETTING_KEYS.exploreHref) ?? fallback.exploreHref,
      featuredIds,
      ctaVisible: (get(HOMEPAGE_BLOG_SETTING_KEYS.ctaVisible) ?? "true") !== "false",
      ctaHeading: get(HOMEPAGE_BLOG_SETTING_KEYS.ctaHeading) ?? fallback.ctaHeading,
      ctaDescription: get(HOMEPAGE_BLOG_SETTING_KEYS.ctaDescription) ?? fallback.ctaDescription,
      ctaLabel: get(HOMEPAGE_BLOG_SETTING_KEYS.ctaLabel) ?? fallback.ctaLabel,
      ctaHref: get(HOMEPAGE_BLOG_SETTING_KEYS.ctaHref) ?? fallback.ctaHref,
    };
  } catch {
    return fallback;
  }
}

/** Eligible for homepage featuring: published AND editorially approved. */
export async function getEligibleBlogOptions(): Promise<PublishedBlogPost[]> {
  try {
    const rows = await prisma.blogPost.findMany({
      where: { status: "PUBLISHED", reviewStage: "APPROVED" },
      orderBy: [{ publishedAt: "desc" }, { updatedAt: "desc" }],
    });
    return rows.map(toPublishedPost);
  } catch {
    return [];
  }
}

/**
 * All eligible published blog posts for the homepage Blogs section.
 * - Posts are pre-filtered to PUBLISHED + APPROVED only.
 * - No limit is applied — all eligible posts are returned so the homepage
 *   can display the complete blog collection.
 * - If featuredIds are configured on the homepage settings, only those
 *   posts are returned (in the configured order), otherwise all eligible
 *   posts are returned in reverse-chronological order.
 */
export async function getHomepageFeaturedPosts(): Promise<PublishedBlogPost[]> {
  const settings = await getHomepageBlogSettings();
  const eligible = await getEligibleBlogOptions();
  const byId = new Map(eligible.map((p) => [p.id, p]));
  if (settings.featuredIds !== null) {
    return settings.featuredIds
      .map((id) => byId.get(id))
      .filter((p): p is PublishedBlogPost => Boolean(p));
  }
  return eligible;
}

export async function getIndustries(): Promise<string[]> {
  try {
    // Published rows only. Counting all rows would switch the site to a
    // database-only view the moment any industry is created, hiding the
    // built-in list even when nothing is published.
    const published = await prisma.industry.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ order: "asc" }, { id: "asc" }],
      select: { name: true },
    });
    if (published.length > 0) return published.map((row) => row.name);
  } catch {
    // fall through
  }
  return defaultIndustries;
}

export type ServiceTree = {
  categories: ServiceCategory[];
  allServices: Array<{ category: ServiceCategory; service: Service }>;
};

function mapCategory(row: {
  slug: string;
  name: string;
  num: string;
  tagline: string;
  description: string;
  image: string | null;
  icon: string;
  accent: string;
  order: number;
  services: Array<{
    slug: string;
    name: string;
    summary: string;
    icon: string;
    image: string | null;
    overview: string;
    provides: string[];
    capabilities: string[];
    benefits: string[];
    useCases: string[];
    technologies: string[];
    seoTitle: string | null;
    seoDescription: string | null;
    order: number;
  }>;
}): ServiceCategory {
  return {
    slug: row.slug,
    name: row.name,
    num: row.num,
    tagline: row.tagline,
    description: row.description,
    image: row.image,
    icon: row.icon as ServiceCategory["icon"],
    accent: row.accent as ServiceCategory["accent"],
    services: row.services.map((s) => ({
      slug: s.slug,
      name: s.name,
      summary: s.summary,
      icon: s.icon as Service["icon"],
      overview: s.overview,
      provides: s.provides,
      capabilities: s.capabilities,
      benefits: s.benefits,
      useCases: s.useCases,
      technologies: s.technologies.length > 0 ? s.technologies : undefined,
      image: s.image ?? undefined,
      seoTitle: s.seoTitle,
      seoDescription: s.seoDescription,
    })),
  };
}

/**
 * Service tree for the public site: published categories and their
 * published services, ordered exactly like the static data. Falls back
 * to `lib/services.ts` when the database has no rows or is unreachable.
 */
export async function getServiceTree(): Promise<ServiceTree> {
  try {
    const [rows, publishedServiceCount] = await Promise.all([
      prisma.serviceCategory.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ order: "asc" }, { id: "asc" }],
        include: {
          services: {
            where: { status: "PUBLISHED" },
            orderBy: [{ order: "asc" }, { id: "asc" }],
          },
        },
      }),
      prisma.service.count({
        where: {
          status: "PUBLISHED",
          category: { is: { status: "PUBLISHED" } },
        },
      }),
    ]);
    if (publishedServiceCount > 0) {
      const categories = rows.map(mapCategory);
      return {
        categories,
        allServices: categories.flatMap((category) =>
          category.services.map((service) => ({ category, service })),
        ),
      };
    }
  } catch {
    // fall through
  }
  return {
    categories: defaultServiceCategories,
    allServices: defaultServiceCategories.flatMap((category) =>
      category.services.map((service) => ({ category, service })),
    ),
  };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const rows = await prisma.siteSetting.findMany();
    if (rows.length > 0) {
      const map = new Map(rows.map((r) => [r.key, r.value]));
      return {
        siteName: map.get("siteName") ?? DEFAULT_SETTINGS.siteName,
        siteDescription: map.get("siteDescription") ?? DEFAULT_SETTINGS.siteDescription,
        footerTagline: map.get("footerTagline") ?? DEFAULT_SETTINGS.footerTagline,
        footerBlurb: map.get("footerBlurb") ?? DEFAULT_SETTINGS.footerBlurb,
        footerNote: map.get("footerNote") ?? DEFAULT_SETTINGS.footerNote,
      };
    }
  } catch {
    // fall through
  }
  return DEFAULT_SETTINGS;
}

// ---------------------------------------------------------------------------
// New homepage collections. Each accessor follows the established pattern:
// published rows first, existing static content as the fallback.
// ---------------------------------------------------------------------------

export async function getOfficeLocations(): Promise<OfficeLocationData[]> {
  try {
    const rows = await prisma.officeLocation.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
    if (rows.length > 0) {
      return rows.map((r) => ({
        code: r.code, name: r.name, company: r.company, regionLabel: r.regionLabel,
        flagAlt: r.flagAlt, watermark: r.watermark, addressLines: r.addressLines,
        email: r.email, mobile: r.mobile, lat: r.lat, lng: r.lng,
        flagUrl: r.flagUrl, mapImageUrl: r.mapImageUrl, mapEmbedUrl: r.mapEmbedUrl,
        mapUrl: r.mapUrl, order: r.order,
      }));
    }
  } catch { /* fall through to static content */ }
  return DEFAULT_OFFICES;
}

export async function getProducts(): Promise<ProductData[]> {
  try {
    const rows = await prisma.product.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
    if (rows.length > 0) {
      return rows.map((r) => ({
        name: r.name, tag: r.tag, description: r.description, features: r.features,
        href: r.href, imageUrl: r.imageUrl, imageAlt: r.imageAlt,
        imageWidth: r.imageWidth, imageHeight: r.imageHeight, order: r.order,
      }));
    }
  } catch { /* fall through */ }
  return DEFAULT_PRODUCTS;
}

export async function getLogos(group: "PARTNER" | "CLIENT"): Promise<LogoData[]> {
  try {
    const rows = await prisma.homepageLogo.findMany({
      where: { status: "PUBLISHED", group },
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
    if (rows.length > 0) {
      return rows.map((r) => ({
        name: r.name, alt: r.alt, imageUrl: r.imageUrl, href: r.href, order: r.order,
      }));
    }
  } catch { /* fall through */ }
  return group === "PARTNER" ? DEFAULT_PARTNER_LOGOS : DEFAULT_CLIENT_LOGOS;
}

export async function getCapabilityCards(): Promise<CapabilityData[]> {
  try {
    const rows = await prisma.capabilityCard.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
    if (rows.length > 0) {
      // Force correct /solutions/ URLs for the five Solution cards
      const solutionUrlMap: Record<string, string> = {
        "cloud-solutions": "/solutions/cloud-solutions",
        "web-hosting": "/solutions/web-hosting",
        "email-hosting": "/solutions/email-hosting",
        "e-mail-hosting": "/solutions/email-hosting",
        "microsoft-365": "/solutions/microsoft-365",
        "google-workspace-license": "/solutions/google-workspace-license",
        "google-workspace": "/solutions/google-workspace-license",
      };
      return rows.map((r) => ({
        group: r.group, num: r.num, slug: r.slug, title: r.title, tag: r.tag,
        tags: r.tags, description: r.description,
        href: solutionUrlMap[r.slug] ?? r.href,
        order: r.order,
      }));
    }
  } catch { /* fall through */ }
  return DEFAULT_CAPABILITIES;
}

export async function getCaseStudies(): Promise<CaseStudyData[]> {
  try {
    const rows = await prisma.caseStudy.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
    if (rows.length > 0) {
      return rows.map((r) => ({
        industry: r.industry, challenge: r.challenge, solution: r.solution,
        technology: r.technology, order: r.order,
      }));
    }
  } catch { /* fall through */ }
  return DEFAULT_CASE_STUDIES;
}

export async function getFaqs(): Promise<FaqData[]> {
  try {
    const rows = await prisma.faq.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
    if (rows.length > 0) {
      return rows.map((r) => ({ question: r.question, answer: r.answer, order: r.order }));
    }
  } catch { /* fall through to the exact existing FAQ content */ }
  return DEFAULT_FAQS;
}

export async function getFooterLinks(): Promise<FooterLinkData[]> {
  try {
    const rows = await prisma.footerLink.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
    if (rows.length > 0) {
      return rows.map((r) => ({
        group: r.group, label: r.label, href: r.href, iconKey: r.iconKey, order: r.order,
      }));
    }
  } catch { /* fall through */ }
  return DEFAULT_FOOTER_LINKS;
}

export async function getFooterSettings(): Promise<{ settings: SiteSettings; logoUrl: string }> {
  let logoUrl = DEFAULT_FOOTER_SETTINGS.footerLogoUrl;
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key: "footerLogoUrl" } });
    if (row?.value) logoUrl = row.value;
  } catch { /* fall through */ }
  return { settings: await getSiteSettings(), logoUrl };
}
