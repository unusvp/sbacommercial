"use client";
import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Calculator, ChevronDown, Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetTrigger, SheetContent, SheetClose } from "@/components/ui/sheet";
import { navigation } from "@/lib/data/site";
import { Separator } from "@/components/ui/separator";

const menus: { label: string; items: { name: string; href: string }[] }[] = [
  { label: "Loan Programs", items: navigation.programs },
  { label: "Business Loans", items: navigation.businessLoans },
  { label: "Real Estate", items: navigation.realEstate },
  { label: "Resources", items: navigation.resources },
];

export function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-rule bg-parchment/95 backdrop-blur supports-[backdrop-filter]:bg-parchment/90"
    >
      <div className="hidden items-center justify-between border-b border-rule/70 bg-ink px-4 py-1.5 text-xs text-parchment/80 lg:flex">
        <p className="font-mono-num tracking-wide">
          LEDGER · $150K&nbsp;–&nbsp;$200M+ FINANCING · 30+ YEARS COMMERCIAL LENDING
        </p>
        <div className="flex items-center gap-4">
          <a href="tel:18005551234" className="flex items-center gap-1.5 hover:text-brass">
            <Phone className="h-3.5 w-3.5" /> (800) 555-1234
          </a>
          <Link href="/broker-center" className="hover:text-brass">
            Broker Center
          </Link>
        </div>
      </div>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col leading-none">
          <motion.span
            whileHover={{ x: 2 }}
            transition={{ duration: 0.2 }}
            className="font-display text-2xl font-semibold tracking-tight text-ink"
          >
            SBACommercialLoans<span className="text-brass">.com</span>
          </motion.span>
          <span className="mt-0.5 font-mono-num text-[10px] uppercase tracking-[0.2em] text-slate">
            Commercial &amp; SBA Financing
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {menus.map((menu) => (
            <DropdownMenu key={menu.label}>
              <DropdownMenuTrigger asChild>
                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-1 rounded-sm px-3 py-2 text-sm font-medium text-ink hover:text-brass-2 focus:outline-none"
                >
                  {menu.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </motion.button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                {menu.items.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href}>{item.name}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          <Link
            href="/calculators"
            className="flex items-center gap-1.5 rounded-sm px-3 py-2 text-sm font-medium text-ink hover:text-brass-2"
          >
            <Calculator className="h-3.5 w-3.5" /> Calculators
          </Link>
          <Link
            href="/about"
            className="rounded-sm px-3 py-2 text-sm font-medium text-ink hover:text-brass-2"
          >
            About
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="brass" size="sm" asChild>
            <Link href="/apply">Apply Online</Link>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="rounded-sm p-2 text-ink lg:hidden"
              aria-label="Open menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "open" : "closed"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="block"
                >
                  <Menu className="h-6 w-6" />
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </SheetTrigger>
          <SheetContent>
            <p className="font-display text-lg font-semibold text-ink">Menu</p>
            <Separator className="my-4" />
            <div className="flex flex-col gap-6">
              {menus.map((menu) => (
                <div key={menu.label}>
                  <p className="mb-2 font-mono-num text-xs uppercase tracking-widest text-brass-2">
                    {menu.label}
                  </p>
                  <div className="flex flex-col gap-2">
                    {menu.items.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <Link href={item.href} className="text-sm text-ink hover:text-brass-2">
                          {item.name}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </div>
              ))}
              <SheetClose asChild>
                <Link href="/calculators" className="flex items-center gap-1.5 text-sm font-medium text-ink">
                  <Calculator className="h-4 w-4" /> Calculators
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/about" className="text-sm font-medium text-ink">About</Link>
              </SheetClose>
              <Separator />
              <SheetClose asChild>
                <Button variant="brass" asChild>
                  <Link href="/apply">Apply Online</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}
