import type { Metadata } from "next";
import ServiceDetailBody from "@/components/services/ServiceDetailBody";
import { Service, ServiceCategory } from "@/lib/services";
import ServicesShell from "@/components/services/ServicesShell";

const webHostingData: Service = {
  name: "Web Hosting",
  overview:
    "Reliable, high-performance web hosting with domain management, SSL security and round-the-clock uptime for your business site.",
  provides: ["Web Hosting", "Domain Management", "SSL Security", "24/7 Uptime"],
  capabilities: ["Cloud Infrastructure", "Content Delivery", "Database Storage", "Domain Management"],
  benefits: ["Scale infrastructure without large capital outlay", "Reliable content delivery across locations", "Secure hosting with SSL certificates", "Round-the-clock monitoring and 99.9% uptime"],
} as Service;

const webHostingCategory: ServiceCategory = {
  slug: "technology",
  name: "Technology",
  num: "01",
  tagline: "Web • Mobile • Ecommerce • Software • Cloud",
  description:
    "Build modern digital experiences, applications and platforms designed for business growth.",
  icon: "website",
  accent: "blue",
  services: [],
} as ServiceCategory;

export const metadata: Metadata = {
  title: "Web Hosting — WebEaz",
  description:
    "Reliable, high-performance web hosting with domain management, SSL security and round-the-clock uptime for your business site.",
  alternates: { canonical: "/services/technology/web-hosting" },
};

export default function WebHostingPage() {
  return (
    <ServicesShell
      eyebrow="Services — Web Hosting"
      title={webHostingData.name}
      description={webHostingData.overview}
      variant="navy"
    >
      <ServiceDetailBody
        category={webHostingCategory}
        service={webHostingData}
      />
    </ServicesShell>
  );
}