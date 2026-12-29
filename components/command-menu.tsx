"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useCommandMenuContext } from "@/components/command-menu-provider";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Search } from "lucide-react";

export function CommandMenu() {
  const router = useRouter();
  const { isOpen, setIsOpen } = useCommandMenuContext();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [setIsOpen]);

  const runCommand = React.useCallback(
    (command: () => void) => {
      setIsOpen(false);
      command();
    },
    [setIsOpen],
  );

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-9 p-0 xl:h-10 xl:w-60 xl:justify-start xl:px-3 xl:py-2"
        onClick={() => setIsOpen(true)}
      >
        <Search className="h-4 w-4 xl:mr-2" aria-hidden="true" />
        <span className="hidden xl:inline-flex">Search...</span>
        <span className="sr-only">Search</span>
        <kbd className="pointer-events-none absolute right-1.5 top-2 hidden h-6 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 xl:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>
      <CommandDialog open={isOpen} onOpenChange={setIsOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem onSelect={() => runCommand(() => router.push("/"))}>
              Home
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/products"))}
            >
              Products
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/services"))}
            >
              Services
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/portfolio"))}
            >
              Portfolio
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/about"))}
            >
              About
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/blog"))}
            >
              Blog
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/process"))}
            >
              Process
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/contact"))}
            >
              Contact
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Products">
            <CommandItem
              onSelect={() => runCommand(() => router.push("/products/saas"))}
            >
              SaaS Solutions
            </CommandItem>
            <CommandItem
              onSelect={() =>
                runCommand(() => router.push("/products/enterprise"))
              }
            >
              Enterprise Software
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/products/mobile"))}
            >
              Mobile Applications
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Services">
            <CommandItem
              onSelect={() =>
                runCommand(() => router.push("/services/custom-development"))
              }
            >
              Custom Development
            </CommandItem>
            <CommandItem
              onSelect={() =>
                runCommand(() => router.push("/services/ui-ux-design"))
              }
            >
              UI/UX Design
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => router.push("/services/devops"))}
            >
              DevOps Consulting
            </CommandItem>
            <CommandItem
              onSelect={() =>
                runCommand(() =>
                  router.push("/services/digital-transformation"),
                )
              }
            >
              Digital Transformation
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
