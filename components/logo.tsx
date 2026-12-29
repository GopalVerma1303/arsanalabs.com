"use client";

import Image from "next/image";

export function Logo() {
  return (
    <>
      <Image
        src="/logo-dark.png"
        className="filter dark:invert rounded-md"
        width={25}
        height={25}
        alt="Arsana Labs Logo"
      />
    </>
  );
}
