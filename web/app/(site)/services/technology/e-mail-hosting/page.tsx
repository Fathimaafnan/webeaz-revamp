import type { Metadata } from "next";
import ServiceDetailBody from "@/components/services/ServiceDetailBody";
import { Service, ServiceCategory } from "@/lib/services";
import ServicesShell from "@/components/services/ServicesShell";

const emailHostingData: Service = {
  name: "E-mail Hosting",
  overview:
    "Professional e-mail on your own domain, with secure delivery, sync across devices and the support to keep your brand image consistent.",
  provides: ["Professional E-mail", "Domain-Based Email", "Secure Delivery", "Sync Across Devices", "Email Support"],
  capabilities: ["Email Delivery", "Syncing", "Security", "Domain Integration", "Support"],
  benefits: ["Professional e-mail on your own domain", "Secure delivery", "Sync across devices", "Support to keep your brand consistent"],
} as Service;

const emailHostingCategory: ServiceCategory = {
  slug: "technology",
  name: "Technology",
  num: "01",
  tagline: "Web • Mobile • Ecommerce • Software • Cloud",
  description:
    "Build modern digital experiences, applications and platforms designed for business growth.",
  icon: "software",
  accent: "blue",
  services: [],
} as ServiceCategory;

export const metadata: Metadata = {
  title: "E-mail Hosting — WebEaz",
  description:
    "Professional e-mail on your own domain, with secure delivery, sync across devices and the support to keep your brand image consistent.",
  alternates: { canonical: "/services/technology/e-mail-hosting" },
};

export default function EmailHostingPage() {
  return (
    <ServicesShell
      eyebrow="Services — E-mail Hosting"
      title={emailHostingData.name}
      description={emailHostingData.overview}
      variant="navy"
    >
      <ServiceDetailBody
        category={emailHostingCategory}
        service={emailHostingData}
      />
    </ServicesShell>
  );
}