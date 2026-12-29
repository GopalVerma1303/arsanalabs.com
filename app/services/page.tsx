import type { Metadata } from "next";
import ServicesContent from "./services-content";

export const metadata: Metadata = {
  title: "Services - Arsana Labs | SaaS Development & Software Consulting",
  description:
    "Comprehensive software development and consulting services tailored to help your business achieve its digital transformation goals.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
