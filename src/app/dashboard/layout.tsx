"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LogOut, Box } from "lucide-react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isLoggedIn = sessionStorage.getItem("isLoggedIn");
      if (isLoggedIn !== "true") {
        router.replace("/login");
      }
    }
  }, [router]);
  
  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem("isLoggedIn");
      router.push("/login");
    }
  };

  // Render nothing until auth check is complete to avoid flash of content
  if (typeof window !== 'undefined' && sessionStorage.getItem("isLoggedIn") !== "true") {
    return null;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Box className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold font-headline text-primary">PharmaChain Dashboard</h1>
          </div>
          <Button variant="ghost" size="icon" onClick={handleLogout} aria-label="Log out">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </header>
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
