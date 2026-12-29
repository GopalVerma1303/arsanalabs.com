"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Code,
  Database,
  Globe,
  Lightbulb,
  Rocket,
  Smartphone,
  Users,
  Brain,
  Bitcoin,
  BarChart,
} from "lucide-react";

export default function ServicesContent() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-muted/40 py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Services
              </Badge>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Our Services
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Comprehensive software development and consulting services to
                meet your business needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6 max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                title: "UI/UX Design",
                description:
                  "Create intuitive and engaging user experiences that drive conversion and user satisfaction",
                icon: (
                  <Users className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
                ),
                features: [
                  "User research & personas",
                  "Wireframing & prototyping",
                  "Visual design",
                  "Interaction design",
                  "Usability testing",
                  "Design systems",
                ],
                image: "/services/uiux.png",
              },
              {
                title: "Web Development",
                description:
                  "Build modern, responsive, and scalable web applications with cutting-edge technologies",
                icon: (
                  <Globe className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
                ),
                features: [
                  "Responsive design",
                  "Progressive Web Apps",
                  "Single Page Applications",
                  "Cross-browser compatibility",
                  "Performance optimization",
                  "Accessibility compliance",
                ],
                image: "/services/webdev.png",
              },
              {
                title: "App Development",
                description:
                  "Create powerful mobile applications for iOS and Android platforms",
                icon: (
                  <Smartphone className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
                ),
                features: [
                  "Native iOS & Android development",
                  "Cross-platform solutions",
                  "UI/UX design for mobile",
                  "Push notifications",
                  "Offline functionality",
                  "App store optimization",
                ],
                image: "/services/appdev.png",
              },
              {
                title: "ML & AI Development",
                description:
                  "Leverage machine learning and artificial intelligence to solve complex business problems",
                icon: (
                  <Brain className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
                ),
                features: [
                  "Custom AI solutions",
                  "Machine learning models",
                  "AI agents & automation",
                  "Natural language processing",
                  "Computer vision",
                  "Predictive analytics",
                ],
                image: "/services/mlai.png",
              },
              {
                title: "Web3 & Blockchain",
                description:
                  "Build decentralized applications and blockchain solutions for the future of the web",
                icon: (
                  <Bitcoin className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
                ),
                features: [
                  "Smart contract development",
                  "DApp development",
                  "NFT marketplaces",
                  "DeFi solutions",
                  "Blockchain integration",
                  "Web3 security",
                ],
                image: "/services/web3.png",
              },
              {
                title: "SEO & Marketing",
                description:
                  "Strategic business consulting and marketing services to grow your digital presence",
                icon: (
                  <BarChart className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
                ),
                features: [
                  "Business strategy",
                  "Digital marketing",
                  "Brand development",
                  "Market analysis",
                  "Growth hacking",
                  "Performance metrics",
                ],
                image: "/services/seo.png",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col gap-6 rounded-lg border p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-md bg-muted p-2">{service.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold">{service.title}</h3>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </div>
                <div className="relative aspect-video overflow-hidden rounded-md bg-white">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className={`${"object-contain"}`}
                  />
                </div>
                <div>
                  <h4 className="mb-2 font-medium">Key Features</h4>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="bg-muted/40 py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Our Process
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                How We Deliver
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Our proven methodology ensures successful project delivery every
                time
              </p>
            </div>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Discovery",
                description:
                  "We start by understanding your business goals and requirements",
                icon: <Lightbulb className="h-8 w-8" />,
              },
              {
                step: "02",
                title: "Planning",
                description:
                  "We create a detailed roadmap and technical architecture",
                icon: <Database className="h-8 w-8" />,
              },
              {
                step: "03",
                title: "Development",
                description:
                  "Our team builds your solution using agile methodologies",
                icon: <Code className="h-8 w-8" />,
              },
              {
                step: "04",
                title: "Launch & Support",
                description:
                  "We deploy your solution and provide ongoing maintenance",
                icon: <Rocket className="h-8 w-8" />,
              },
            ].map((process, index) => (
              <motion.div
                key={index}
                className="group relative flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative mb-6">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 blur-xl transition-all duration-300 group-hover:blur-2xl" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-background shadow-lg ring-1 ring-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                    {process.icon}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-medium text-primary">
                    Step {process.step}
                  </div>
                  <h3 className="text-xl font-bold">{process.title}</h3>
                  <p className="text-muted-foreground">{process.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Ready to Get Started?
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Let&apos;s discuss how we can help you achieve your business
                goals with our software solutions
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/work">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
