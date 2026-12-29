"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import { projects } from "@/lib/work";

export default function PortfolioPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-muted/40 py-12 md:py-24">
        <div className="container max-w-7xl px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Work
              </Badge>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Projects We&apos;ve Built
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Explore our portfolio of innovative software solutions that have
                transformed businesses and industries
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="py-12 md:py-24">
        <div className="container max-w-7xl px-4 md:px-6">
          <div className="space-y-32">
            {projects.map((project, index) => (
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
                      {project.title}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                  <div>
                    <Button size="sm" className="w-fit" asChild>
                      <Link
                        href={project.liveUrl}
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
                  {project.images.map((image, imgIndex) => (
                    <div
                      key={imgIndex}
                      className="relative aspect-[20/10] overflow-hidden rounded-lg border shadow-lg transition-all duration-300 hover:shadow-xl"
                    >
                      <Image
                        src={image}
                        alt={`${project.title} screenshot ${imgIndex + 1}`}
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
      </section>

      {/* CTA Section */}
      <section className="bg-muted/40 py-12 md:py-24">
        <div className="container max-w-7xl px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Ready to Build Your Next Project?
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Let&apos;s discuss how we can help you create innovative
                software solutions that drive business growth
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/pricing">View Our Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
