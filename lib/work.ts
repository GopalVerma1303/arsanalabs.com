export interface Project {
  title: string;
  description: string;
  images: string[];
  liveUrl: string;
}

export const projects: Project[] = [
  {
    title: "InnovRent",
    description:
      "India's first of its kind tax-saving Electronics (Mobile/Laptops & more) rental solution for employees.",
    images: ["/clients/innovrent/1.png", "/clients/innovrent/2.png"],
    liveUrl: "https://innovrent.com/",
  },
  {
    title: "Crowlit",
    description:
      "AI chatbot platform with comprehensive dashboard for seamless bot management and analytics.",
    images: ["/clients/crowlit/1.png", "/clients/crowlit/3.png"],
    liveUrl: "https://crowlit.com",
  },
  {
    title: "Platy Studio",
    description:
      "AI-powered dubbing and karaoke platform with voice transformation technology.",
    images: ["/clients/platy/1.png", "/clients/platy/3.png"],
    liveUrl: "https://platy.studio",
  },
  {
    title: "Ilytics Technology",
    description:
      "Hospital navigation system with real-time monitoring and authentication features.",
    images: ["/clients/ilytics/1.png", "/clients/ilytics/3.png"],
    liveUrl: "https://ilyticstech.com/",
  },
  {
    title: "Gane Solutions",
    description:
      "NFT marketplace for game accounts with secure trading features.",
    images: ["/clients/gane/1.png", "/clients/gane/3.png"],
    liveUrl: "https://gane.solutions",
  },
  {
    title: "Quillbook",
    description:
      "OCR engine for text extraction in companion app with high accuracy.",
    images: ["/clients/quillbook/1.png", "/clients/quillbook/3.png"],
    liveUrl: "https://www.quillbook.in/",
  },
  {
    title: "Ghai Group",
    description:
      "Industrial hardware and medical devices trading platform with comprehensive catalog.",
    images: ["/clients/ghai/1.png", "/clients/ghai/3.png"],
    liveUrl: "https://www.ghai-group.com/index1.html",
  },
];
