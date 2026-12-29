"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Code,
  Cpu,
  Database,
  Globe,
  Lightbulb,
  Rocket,
  Smartphone,
  Check,
  BarChart,
  ExternalLink,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import TestimonialCard from "@/components/testimonial-card";
import { AvatarCirclesDemo } from "@/components/avatar-stack";
import { projects } from "@/lib/work";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 md:pt-32 pb-0">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-8">
            <div className="space-y-6 max-w-4xl">
              <motion.h1
                className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl xl:text-8xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Building products
                <br />
                that inspire
              </motion.h1>
              <motion.p
                className="text-lg text-muted-foreground md:text-xl lg:text-2xl max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                We build human-first SaaS products
                <br />
                and provide expert software consulting.
              </motion.p>
            </div>
            <motion.div
              className="flex flex-col gap-4 min-[400px]:flex-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Button
                size="lg"
                className="my-3 text-lg py-1 sm:py-3 md:py-5 lg:py-7 rounded-full text-background shadow-2xl shadow-primary/90 dark:shadow-primary/60 hover:shadow-3xl dark:hover:shadow-primary/40 transition-all duration-300"
                asChild
              >
                <Link href="/contact">
                  Book a call <ArrowRight className=" h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
            <motion.p
              className="text-sm text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Trusted by Founders and Entrepreneurs from all over the world
            </motion.p>
            <div className="my-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <AvatarCirclesDemo />
              </motion.div>
            </div>
            <motion.div
              className="relative w-full pt-[50px]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/2 rounded-full blur-3xl" />
              <div className="relative w-full h-[190px] sm:h-[300px] md:h-[400px] lg:h-[550px] xl:h-[700px] overflow-visible">
                <Image
                  src="/hero-banner.png"
                  alt="Hero Image"
                  fill
                  className="object-contain relative z-10"
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 100vw"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="bg-muted/40 py-12 md:py-16 pt-[150px]">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tighter md:text-3xl">
                Trusted by Industry Leaders
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                We&apos;ve helped companies of all sizes achieve their software
                goals
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12 lg:gap-16 w-full max-w-5xl mx-auto">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <div key={num} className="flex items-center justify-center">
                  <Image
                    src={`/clients/${num}.png`}
                    alt={`Client ${num}`}
                    width={120}
                    height={40}
                    className={`rounded-md grayscale dark:invert`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Services
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                What We Offer
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Comprehensive software development and consulting services to
                meet your business needs
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "UI/UX Design",
                description:
                  "Create intuitive and engaging user experiences that drive conversion and user satisfaction",
                icon: <Smartphone className="h-10 w-10" />,
              },
              {
                title: "Web Development",
                description:
                  "Build modern, responsive, and scalable web applications with cutting-edge technologies",
                icon: <Globe className="h-10 w-10" />,
              },
              {
                title: "App Development",
                description:
                  "Create powerful mobile applications for iOS and Android platforms",
                icon: <Smartphone className="h-10 w-10" />,
              },
              {
                title: "ML & AI Development",
                description:
                  "Leverage machine learning and artificial intelligence to solve complex business problems",
                icon: <Cpu className="h-10 w-10" />,
              },
              {
                title: "Web3 & Blockchain",
                description:
                  "Build decentralized applications and blockchain solutions for the future of the web",
                icon: <Database className="h-10 w-10" />,
              },
              {
                title: "SEO & Marketing",
                description:
                  "Strategic business consulting and marketing services to grow your digital presence",
                icon: <BarChart className="h-10 w-10" />,
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="mb-2 rounded-md bg-muted p-2 w-fit">
                      {service.icon}
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Button size="lg" variant="outline" asChild>
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-muted/40 py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Our Process
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                How We Work
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Our proven methodology ensures successful project delivery every
                time
              </p>
            </div>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-4">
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

      {/* Featured Projects & Products */}
      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Our Work
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Featured Projects & Products
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Discover our portfolio of successful client projects and
                innovative SaaS solutions
              </p>
            </div>
          </div>

          {/* Client Projects Section */}
          <div className="mt-16">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
              <h3 className="text-2xl font-bold tracking-tighter sm:text-3xl">
                Our Client Projects
              </h3>
              <p className="mx-auto max-w-[600px] text-muted-foreground">
                A glimpse into the digital solutions we&apos;ve crafted for our
                clients
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 3).map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/30">
                      <div className="relative aspect-video overflow-hidden">
                        <Image
                          src={project.images[0]}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform hover:scale-105"
                        />
                      </div>
                      <CardHeader>
                        <CardTitle>{project.title}</CardTitle>
                        <CardDescription>{project.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <Button size="lg" variant="outline" asChild>
                <Link href="/portfolio">View All Projects</Link>
              </Button>
            </div>
          </div>

          {/* SaaS Products Section */}
          <div className="mt-24">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
              <h3 className="text-2xl font-bold tracking-tighter sm:text-3xl">
                Our SaaS Products
              </h3>
              <p className="mx-auto max-w-[600px] text-muted-foreground">
                Ready-to-use solutions designed to accelerate your business
                growth
              </p>
            </div>
            <div className="mx-auto max-w-5xl px-4 md:px-6">
              <div className="space-y-32">
                {products.map((product, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between"
                  >
                    <div className="flex flex-col gap-4 lg:w-1/3 lg:min-w-[300px] justify-between">
                      <div>
                        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                          {product.title}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          {product.description}
                        </p>
                      </div>
                      <div>
                        <Button size="sm" className="w-fit" asChild>
                          <Link
                            href={product.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2"
                          >
                            View Live
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:w-2/3">
                      {product.images.map((image, imgIndex) => (
                        <div
                          key={imgIndex}
                          className="relative aspect-[20/10] overflow-hidden rounded-lg border shadow-lg transition-all duration-300 hover:shadow-xl"
                        >
                          <Image
                            src={image}
                            alt={`${product.title} screenshot ${imgIndex + 1}`}
                            fill
                            className="object-cover transition-transform duration-300 hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="mt-8 flex justify-center">
              <Button size="lg" variant="outline" asChild>
                <Link href="/products">View All Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-muted/40 py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Testimonials
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                What Our Clients Say
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Don&apos;t just take our word for it - hear from some of our
                satisfied clients
              </p>
            </div>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                quote:
                  "Working with this agency has been a game-changer for our business. They delivered our project on time and exceeded our expectations.",
                author: "Vaibhav Kansal",
                role: "Founder & CEO, Platy Studio",
                image: "/avatars/5.png",
              },
              {
                quote:
                  "The team's expertise in SaaS development is unmatched. They helped us transform our idea into a scalable product.",
                author: "Udayveer Singh",
                role: "Founder & CEO, Gane Solutions",
                image: "/avatars/4.png",
              },
              {
                quote:
                  "Their attention to detail and commitment to quality is impressive. I highly recommend their services.",
                author: "Aniket Chaudhary",
                role: "Software Engineer, Paytm",
                image: "/avatars/2.png",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <TestimonialCard testimonial={testimonial} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                FAQ
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Frequently Asked Questions
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Find answers to common questions about our services and process
              </p>
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-4xl">
            <Accordion type="single" collapsible className="w-full">
              {[
                {
                  question: "What makes your development process unique?",
                  answer:
                    "Our development process combines agile methodologies with a strong focus on user experience and business outcomes. We emphasize clear communication, regular updates, and iterative development to ensure we're always aligned with your goals. Our team follows industry best practices while maintaining flexibility to adapt to your specific needs.",
                },
                {
                  question:
                    "How do you handle project timelines and deadlines?",
                  answer:
                    "We believe in setting realistic timelines and maintaining transparent communication about progress. Each project starts with a detailed planning phase where we establish clear milestones and deliverables. We use agile methodologies to track progress and make adjustments as needed, ensuring we meet deadlines while maintaining quality standards.",
                },
                {
                  question:
                    "What kind of support do you provide after project completion?",
                  answer:
                    "We offer comprehensive post-launch support including maintenance, updates, and technical assistance. Our support packages are tailored to your needs, ranging from basic maintenance to full-scale ongoing development. We're committed to ensuring your solution continues to perform optimally long after launch.",
                },
                {
                  question:
                    "How do you ensure the security of our data and applications?",
                  answer:
                    "Security is a top priority in all our projects. We implement industry-standard security practices, conduct regular security audits, and follow best practices for data protection. Our team stays updated with the latest security trends and compliance requirements to ensure your applications are secure and compliant.",
                },
                {
                  question: "What is your approach to UI/UX design?",
                  answer:
                    "Our UI/UX design process starts with understanding your users and their needs. We conduct user research, create detailed personas, and develop wireframes before moving to visual design. We focus on creating intuitive, accessible, and engaging interfaces that drive user satisfaction and business results.",
                },
                {
                  question: "How do you handle AI and ML projects?",
                  answer:
                    "Our AI and ML projects begin with a thorough analysis of your requirements and data. We focus on practical, business-focused solutions that deliver real value. Our team has expertise in various AI technologies and can help you implement solutions ranging from simple automation to complex machine learning models.",
                },
                {
                  question:
                    "What experience do you have with blockchain and Web3?",
                  answer:
                    "We have extensive experience in blockchain development, including smart contracts, DApps, and DeFi solutions. Our team stays at the forefront of Web3 technologies and can help you navigate the complexities of blockchain implementation while ensuring security and scalability.",
                },
                {
                  question:
                    "How do you approach marketing and business strategy?",
                  answer:
                    "Our marketing and business strategy services are data-driven and results-oriented. We analyze your market, competitors, and target audience to develop comprehensive strategies. We focus on measurable outcomes and continuous optimization to ensure your business growth.",
                },
                {
                  question: "What is your pricing model?",
                  answer:
                    "We offer flexible pricing models to suit different project needs, including fixed-price, time-and-materials, and retainer-based arrangements. We provide detailed proposals with transparent pricing and can work within various budget constraints while maintaining quality standards.",
                },
                {
                  question:
                    "How do you handle communication and project updates?",
                  answer:
                    "We maintain regular communication through scheduled meetings, progress reports, and real-time collaboration tools. Each project has a dedicated project manager who serves as your main point of contact. We're available through multiple channels and ensure you're always informed about project progress.",
                },
              ].map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-12 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.1)_0%,transparent_50%)]" />
        <div className="container relative px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Get Started
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Transform Your Business Today
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Whether you need a ready-made solution or custom development,
                we&apos;ve got you covered
              </p>
            </div>
            <div className="grid w-full max-w-5xl gap-6 sm:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="relative overflow-hidden border-primary/20 bg-background/50 backdrop-blur-sm">
                  <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
                  <div className="relative p-8">
                    <div className="mb-4 flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-2">
                        <Code className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold">Custom Development</h3>
                    </div>
                    <p className="mb-6 text-muted-foreground">
                      Need a tailored solution? Our expert team will build
                      exactly what your business needs
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary" />
                        <span>Custom solutions</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary" />
                        <span>Expert team</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary" />
                        <span>Dedicated support</span>
                      </div>
                    </div>
                    <Button size="lg" className="mt-6 w-full" asChild>
                      <Link href="/services">Explore Services</Link>
                    </Button>
                  </div>
                </Card>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Card className="relative overflow-hidden border-primary/20 bg-background/50 backdrop-blur-sm">
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
                  <div className="relative p-8">
                    <div className="mb-4 flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-2">
                        <Rocket className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold">
                        Ready-to-Use Products
                      </h3>
                    </div>
                    <p className="mb-6 text-muted-foreground">
                      Explore our suite of powerful SaaS products designed to
                      accelerate your business growth
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary" />
                        <span>Quick deployment</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary" />
                        <span>Regular updates</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary" />
                        <span>24/7 support</span>
                      </div>
                    </div>
                    <Button
                      size="lg"
                      variant="outline"
                      className="mt-6 w-full"
                      asChild
                    >
                      <Link href="/products">Explore Products</Link>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Not sure which option is right for you?{" "}
              <Link href="/contact" className="text-primary hover:underline">
                Let&apos;s talk
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
