"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Phone } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/", dropdown: false },
  { name: "Services", href: "#", dropdown: true },
  { name: "Industries", href: "#", dropdown: true },
  { name: "Case Studies", href: "#" },
  { name: "Blogs", href: "#" },
  { name: "About Us", href: "#" },
  { name: "Contact", href: "#" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 pt-5">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between rounded-3xl border border-white/40 bg-white/90 px-8 shadow-xl backdrop-blur-md">

        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo/logo.svg"
            alt="EDigital Interactive"
            width={190}
            height={55}
            priority
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-9">

          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-1 text-[15px] font-medium transition
              ${
                item.name === "Home"
                  ? "text-[#ff5a36]"
                  : "text-slate-700 hover:text-[#ff5a36]"
              }`}
            >
              {item.name}

              {item.dropdown && (
                <ChevronDown size={15} strokeWidth={2.5} />
              )}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <button className="hidden lg:flex items-center gap-3 rounded-full bg-[#ff5a36] px-7 py-3 font-semibold text-white transition hover:scale-105 hover:bg-[#f14f2b]">
          Let's Talk
          <Phone size={18} />
        </button>

      </div>
    </header>
  );
}