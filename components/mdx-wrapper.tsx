import React from "react";

export function MdxWrapper({ children }: { children: React.ReactNode }) {
  return <div className="slide-enter-content">{children}</div>;
}
