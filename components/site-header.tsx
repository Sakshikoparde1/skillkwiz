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
      <nav className="w-full md:w-4/5 lg:w-3/5 xl:w-1/2 mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-lg">
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-between px-8 py-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="SkillKwiz Logo"
              width={45}
              height={45}
              className="h-11 w-auto object-contain"
              priority
            />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white tracking-wide">SkillKwiz</span>
              <span className="text-xs text-gray-200 -mt-1">How much do you know?</span>
            </div>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className={`text-base font-medium transition-colors ${
                pathname === "/" ? "text-[#f6c648]" : "text-white hover:text-[#f6c648]"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`text-base font-medium transition-colors ${
                pathname === "/about" ? "text-[#f6c648]" : "text-white hover:text-[#f6c648]"
              }`}
            >
              About Us
            </Link>
            <Link
              href="/services"
              className={`text-base font-medium transition-colors ${
                pathname === "/services" ? "text-[#f6c648]" : "text-white hover:text-[#f6c648]"
              }`}
            >
              Services
            </Link>
            <Link
              href="/blog"
              className={`text-base font-medium transition-colors ${
                pathname === "/blog" ? "text-[#f6c648]" : "text-white hover:text-[#f6c648]"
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
                src="/images/logo.png"
                alt="SkillKwiz Logo"
                width={35}
                height={35}
                className="h-9 w-auto object-contain"
                priority
              />
              <span className="text-xl font-bold text-white tracking-wide">SkillKwiz</span>
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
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
                  pathname === "/" ? "text-[#f6c648]" : "text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`block py-2 text-base font-medium ${
                  pathname === "/about" ? "text-[#f6c648]" : "text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/services"
                className={`block py-2 text-base font-medium ${
                  pathname === "/services" ? "text-[#f6c648]" : "text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/blog"
                className={`block py-2 text-base font-medium ${
                  pathname === "/blog" ? "text-[#f6c648]" : "text-white"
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
