// FILE: src/components/ui/sonner.tsx
// PURPOSE: Toast notification component (Sonner) styled to match the dark design system.
// OWNER NOTE: Used by the root layout to provide app-wide toast notifications.

"use client";

import { Toaster as SonnerToaster } from "sonner";

export const Toaster = () => {
  return (
    <SonnerToaster
      theme="dark"
      toastOptions={{
        style: {
          background: "rgba(10, 22, 40, 0.95)",
          border: "1px solid rgba(201, 168, 76, 0.2)",
          color: "#ffffff",
        },
      }}
    />
  );
};
