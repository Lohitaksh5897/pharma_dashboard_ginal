
"use client";

import { useEffect, type ReactNode } from "react";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LogOut,
  Home,
  ClipboardList,
  Bell,
  Map as MapIcon,
  Menu,
  Megaphone,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FirebaseLogo } from "@/components/firebase-logo";

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/batches", label: "Batches", icon: ClipboardList },
  { href: "/alerts", label: "Alerts", icon: Bell },
  { href: "/gps-control", label: "GPS Control", icon: MapIcon },
  { href: "/announcements", label: "Announcements", icon: Megaphone },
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
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Navigation</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <SheetHeader className="mb-8 text-left">
                  <NextLink href="/dashboard" className="flex items-center gap-2">
                    <FirebaseLogo className="h-7 w-7 text-primary" />
                    <h1 className="text-2xl font-bold font-headline text-foreground">
                      PharmaChain
                    </h1>
                  </NextLink>
                </SheetHeader>
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Button
                      key={link.href}
                      variant={pathname === link.href ? "secondary" : "ghost"}
                      asChild
                      className="justify-start text-base"
                    >
                      <NextLink href={link.href}>
                        <link.icon className="mr-3 h-5 w-5" />
                        {link.label}
                      </NextLink>
                    </Button>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            <NextLink href="/dashboard" className="hidden items-center gap-2 md:flex">
              <FirebaseLogo className="h-7 w-7 text-primary" />
              <h1 className="text-2xl font-bold font-headline text-foreground">
                PharmaChain
              </h1>
            </NextLink>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                variant={pathname === link.href ? "secondary" : "ghost"}
                asChild
              >
                <NextLink href={link.href}>
                  <link.icon className="mr-2 h-4 w-4" />
                  {link.label}
                </NextLink>
              </Button>
            ))}
          </nav>
          
          <Button
            variant="outline"
            onClick={handleLogout}
            aria-label="Log out"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>
      <main className="flex-1 bg-muted/30">{children}</main>
    </div>
  );
}
