/* eslint-disable @next/next/no-img-element */
"use client";

import { cn } from "@/lib/utils";

interface Person {
  name: string;
  role: string;
  company: string;
  imageUrl: string;
}

interface AvatarCirclesProps {
  className?: string;
  numPeople?: number;
  people: Person[];
  showNumPeople?: boolean;
}

export const AvatarCircles = ({
  numPeople,
  className,
  people,
  showNumPeople = true,
}: AvatarCirclesProps) => {
  return (
    <div className={cn("z-10 flex -space-x-4 rtl:space-x-reverse", className)}>
      {people.map((person, index) => (
        <div key={index} className="group relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur opacity-0 group-hover:opacity-100 transition duration-300 group-hover:duration-200" />
          <img
            className="relative h-14 w-14 rounded-full border-2 border-white dark:border-gray-800 transition-all duration-300 group-hover:scale-110 group-hover:z-20 group-hover:shadow-lg group-hover:shadow-primary/20"
            src={person.imageUrl}
            width={56}
            height={56}
            alt={person.name}
          />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none">
            <div className="flex flex-col items-center gap-1.5 bg-black dark:bg-white border border-black/10 dark:border-white/10 shadow-lg px-4 py-3 rounded-md">
              <p className="text-[15px] font-medium tracking-tight text-white dark:text-black whitespace-nowrap">
                {person.name}
              </p>
              <p className="text-[13px] text-white/90 dark:text-black/90 font-normal whitespace-nowrap">
                {person.role} at {person.company}
              </p>
            </div>
          </div>
        </div>
      ))}
      {showNumPeople && (numPeople ?? 0) > 0 && (
        <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-black text-center text-xs font-medium text-white hover:bg-gray-600 dark:border-gray-800 dark:bg-white dark:text-black">
          +{numPeople}
        </div>
      )}
    </div>
  );
};
