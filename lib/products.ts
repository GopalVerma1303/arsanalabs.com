export interface Product {
  title: string;
  description: string;
  images: string[];
  liveUrl: string;
}

export const products: Product[] = [
  {
    title: "Eclair UI",
    description:
      "React component library with Tailwind CSS and Framer Motion integration.",
    images: ["/clients/eclair/1.png", "/clients/eclair/3.png"],
    liveUrl: "https://eclairui.gopx.dev",
  },
];
