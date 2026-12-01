import type { Metadata } from "next";
import ServiceDetailBody from "@/components/services/ServiceDetailBody";
import { Service, ServiceCategory } from "@/lib/services";
import ServicesShell from "@/components/services/ServicesShell";

const googleWorkspaceLicenseData: Service = {
  name: "Google Workspace License",
  overview:
    "Professional Google Workspace Setup. STAY CONNECTED AND PRODUCTIVE WITH A GOOGLE WORKSPACE LICENSE. Google Workspace is a collection of productivity and collaboration tools that was originally known as G Suite. It contains a number of tools like Gmail, Google Drive, Google Calendar, and Google Docs that are made to make it easier for people and organisations to communicate, collaborate, and share information.",
  provides: ["Gmail", "Google Drive", "Google Calendar", "Google Docs"],
  capabilities: ["Gmail", "Google Drive", "Google Docs", "Google Meet"],
  benefits: ["Stronger organic search visibility over time", "A brand that is found and trusted", "Managed online reputation", "Assets that support every other marketing channel"],
} as Service;

const googleWorkspaceLicenseCategory: ServiceCategory = {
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
  title: "Google Workspace License — WebEaz",
  description:
    "Professional Google Workspace Setup",
  alternates: { canonical: "/services/technology/google-workspace-license" },
};

export default function GoogleWorkspaceLicensePage() {
  return (
    <ServicesShell
      eyebrow="Services — Google Workspace License"
      title={googleWorkspaceLicenseData.name}
      description={googleWorkspaceLicenseData.overview}
      variant="navy"
    >
      <ServiceDetailBody
        category={googleWorkspaceLicenseCategory}
        service={googleWorkspaceLicenseData}
      />
    </ServicesShell>
  );
}