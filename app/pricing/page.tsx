"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const INR_TO_USD = 0.012; // Current exchange rate (1 INR = 0.012 USD)

const serviceCategories = {
  UI_UX: "UI/UX Design",
  WEB_DEV: "Web Development",
  APP_DEV: "App Development",
  ML_AI: "ML & AI Development",
  WEB3: "Web3 & Blockchain",
  MARKETING: "SEO & Marketing",
} as const;

type ServiceCategory =
  (typeof serviceCategories)[keyof typeof serviceCategories];

export default function PricingPage() {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [selectedService, setSelectedService] = useState<ServiceCategory>(
    serviceCategories.UI_UX
  );

  const convertPrice = (price: string) => {
    if (price === "Custom") return price;

    const numericPrice = parseFloat(price.replace(/[^0-9.]/g, ""));

    if (currency === "USD") {
      const usdPrice = Math.round(numericPrice * INR_TO_USD);
      return `$${usdPrice.toLocaleString("en-US")}`;
    }

    return `₹${numericPrice.toLocaleString("en-IN")}`;
  };

  const pricingPlans = {
    [serviceCategories.UI_UX]: [
      {
        name: "Basic UI/UX",
        price: "₹20000",
        description: "Perfect for startups needing essential UI/UX design",
        features: [
          "User Research & Analysis",
          "Wireframing",
          "Up to 5 Key Screens Design",
          "Basic Prototype",
          "1 Round of Revisions",
        ],
        popular: false,
      },
      {
        name: "Professional UI/UX",
        price: "₹50000",
        description: "Comprehensive UI/UX design for growing businesses",
        features: [
          "Detailed User Research",
          "User Persona Creation",
          "Complete User Flow Design",
          "Up to 15 Screen Designs",
          "Interactive Prototype",
          "Style Guide",
          "3 Rounds of Revisions",
        ],
        popular: true,
      },
      {
        name: "Enterprise UI/UX",
        price: "Custom",
        description: "Full-scale UI/UX design for complex applications",
        features: [
          "End-to-End UX Research",
          "Comprehensive User Journey Mapping",
          "Unlimited Screen Designs",
          "Advanced Prototyping",
          "Complete Design System",
          "Usability Testing",
          "Unlimited Revisions",
        ],
        popular: false,
      },
    ],
    [serviceCategories.WEB_DEV]: [
      {
        name: "Starter Website",
        price: "₹40000",
        description: "Perfect for small businesses and startups",
        features: [
          "Responsive Website Development",
          "Up to 5 Pages",
          "Basic SEO Setup",
          "Contact Form Integration",
          "3 Months Support",
        ],
        popular: false,
      },
      {
        name: "Professional Web App",
        price: "₹80000",
        description: "Full-featured web application development",
        features: [
          "Custom Web Application",
          "User Authentication",
          "Database Integration",
          "API Development",
          "Payment Gateway Integration",
          "Admin Dashboard",
          "6 Months Support",
        ],
        popular: true,
      },
      {
        name: "Enterprise Platform",
        price: "Custom",
        description: "Complex web platforms for large organizations",
        features: [
          "Enterprise-grade Architecture",
          "Scalable Infrastructure",
          "Custom Features & Integrations",
          "High-Performance Optimization",
          "Advanced Security Features",
          "24/7 Priority Support",
          "Dedicated Project Manager",
        ],
        popular: false,
      },
    ],
    [serviceCategories.APP_DEV]: [
      {
        name: "Basic App",
        price: "₹60000",
        description: "Simple mobile app for basic needs",
        features: [
          "Single Platform (Android/iOS)",
          "Essential Features",
          "Basic UI Design",
          "User Authentication",
          "3 Months Support",
        ],
        popular: false,
      },
      {
        name: "Professional App",
        price: "₹120000",
        description: "Feature-rich app for both platforms",
        features: [
          "Android & iOS Development",
          "Custom Features",
          "Advanced UI/UX Design",
          "API Integration",
          "Push Notifications",
          "Analytics Integration",
          "6 Months Support",
        ],
        popular: true,
      },
      {
        name: "Enterprise App",
        price: "Custom",
        description: "Advanced mobile solutions for enterprises",
        features: [
          "Cross-platform Development",
          "Complex Features & Integration",
          "Offline Functionality",
          "Advanced Security",
          "Performance Optimization",
          "Custom Analytics",
          "Dedicated Support Team",
        ],
        popular: false,
      },
    ],
    [serviceCategories.ML_AI]: [
      {
        name: "ML Starter",
        price: "₹40000",
        description: "Basic ML solution implementation",
        features: [
          "Data Analysis",
          "Basic Model Development",
          "Model Training",
          "Basic Integration",
          "3 Months Support",
        ],
        popular: false,
      },
      {
        name: "AI Professional",
        price: "₹80000",
        description: "Advanced AI/ML solution development",
        features: [
          "Deep Learning Models",
          "Custom Algorithm Development",
          "Model Optimization",
          "API Development",
          "Performance Monitoring",
          "6 Months Support",
        ],
        popular: true,
      },
      {
        name: "Enterprise AI",
        price: "Custom",
        description: "Enterprise-scale AI solutions",
        features: [
          "Custom AI Architecture",
          "Large-scale Data Processing",
          "Multiple Model Integration",
          "Advanced Analytics",
          "Automated Pipeline",
          "24/7 Support",
          "MLOps Setup",
        ],
        popular: false,
      },
    ],
    [serviceCategories.WEB3]: [
      {
        name: "Basic Web3",
        price: "₹50000",
        description: "Entry-level blockchain solutions",
        features: [
          "Smart Contract Development",
          "Basic DApp Frontend",
          "Wallet Integration",
          "Basic Testing",
          "3 Months Support",
        ],
        popular: false,
      },
      {
        name: "Advanced Web3",
        price: "₹100000",
        description: "Comprehensive blockchain development",
        features: [
          "Complex Smart Contracts",
          "Full DApp Development",
          "Token Development",
          "Security Audit Support",
          "Multi-wallet Integration",
          "6 Months Support",
        ],
        popular: true,
      },
      {
        name: "Enterprise Web3",
        price: "Custom",
        description: "Enterprise blockchain solutions",
        features: [
          "Custom Blockchain Development",
          "Advanced Protocol Integration",
          "Multiple Chain Support",
          "Advanced Security Features",
          "Custom Token Economics",
          "24/7 Support",
        ],
        popular: false,
      },
    ],
    [serviceCategories.MARKETING]: [
      {
        name: "Growth Starter",
        price: "₹8000",
        description: "Essential digital marketing package",
        features: [
          "Social Media Management",
          "Basic SEO",
          "Content Strategy",
          "Monthly Analytics",
          "2 Platforms Coverage",
        ],
        popular: false,
      },
      {
        name: "Growth Pro",
        price: "₹20000",
        description: "Comprehensive marketing solution",
        features: [
          "Advanced Social Media Strategy",
          "Complete SEO Management",
          "Content Creation & Marketing",
          "Email Marketing",
          "PPC Campaign Management",
          "Weekly Reports",
        ],
        popular: true,
      },
      {
        name: "Enterprise Growth",
        price: "Custom",
        description: "Full-scale marketing and business strategy",
        features: [
          "Omnichannel Marketing",
          "Market Research & Analysis",
          "Custom Strategy Development",
          "Brand Development",
          "Marketing Automation",
          "Dedicated Marketing Team",
        ],
        popular: false,
      },
    ],
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-muted/40 py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Pricing
              </Badge>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Service-based Pricing
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Choose your service and find the perfect plan that matches your
                needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Selection and Currency Toggle */}
      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6 max-w-7xl">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-12">
            <div className="w-full max-w-xs">
              <Select
                value={selectedService}
                onValueChange={(value) =>
                  setSelectedService(value as ServiceCategory)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(serviceCategories).map((service) => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Tabs
              value={currency}
              onValueChange={(value) => setCurrency(value as "INR" | "USD")}
              className="min-w-[200px]"
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="INR">INR</TabsTrigger>
                <TabsTrigger value="USD">USD</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Pricing Plans */}
          <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
            {pricingPlans[selectedService].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
              >
                <Card
                  className={`relative flex h-full flex-col overflow-hidden bg-background/50 backdrop-blur-sm ${
                    plan.popular ? "border-primary" : ""
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -right-12 top-6 w-40 rotate-45 bg-primary px-4 py-1 text-center text-sm font-medium text-primary-foreground shadow-lg">
                      Most Popular
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                  <CardHeader className="relative space-y-4">
                    <div className="space-y-2">
                      <CardTitle className="text-2xl font-bold">
                        {plan.name}
                      </CardTitle>
                      <div className="flex items-baseline gap-1">
                        {plan.price === "Custom" ? (
                          <span className="text-4xl font-bold tracking-tight">
                            {plan.price}
                          </span>
                        ) : (
                          <AnimatePresence mode="wait">
                            <motion.span
                              key={currency + plan.price}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              transition={{ duration: 0.3 }}
                              className="text-4xl font-bold tracking-tight"
                            >
                              {convertPrice(plan.price)}
                            </motion.span>
                          </AnimatePresence>
                        )}
                        {plan.price !== "Custom" && (
                          <span className="text-muted-foreground">
                            /project
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-muted-foreground">{plan.description}</p>
                  </CardHeader>
                  <CardContent className="relative flex flex-1 flex-col space-y-6">
                    <ul className="grid flex-1 gap-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto space-y-2">
                      <Button
                        className="w-full"
                        size="lg"
                        variant={plan.popular ? "default" : "outline"}
                        asChild
                      >
                        <Link href="/contact">Get Started</Link>
                      </Button>
                      {plan.popular && (
                        <p className="text-center text-sm text-muted-foreground">
                          Most businesses choose this plan
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/40 py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Features
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                What&apos;s Included
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                All our plans include these essential features to ensure your
                success
              </p>
            </div>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Custom Development",
                description:
                  "Tailored solutions built specifically for your business needs",
              },
              {
                title: "Modern UI/UX",
                description:
                  "Beautiful, intuitive interfaces designed for optimal user experience",
              },
              {
                title: "Responsive Design",
                description:
                  "Seamless experience across all devices and screen sizes",
              },
              {
                title: "Security First",
                description:
                  "Enterprise-grade security measures to protect your data",
              },
              {
                title: "Performance",
                description:
                  "Optimized for speed and efficiency to handle your growing needs",
              },
              {
                title: "Support",
                description:
                  "Dedicated support team to help you every step of the way",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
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
                Have questions about our pricing? Contact us for a free
                consultation
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/blog">Read Blogs</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
