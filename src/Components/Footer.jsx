import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const socialIcons = [
    {
      icon: FaFacebookF,
      link: "https://facebook.com",
    },
    {
      icon: FaInstagram,
      link: "https://instagram.com",
    },
    {
      icon: FaTwitter,
      link: "https://twitter.com",
    },
    {
      icon: FaYoutube,
      link: "https://youtube.com",
    },
  ];

  return (
    <footer className="bg-[#f9fff9] border-t border-gray-200">
      <div className="container-max px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-extrabold text-2xl tracking-tight"
            >
              <span className="w-8 h-8 rounded bg-green-500 text-white flex items-center justify-center text-2xl font-bold shadow-sm">
                F
              </span>

              <span className="text-black leading-none">OODI</span>
            </Link>

            <p className="mt-5 text-gray-500 leading-7 text-sm md:text-base">
              Fresh meals, premium quality ingredients and lightning-fast
              delivery for your happy cravings.
            </p>

            <div className="flex items-center gap-3 mt-6">
              {socialIcons.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-green-100 text-green-500 flex items-center justify-center hover:bg-green-500 hover:text-white transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900">Quick Links</h3>

            <ul className="mt-5 space-y-3 text-gray-500">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/menu">Menu</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900">Categories</h3>

            <ul className="mt-5 space-y-3 text-gray-500">
              <li>Main Dish</li>
              <li>Breakfast</li>
              <li>Dessert</li>
              <li>Drinks</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900">Contact Us</h3>

            <ul className="mt-5 space-y-4 text-gray-500">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-green-500" />
                +91 98765 43210
              </li>

              <li className="flex items-center gap-3">
                <Mail size={18} className="text-green-500" />
                support@foodi.com
              </li>

              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-green-500" />
                Bhopal, India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 text-center md:text-left">
            Copyright © {new Date().getFullYear()} Dscode | All rights reserved
          </p>

          <div className="flex items-center gap-5 text-sm text-gray-500">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
