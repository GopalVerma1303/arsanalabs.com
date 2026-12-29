"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import {
  FaWhatsapp,
  FaTelegram,
  FaXTwitter,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa6";
import { useState } from "react";

export default function ContactPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    services: {
      uiux: false,
      web: false,
      mobile: false,
      mlai: false,
      web3: false,
      seo: false,
    },
  });

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
      services: {
        uiux: false,
        web: false,
        mobile: false,
        mlai: false,
        web3: false,
        seo: false,
      },
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      services: {
        ...prev.services,
        [id]: checked,
      },
    }));
  };

  const isFormValid = () => {
    const { firstName, lastName, email, phone, message, services } = formData;
    const hasRequiredFields =
      firstName && lastName && email && phone && message;
    const hasSelectedService = Object.values(services).some((value) => value);
    return hasRequiredFields && hasSelectedService;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isFormValid()) {
      toast({
        title: "Please fill all required fields",
        description:
          "Make sure to fill all fields and select at least one service.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Message sent!",
      description: "We'll get back to you as soon as possible.",
    });

    resetForm();
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-muted/40 py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Contact Us
              </Badge>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Get in Touch
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Have a project in mind? We&apos;d love to hear from you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24">
        <div className="container max-w-4xl px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
            {/* Contact Form */}
            <div>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="firstName">First name</Label>
                    <Input
                      id="firstName"
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input
                      id="lastName"
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Leave us a message..."
                    className="min-h-[120px]"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="space-y-4">
                  <Label htmlFor="services">Services</Label>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="uiux"
                        className="form-checkbox"
                        checked={formData.services.uiux}
                        onChange={handleCheckboxChange}
                      />
                      <span>UI/UX Design</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="web"
                        className="form-checkbox"
                        checked={formData.services.web}
                        onChange={handleCheckboxChange}
                      />
                      <span>Web Development</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="mobile"
                        className="form-checkbox"
                        checked={formData.services.mobile}
                        onChange={handleCheckboxChange}
                      />
                      <span>Mobile Development</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="mlai"
                        className="form-checkbox"
                        checked={formData.services.mlai}
                        onChange={handleCheckboxChange}
                      />
                      <span>ML & AI Development</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="web3"
                        className="form-checkbox"
                        checked={formData.services.web3}
                        onChange={handleCheckboxChange}
                      />
                      <span>Web3 & Blockchain Development</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="seo"
                        className="form-checkbox"
                        checked={formData.services.seo}
                        onChange={handleCheckboxChange}
                      />
                      <span>SEO & Marketing</span>
                    </label>
                  </div>
                </div>
                <Button type="submit" className="w-full">
                  Send message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-lg font-semibold">Chat with us</h3>
                <p className="text-sm text-muted-foreground">
                  Connect with us through your preferred platform.
                </p>
                <div className="space-y-4">
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    asChild
                  >
                    <Link
                      href="https://wa.me/917060714365?text=Hello%20Arsana%20Labs%2C%20I%20would%20like%20to%20discuss%20a%20project"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaWhatsapp className="h-4 w-4" />
                      WhatsApp Chat
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    asChild
                  >
                    <Link
                      href="https://telegram.me/arsanalabs"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaTelegram className="h-4 w-4" />
                      Telegram Chat
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    asChild
                  >
                    <Link
                      href="https://twitter.com/arsanalabs"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaXTwitter className="h-4 w-4" />
                      Message on X
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    asChild
                  >
                    <Link
                      href="https://linkedin.com/company/arsanalabs"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaLinkedin className="h-4 w-4" />
                      Message on LinkedIn
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    asChild
                  >
                    <Link
                      href="https://www.facebook.com/messages/t/61576279468627"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaFacebook className="h-4 w-4" />
                      Message on Facebook
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    asChild
                  >
                    <Link
                      href="https://www.instagram.com/arsanalabs"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaInstagram className="h-4 w-4" />
                      Message on Instagram
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    asChild
                  >
                    <Link href="mailto:contact@arsanalabs.com?subject=Project%20Inquiry&body=Hello%20Arsana%20Labs%2C%0A%0AI%20would%20like%20to%20discuss%20a%20project%20with%20you.">
                      <Mail className="h-4 w-4" />
                      contact@arsanalabs.com
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Call us</h3>
                <p className="text-sm text-muted-foreground">
                  Call our team Mon-Fri from 8am to 5pm.
                </p>
                <Button
                  variant="outline"
                  className="w-full justify-start gap-2"
                  asChild
                >
                  <Link href="tel:+917060714365">
                    <Phone className="h-4 w-4" />
                    +91 7060714365
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-muted/40 py-12 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        <div className="container relative px-4 md:px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center space-y-8 text-center"
          >
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Start Your Project Today
              </h2>
              <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
                Let&apos;s discuss how we can help you achieve your goals
              </p>
            </div>
            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Button size="lg" className="h-12 px-8" asChild>
                <Link href="/services">View our services</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8" asChild>
                <Link href="/work">View Our Work</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
