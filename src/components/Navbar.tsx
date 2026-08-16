"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["About", "/about"],
  ["Our Team", "/team"],
  ["Programs", "/programs"],
  ["Projects", "/projects"],
  ["Campaigns", "/campaigns"],
  ["News", "/news"],
  ["Gallery", "/gallery"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-green-100 bg-white/95 backdrop-blur-md">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo + Foundation Name */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
        >
          {/* Small Logo */}
          <div className="relative h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
            <Image
              src="/images/logo.jpeg"
              alt="True Life Community Care Foundation logo"
              fill
              priority
              sizes="56px"
              className="object-contain"
            />
          </div>

          {/* Foundation Text */}
          <div className="leading-tight">
            <div className="text-sm font-black tracking-tight text-green-950 sm:text-base">
              TRUE LIFE
            </div>

            <div className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-green-700 sm:text-[10px]">
              Community Care Foundation
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="group relative text-sm font-bold text-slate-700 transition-colors duration-300 hover:text-green-800"
            >
              {label}

              <span className="absolute -bottom-2 left-0 h-0.5 w-0 rounded-full bg-green-800 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          <Link
            href="/volunteer"
            className="text-sm font-bold text-green-800 transition-colors duration-300 hover:text-green-950"
          >
            Volunteer
          </Link>

          <Link
            href="/donate"
            className="btn-primary px-5 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Support Us
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-xl text-green-950 transition-all duration-300 hover:bg-green-50 lg:hidden"
        >
          <span
            className={`transition-transform duration-300 ${
              open ? "rotate-90" : "rotate-0"
            }`}
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-green-100 bg-white transition-all duration-300 lg:hidden ${
          open
            ? "max-h-[500px] opacity-100"
            : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav className="container flex flex-col gap-1 py-4">
          {links.map(([label, href], index) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between rounded-xl px-4 py-3.5 font-bold text-slate-700 transition-all duration-300 hover:bg-green-50 hover:pl-6 hover:text-green-800"
              style={{
                transitionDelay: open ? `${index * 40}ms` : "0ms",
              }}
            >
              <span>{label}</span>

              <span className="translate-x-[-5px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                →
              </span>
            </Link>
          ))}

          <Link
            href="/volunteer"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-xl px-4 py-3.5 font-bold text-green-800 transition-all duration-300 hover:bg-green-50"
          >
            Volunteer
          </Link>

          <Link
            href="/donate"
            onClick={() => setOpen(false)}
            className="btn-primary mt-2 justify-center"
          >
            Support Us
          </Link>
        </nav>
      </div>
    </header>
  );
}