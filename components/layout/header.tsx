"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, CURRENCIES, type CurrencyCode } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [currency, setCurrency] = React.useState<CurrencyCode>("INR");
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-lg shadow-md"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-light">
                <span className="text-xl font-bold text-white">Z</span>
              </div>
              <span className="text-2xl font-bold gradient-text">ZenMail</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            <DropdownMenu title="Solutions" items={NAV_LINKS.SOLUTIONS} />
            <DropdownMenu title="Tools" items={NAV_LINKS.TOOLS} />
            <DropdownMenu title="Company" items={NAV_LINKS.COMPANY} />

            {/* Currency Selector */}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="rounded-lg border border-border bg-white px-3 py-2 text-sm font-medium text-text-dark focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {Object.entries(CURRENCIES).map(([code, { symbol, name }]) => (
                <option key={code} value={code}>
                  {symbol} {code}
                </option>
              ))}
            </select>

            <Link href="/auth/login">
              <Button variant="ghost" size="sm">
                Login
              </Button>
            </Link>
            <Link href="/checkout">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-text-dark hover:bg-background-gray focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="space-y-1 pb-4 pt-2">
              <MobileMenuSection title="Solutions" items={NAV_LINKS.SOLUTIONS} />
              <MobileMenuSection title="Tools" items={NAV_LINKS.TOOLS} />
              <MobileMenuSection title="Company" items={NAV_LINKS.COMPANY} />

              <div className="border-t border-border pt-4 mt-4">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm font-medium text-text-dark focus:outline-none focus:ring-2 focus:ring-primary mb-3"
                >
                  {Object.entries(CURRENCIES).map(([code, { symbol, name }]) => (
                    <option key={code} value={code}>
                      {symbol} {code}
                    </option>
                  ))}
                </select>

                <div className="space-y-2">
                  <Link href="/auth/login" className="block">
                    <Button variant="outline" size="sm" className="w-full">
                      Login
                    </Button>
                  </Link>
                  <Link href="/checkout" className="block">
                    <Button size="sm" className="w-full">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

// Dropdown Menu Component
function DropdownMenu({ title, items }: { title: string; items: readonly { name: string; href: string }[] }) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button
        className="flex items-center space-x-1 text-sm font-medium text-text-dark hover:text-primary transition-colors"
      >
        <span>{title}</span>
        <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-56 rounded-lg bg-white shadow-xl border border-border py-2 animate-in fade-in slide-in-from-top-2 duration-200">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-2 text-sm text-text-dark hover:bg-background-gray hover:text-primary transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

// Mobile Menu Section
function MobileMenuSection({ title, items }: { title: string; items: readonly { name: string; href: string }[] }) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="border-b border-border pb-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-3 py-2 text-base font-medium text-text-dark hover:bg-background-gray rounded-lg"
      >
        <span>{title}</span>
        <ChevronDown className={cn("h-5 w-5 transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div className="mt-1 space-y-1 pl-4">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-3 py-2 text-sm text-text-gray hover:text-primary hover:bg-background-gray rounded-lg transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
