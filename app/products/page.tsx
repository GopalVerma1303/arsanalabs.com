import type { Metadata } from "next";
import ProductsContent from "./products-content";

export const metadata: Metadata = {
  title: "Products - Arsana Labs | SaaS Development & Software Consulting",
  description:
    "Explore our innovative SaaS products and solutions designed to help businesses scale and succeed in the digital age.",
};

export default function ProductsPage() {
  return <ProductsContent />;
}
