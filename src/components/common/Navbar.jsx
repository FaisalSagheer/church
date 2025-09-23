"use client";
import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Footprints,
  ShoppingCart,
  HeartHandshake,
  Church,
} from "lucide-react";
import { navItems } from "@/constant";
import { Button } from "../ui/button";
import Link from "next/link";
import DonationModal from "../Donation";
import PrayerRequestModal from "../PrayerRequestModal";

const Navbar = () => {
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [isPrayerModalOpen, setIsPrayerModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  //   const [activeSection, setActiveSection] = useState("hero");
  //   useEffect(() => {
  //     const handleScroll = () => {
  //       const sections = ["hero", "shop", "designer", "video", "contact"];
  //       const scrollPosition = window.scrollY + 100;

  //       for (const section of sections) {
  //         const element = document.getElementById(section);
  //         if (element) {
  //           const { offsetTop, offsetHeight } = element;
  //           if (
  //             scrollPosition >= offsetTop &&
  //             scrollPosition < offsetTop + offsetHeight
  //           ) {
  //             setActiveSection(section);
  //             break;
  //           }
  //         }
  //       }
  //     };

  //     window.addEventListener("scroll", handleScroll);
  //     return () => window.removeEventListener("scroll", handleScroll);
  //   }, []);
  //   const scrollToSection = (href) => {
  //     const element = document.getElementById(href.substring(1));
  //     if (element) {
  //       element.scrollIntoView({ behavior: "smooth" });
  //     }
  //     setIsMenuOpen(false);
  //   };
  return (
    <nav className="font-sans text-lg border-gray-100 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-2">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <div className="flex items-center space-x-2">
              <Church className="h-8 w-8 text-white" />
              <span className="text-2xl font-semibold text-white font-sans">
                Church
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center">
            <div className="mr-6 text-lg flex items-baseline space-x-8 list-none">
              {navItems.map((item, index) => (
                <li
                  key={index}
                  //   onClick={() => scrollToSection(item.href)}
                  //   className={`px-3 py-2 text-lg font-medium transition-colors ${
                  //     activeSection === item.href.substring(1)
                  //       ? "text-white border-b-2 border-white"
                  //       : "text-[#efe8e8] hover:text-[#F7F7F7]"
                  //   }`}
                >
                  <Link href={item.href}>{item.name}</Link>
                </li>
              ))}
            </div>
            <div className="flex gap-x-3">
              <Button
                variant="ghost"
                size="lg"
                className="px-4 py-2"
                onClick={() => {
                  setIsDonationModalOpen(true);
                }}
              >
                <HeartHandshake size={130} className="mr-2" />
                Donate
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="px-4 py-2"
                onClick={() => {
                  setIsPrayerModalOpen(true);
                }}
              >
                <HeartHandshake size={130} className="mr-2" />
                Prayer
              </Button>
            </div>
          </div>
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pb-18 space-y-1 h-screen flex flex-col justify-center items-center">
            {navItems.map((item) => (
              <a
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="block px-3 py-8 text-2xl font-medium text-slate-600 hover:text-slate-900 w-full text-center"
              >
                {item.name}
              </a>
            ))}
          </div>
          <Button>Donate</Button>
        </div>
      )}
      <DonationModal
        open={isDonationModalOpen}
        onOpenChange={setIsDonationModalOpen}
      />
      <PrayerRequestModal
        open={isPrayerModalOpen}
        onOpenChange={setIsPrayerModalOpen}
      />
    </nav>
  );
};

export default Navbar;
