"use client";

import * as React from "react";

type CommandMenuContextType = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const CommandMenuContext = React.createContext<
  CommandMenuContextType | undefined
>(undefined);

export function CommandMenuProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <CommandMenuContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </CommandMenuContext.Provider>
  );
}

export function useCommandMenuContext() {
  const context = React.useContext(CommandMenuContext);
  if (context === undefined) {
    throw new Error(
      "useCommandMenuContext must be used within a CommandMenuProvider",
    );
  }
  return context;
}
