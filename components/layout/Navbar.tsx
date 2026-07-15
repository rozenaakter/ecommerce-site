"use client";

import * as React from "react";
import { useScroll } from "@/hooks/use-scroll";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Menu, ShoppingCart, Search } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const cartCount = 3; // পরে Zustand cart store থেকে আসবে
  const scrolled = useScroll();

  const [searchOpen, setSearchOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) router.push(`/products?search=${query.trim()}`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        searchOpen
          ? "border-b bg-background shadow-sm"
          :scrolled? "border-b bg-background/60 backdrop:blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex h-9 items-center gap-2">
          <span className="text-xl font-bold leading-none tracking-tight">
            Shop<span className="text-primary">Sphere</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          <form onSubmit={handleSearch} className="hidden sm:flex items-center">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onBlur={() => !query && setSearchOpen(false)}
              placeholder="Search..."
              autoFocus={searchOpen}
              className={`h-9 rounded-md border bg-background px-3 text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-ring ${
                searchOpen
                  ? "w-48 opacity-100"
                  : "w-0 border-transparent px-0 opacity-0"
              }`}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen((v) => !v)}
            >
              <Search className="h-4 w-4" />
            </Button>
          </form>

          <ThemeToggle />

          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-[10px] flex items-center justify-center">
                {cartCount}
              </Badge>
            )}
            <span className="sr-only">Cart</span>
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger
              className={buttonVariants({ variant: "ghost", size: "icon" }) + " md:hidden"}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-50 pl-6 bg-gray-200">
              <SheetTitle className="mb-6 text-left text-2xl">Menu</SheetTitle>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}