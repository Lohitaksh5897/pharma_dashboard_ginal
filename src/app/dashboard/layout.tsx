"use client";

import { useEffect, type ReactNode } from "react";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  LogOut,
  Home,
  ClipboardList,
  Bell,
  Map,
  Package,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/batches", label: "Batches", icon: ClipboardList },
  { href: "/alerts", label: "Alerts", icon: Bell },
  { href: "/gps-control", label: "GPS Control", icon: Map },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isLoggedIn = sessionStorage.getItem("isLoggedIn");
      if (isLoggedIn !== "true") {
        router.replace("/login");
      }
    }
  }, [router]);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("isLoggedIn");
      router.push("/login");
    }
  };

  if (
    typeof window !== "undefined" &&
    sessionStorage.getItem("isLoggedIn") !== "true"
  ) {
    return null;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full bg-primary text-primary-foreground shadow-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Package className="h-7 w-7" />
            <h1 className="text-2xl font-bold font-headline">PharmaChain</h1>
          </div>
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                variant={pathname === link.href ? "secondary" : "ghost"}
                asChild
                className={cn(
                  "text-primary-foreground",
                  pathname === link.href && "bg-primary-foreground/10"
                )}
              >
                <NextLink href={link.href}>
                  <link.icon className="mr-2 h-4 w-4" />
                  {link.label}
                </NextLink>
              </Button>
            ))}
          </nav>
          <Button
            variant="ghost"
            onClick={handleLogout}
            aria-label="Log out"
            className="text-primary-foreground hover:bg-primary-foreground/10"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>
      <main className="flex-1 bg-gray-100/50 dark:bg-muted/20">
        {children}
      </main>
    </div>
  );
}
