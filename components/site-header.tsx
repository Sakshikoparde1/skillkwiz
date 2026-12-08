"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      <nav className="w-full md:w-4/5 lg:w-3/5 xl:w-1/2 mx-auto bg-white rounded-b-3xl shadow-lg">
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-between px-8 py-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo-full.png"
              alt="SkillKwiz Logo"
              width={200}
              height={80}
              className="h-16 w-auto object-contain"
              priority
            />
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className={`text-base font-medium transition-colors ${
                pathname === "/" ? "text-[#5B3A8F]" : "text-gray-700 hover:text-[#5B3A8F]"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`text-base font-medium transition-colors ${
                pathname === "/about" ? "text-[#5B3A8F]" : "text-gray-700 hover:text-[#5B3A8F]"
              }`}
            >
              About Us
            </Link>
            <Link
              href="/services"
              className={`text-base font-medium transition-colors ${
                pathname === "/services" ? "text-[#5B3A8F]" : "text-gray-700 hover:text-[#5B3A8F]"
              }`}
            >
              Services
            </Link>
            <Link
              href="/blog"
              className={`text-base font-medium transition-colors ${
                pathname === "/blog" ? "text-[#5B3A8F]" : "text-gray-700 hover:text-[#5B3A8F]"
              }`}
            >
              Blog
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <div className="flex items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/logo-full.png"
                alt="SkillKwiz Logo"
                width={150}
                height={60}
                className="h-12 w-auto object-contain"
                priority
              />
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="px-6 pb-4 space-y-2">
              <Link
                href="/"
                className={`block py-2 text-base font-medium ${
                  pathname === "/" ? "text-[#5B3A8F]" : "text-gray-700"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`block py-2 text-base font-medium ${
                  pathname === "/about" ? "text-[#5B3A8F]" : "text-gray-700"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/services"
                className={`block py-2 text-base font-medium ${
                  pathname === "/services" ? "text-[#5B3A8F]" : "text-gray-700"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/blog"
                className={`block py-2 text-base font-medium ${
                  pathname === "/blog" ? "text-[#5B3A8F]" : "text-gray-700"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}
