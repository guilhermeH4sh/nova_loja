"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 0) {
        setIsScrolled(false);
        setIsVisible(true);
        return;
      }

      setIsScrolled(true);

      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        } ${
          isScrolled
            ? "shadow-sm bg-white/95 backdrop-blur-md py-4"
            : "bg-surface py-5"
        }`}
      >
        <div className="max-w-container-max mx-auto px-margin-desktop flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            className="font-headline-md text-headline-md font-bold tracking-tighter text-primary select-none"
          >
            NOVA
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex gap-10">
            <Link
              href="/products"
              className="font-label-caps text-label-caps text-primary hover:opacity-60 transition-opacity"
            >
              New In
            </Link>
            <Link
              href="/products?category=Outerwear"
              className="font-label-caps text-label-caps text-on-surface-variant hover:opacity-60 transition-opacity"
            >
              Collections
            </Link>
            <Link
              href="/#journal"
              className="font-label-caps text-label-caps text-on-surface-variant hover:opacity-60 transition-opacity"
            >
              Journal
            </Link>
            <Link
              href="/#philosophy"
              className="font-label-caps text-label-caps text-on-surface-variant hover:opacity-60 transition-opacity"
            >
              Sustainability
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-6">
            <span
              className="material-symbols-outlined text-primary cursor-pointer hover:opacity-60 transition-opacity"
              title="Search"
            >
              search
            </span>
            <span
              className="material-symbols-outlined text-primary cursor-pointer hover:opacity-60 transition-opacity"
              title="Account"
            >
              account_circle
            </span>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-1 hover:opacity-60 transition-opacity flex items-center"
              title="Cart"
            >
              <span className="material-symbols-outlined text-primary">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary-container text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      <CartDrawer />
    </>
  );
}
