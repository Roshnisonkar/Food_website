"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ShoppingCart,
  Search,
  ChevronDown,
} from "lucide-react";
import { FiPhoneCall } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/#home" },
    { name: "Menu", href: "/#menu" },
    { name: "Services", href: "/#services" },
    { name: "Offers", href: "/#offers" },
  ];

  return (
    <header className="w-full bg-white sticky top-0 z-50 ">
      <nav className="container-max px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link
          href="#"
          className="inline-flex items-center gap-1 font-extrabold text-2xl tracking-tight"
        >
          <span className="w-8 h-8 rounded bg-green-500 text-white flex items-center justify-center text-2xl font-bold">
            F
          </span>
          <span className="text-black">OODI</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8 text-gray-700 font-medium">
          {navLinks.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1 hover:text-green-500 transition"
              >
                {item.name}
                {(item.name === "Menu" || item.name === "Services") && (
                  <ChevronDown className="w-4 h-4 text-green-500" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <button className="w-11 h-11  text-gray-700 rounded-full bg-gray-100 flex items-center justify-center">
            <Search className="w-5 h-5" />
          </button>

          <button className="relative w-11 h-11  text-gray-700 rounded-full bg-gray-100 flex items-center justify-center">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-green-500 text-white text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center">
              8
            </span>
          </button>

          <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full font-medium transition">
            <FiPhoneCall size={18} />
            Contact
          </button>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="lg:hidden w-11 h-11 rounded-full bg-green-500 text-white flex items-center justify-center"
        >
          <Menu className="w-5 h-5" />
        </button>
      </nav>

      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 lg:hidden ${
          open
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      ></div>

      <div
        className={`fixed inset-y-0 left-0 h-full w-full max-w-[280px] bg-white z-50 shadow-xl transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 h-20 border-b">
           <Link
          href="#"
          className="inline-flex items-center gap-1 font-extrabold text-2xl tracking-tight"
        >
          <span className="w-8 h-8 rounded bg-green-500 text-white flex items-center justify-center text-2xl font-bold shadow-sm">
            F
          </span>

          <span className="text-black leading-none">OODI</span>
        </Link>

          <button
            onClick={() => setOpen(false)}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <X className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        <div className="px-5 py-6 space-y-4">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block text-gray-700 font-medium border-b pb-3 hover:text-green-500"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="px-5 mt-4 space-y-4">
          <button className="w-full h-12  text-gray-700 rounded-full bg-gray-100 flex items-center justify-center gap-2">
            <Search className="w-5 h-5" />
            Search
          </button>

          <button className="w-full h-12 rounded-full bg-green-500 text-white flex items-center justify-center gap-2">
            <FiPhoneCall size={18} />
            Contact
          </button>
        </div>
      </div>
    </header>
  );
}