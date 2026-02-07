"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { name: "Services", href: "/services" },
  { name: "Filming Guide", href: "/ethiopia-filming-guide" },
  { name: "Work", href: "/portfolio" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/80 backdrop-blur-md dark:bg-black/80 py-3 shadow-sm border-b border-zinc-200 dark:border-zinc-800"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto flex items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-tighter text-amber-500">
            SAWLA<span className="text-black dark:text-white">FILMS</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-amber-500",
                 isScrolled ? "text-foreground" : "text-white mix-blend-difference" 
                 // Simple hack for visibility on hero video, typically works well. 
                 // If not, we might need specific logic or hardcoded colors based on scroll.
                 // Actually, hero video is dark, so text-white is good. 
                 // But when scrolled, bg is white, so text-black needed.
              )}
            >
              {link.name}
            </Link>
          ))}
          <Button 
            variant={isScrolled ? "default" : "secondary"}
            className={cn(
                "font-semibold", 
                !isScrolled && "bg-amber-500 text-black hover:bg-amber-400 border-none"
            )}
            asChild
          >
              <Link href="#quote">Request a Quote</Link>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu className={isScrolled ? "text-black dark:text-white" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b p-6 md:hidden shadow-xl">
           <nav className="flex flex-col gap-4">
            {links.map((link) => (
                <Link
                key={link.name}
                href={link.href}
                className="text-lg font-medium hover:text-amber-500"
                onClick={() => setIsMobileMenuOpen(false)}
                >
                {link.name}
                </Link>
            ))}
             <Button className="w-full bg-amber-500 text-black hover:bg-amber-600" asChild>
                <Link href="#quote" onClick={() => setIsMobileMenuOpen(false)}>Request a Quote</Link>
             </Button>
           </nav>
        </div>
      )}
    </header>
  );
}
