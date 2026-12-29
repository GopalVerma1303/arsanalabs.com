"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Sun, Moon, ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { useTheme } from "next-themes";

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/95">
      <div className="xl:px-10 px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-6 md:gap-8 lg:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <Logo />
            <span className="font-poppins ">Arsana Labs</span>
          </Link>

          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/products" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(
                      "text-sm font-medium px-4 py-2",
                      "text-muted-foreground hover:text-foreground",
                      "hover:bg-accent hover:text-accent-foreground rounded-md",
                      pathname === "/products" && "text-foreground"
                    )}
                  >
                    Products
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/services" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(
                      "text-sm font-medium px-4 py-2",
                      "text-muted-foreground hover:text-foreground",
                      "hover:bg-accent hover:text-accent-foreground rounded-md",
                      pathname === "/services" && "text-foreground"
                    )}
                  >
                    Services
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/work" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(
                      "text-sm font-medium px-4 py-2",
                      "text-muted-foreground hover:text-foreground",
                      "hover:bg-accent hover:text-accent-foreground rounded-md",
                      pathname === "/work" && "text-foreground"
                    )}
                  >
                    Work
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/pricing" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(
                      "text-sm font-medium px-4 py-2",
                      "text-muted-foreground hover:text-foreground",
                      "hover:bg-accent hover:text-accent-foreground rounded-md",
                      pathname === "/pricing" && "text-foreground"
                    )}
                  >
                    Pricing
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/blog" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(
                      "text-sm font-medium px-4 py-2",
                      "text-muted-foreground hover:text-foreground",
                      "hover:bg-accent hover:text-accent-foreground rounded-md",
                      pathname === "/blog" && "text-foreground"
                    )}
                  >
                    Blog
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/contact" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(
                      "text-sm font-medium px-4 py-2",
                      "text-muted-foreground hover:text-foreground",
                      "hover:bg-accent hover:text-accent-foreground rounded-md",
                      pathname === "/contact" && "text-foreground"
                    )}
                  >
                    Contact Us
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-0 md:gap-2">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 hover:text-accent-foreground"
          >
            <Sun className="h-5 w-5 block dark:hidden" />
            <Moon className="h-5 w-5 hidden dark:block" />
            <span className="sr-only">Toggle theme</span>
          </button>

          <Button
            asChild
            className="hidden md:flex text-sm py-1.5 px-4 rounded-full text-background"
          >
            <Link href="/contact">
              Book a call <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="link" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-80">
              <div className="flex flex-col gap-6 pt-10">
                <Link
                  href="/"
                  className="flex items-center gap-2 font-poppins pb-5"
                  onClick={() => setIsOpen(false)}
                >
                  <Logo />
                  <span>Arsana Labs</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  <Link
                    href="/products"
                    className="group flex flex-col gap-4 py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium">Products</span>
                    </div>
                  </Link>
                  <Link
                    href="/services"
                    className="group flex flex-col gap-4 py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium">Services</span>
                    </div>
                  </Link>
                  <Link
                    href="/work"
                    className="group flex flex-col gap-4 py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium">Work</span>
                    </div>
                  </Link>
                  <Link
                    href="/pricing"
                    className="group flex flex-col gap-4 py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium">Pricing</span>
                    </div>
                  </Link>
                  <Link
                    href="/blog"
                    className="group flex flex-col gap-4 py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium">Blog</span>
                    </div>
                  </Link>
                  <Link
                    href="/contact"
                    className="group flex flex-col gap-4 py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium">Contact Us</span>
                    </div>
                  </Link>
                </nav>
                {/* <div className="flex flex-col gap-2"> */}
                {/*   <Button */}
                {/*     asChild */}
                {/*     className="text-sm py-1.5 px-4 rounded-full text-background" */}
                {/*   > */}
                {/*     <Link href="/contact" onClick={() => setIsOpen(false)}> */}
                {/*       Book a call <ArrowRight className="h-4 w-4 ml-1" /> */}
                {/*     </Link> */}
                {/*   </Button> */}
                {/* </div> */}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
