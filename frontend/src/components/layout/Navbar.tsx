"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Sun, Moon, Shield, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { company } from "@/data/company";
import { telHref, whatsappUrl, WHATSAPP_GREETING } from "@/lib/whatsapp";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Software Development", path: "/web-software" },
  { name: "IT Support", path: "/it-support" },
  { name: "About", path: "/about" },
  { name: "Our Work", path: "/portfolio" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

/**
 * A section is "current" for its own page and everything beneath it, so
 * reading /blog/cloud-computing-small-businesses still highlights Blog.
 * Matching on strict equality left the visitor with no indication of where
 * they were on every nested route.
 */
function isCurrent(pathname: string, path: string): boolean {
  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();

  // Once per page load, not once per navigation: this used to re-run on
  // every route change, firing an authenticated round-trip to Django for
  // every visitor clicking through the site — none of whom are staff.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/me")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setIsAdmin(Boolean(data.isAdmin));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const linkClass = (active: boolean, mobile = false) =>
    [
      mobile
        ? "px-4 py-3 rounded-lg text-base font-semibold"
        : // A short accent bar under the current page instead of a filled
          // pill: lighter, and the row of links reads as one strip.
          "relative px-3 py-2 text-[0.9rem] font-medium rounded-md after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-accent after:transition-transform after:duration-200",
      "transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      mobile
        ? active
          ? "bg-accent/10 text-accent"
          : "text-foreground/80 hover:bg-accent/10 hover:text-accent"
        : active
          ? "text-accent after:scale-x-100"
          : "text-foreground/75 hover:text-foreground after:scale-x-0 hover:after:scale-x-100 hover:after:bg-accent/40",
    ].join(" ");

  return (
    // The hero is light, so the bar stays light-on-light throughout —
    // scrolling only adds the separating shadow and border.
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/80 bg-background/90 shadow-[0_1px_12px_-4px_hsl(var(--foreground)/0.12)] backdrop-blur-xl"
          : "border-b border-transparent bg-background/70 backdrop-blur-md"
      }`}
    >
      <nav aria-label="Main" className="container mx-auto flex h-18 items-center justify-between py-3">
        <Link
          href="/"
          className="group flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label="MudhoTech Solutions — home"
        >
          <Image
            src="/images/mudhotech-logo.png"
            alt="MudhoTech Solutions"
            width={271}
            height={247}
            priority
            // The logo artwork is navy; it needs inverting to stay legible
            // against the dark-theme surface.
            className="h-11 w-auto transition-transform duration-300 group-hover:scale-105 dark:brightness-0 dark:invert"
          />
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const active = isCurrent(pathname, link.path);
            return (
              <Link
                key={link.path}
                href={link.path}
                aria-current={active ? "page" : undefined}
                className={linkClass(active)}
              >
                {link.name}
              </Link>
            );
          })}
          {isAdmin && (
            <Link
              href="/admin"
              aria-current={isCurrent(pathname, "/admin") ? "page" : undefined}
              className={`${linkClass(isCurrent(pathname, "/admin"))} inline-flex items-center gap-1.5`}
            >
              <Shield className="h-3.5 w-3.5" />
              Admin
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            {/* The label states the destination, not the current state — a
                button announced as "Dark" gives no clue what pressing it does.
                Driven by CSS rather than `resolvedTheme`, which is undefined
                during SSR: an aria-label computed from it renders one value on
                the server and the other on the client, which is a hydration
                mismatch. next-themes sets the `dark` class before hydration,
                so these resolve correctly on the very first paint. */}
            <span className="sr-only dark:hidden">Switch to dark theme</span>
            <span className="sr-only hidden dark:inline">Switch to light theme</span>
          </Button>

          {/* asChild: a <button> inside an <a> is two nested interactive
              elements, announced twice and tabbed to once. */}
          <Button asChild variant="accent" size="sm" className="ml-1 hidden px-5 lg:inline-flex">
            <Link href="/quote">Get a Quote</Link>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-80 max-w-[85vw] flex-col overflow-y-auto">
              {/* Radix requires a title on every dialog surface; without one
                  the sheet opens as an unnamed dialog to a screen reader. */}
              <SheetTitle className="sr-only">Site menu</SheetTitle>
              <Image
                src="/images/mudhotech-logo.png"
                alt=""
                width={271}
                height={247}
                className="h-10 w-auto self-start dark:brightness-0 dark:invert"
              />
              <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
                {navLinks.map((link) => {
                  const active = isCurrent(pathname, link.path);
                  return (
                    <Link
                      key={link.path}
                      href={link.path}
                      aria-current={active ? "page" : undefined}
                      className={linkClass(active, true)}
                    >
                      {link.name}
                    </Link>
                  );
                })}
                {isAdmin && (
                  <Link
                    href="/admin"
                    aria-current={isCurrent(pathname, "/admin") ? "page" : undefined}
                    className={`${linkClass(isCurrent(pathname, "/admin"), true)} inline-flex items-center gap-2`}
                  >
                    <Shield className="h-4 w-4" />
                    Admin Dashboard
                  </Link>
                )}
                <Button asChild variant="accent" className="mt-4 w-full">
                  <Link href="/quote">Get a Quote</Link>
                </Button>
              </nav>
              <div className="mt-auto space-y-1 border-t border-border pt-5 text-sm">
                <a
                  href={telHref()}
                  className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-foreground/80 hover:bg-accent/10 hover:text-accent"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {company.contact.phone}
                </a>
                <a
                  href={whatsappUrl(WHATSAPP_GREETING)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-foreground/80 hover:bg-accent/10 hover:text-accent"
                >
                  <WhatsAppIcon className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                  WhatsApp {company.contact.whatsapp}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
