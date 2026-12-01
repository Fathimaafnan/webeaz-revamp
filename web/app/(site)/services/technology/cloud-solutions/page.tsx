import type { Metadata } from "next";
import ServiceDetailBody from "@/components/services/ServiceDetailBody";
import { Service, ServiceCategory } from "@/lib/services";
import ServicesShell from "@/components/services/ServicesShell";

const cloudSolutionsData: Service = {
  name: "Cloud Solutions",
  overview:
    "Cloud services that provide compute power, content delivery and database storage to help businesses scale and grow.",
  provides: ["Amazon Web Services (AWS)", "Compute Power", "Content Delivery", "Database Storage"],
  capabilities: ["Cloud Infrastructure", "Content Delivery Networks", "Database Storage", "Scalable Architecture"],
  benefits: ["Scale infrastructure without large capital outlay", "Reliable content delivery across locations", "Secure database storage with backup", "Infrastructure that adjusts to demand changes"],
  technologies: ["Amazon Web Services (AWS)"],
} as Service;

const cloudSolutionsCategory: ServiceCategory = {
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
  title: "Cloud Solutions — WebEaz",
  description:
    "Cloud services that provide compute power, content delivery and database storage to help businesses scale and grow.",
  alternates: { canonical: "/services/technology/cloud-solutions" },
};

export default function CloudSolutionsPage() {
  return (
    <ServicesShell
      eyebrow="Services — Cloud Solutions"
      title={cloudSolutionsData.name}
      description={cloudSolutionsData.overview}
      variant="navy"
    >
      <ServiceDetailBody
        category={cloudSolutionsCategory}
        service={cloudSolutionsData}
      />
    </ServicesShell>
  );
}