"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-low w-full py-stack-xl px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter max-w-container-max mx-auto mt-auto border-t border-outline/5">
      <div className="flex flex-col gap-6">
        <div className="font-headline-md text-headline-md font-bold text-primary">NOVA</div>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xs">
          Redefining the modern wardrobe through essential silhouettes and sustainable practices.
        </p>
        <div className="flex gap-4">
          <span className="material-symbols-outlined text-primary cursor-pointer hover:text-secondary transition-colors">
            face
          </span>
          <span className="material-symbols-outlined text-primary cursor-pointer hover:text-secondary transition-colors">
            camera
          </span>
          <span className="material-symbols-outlined text-primary cursor-pointer hover:text-secondary transition-colors">
            language
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h6 className="font-label-caps text-label-caps text-primary font-bold">SHOP</h6>
        <Link href="/products" className="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors">
          Shop All
        </Link>
        <Link href="/products" className="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors">
          New Arrivals
        </Link>
        <Link href="/products?category=Outerwear" className="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors">
          Outerwear
        </Link>
        <Link href="/products?category=Accessories" className="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors">
          Accessories
        </Link>
      </div>

      <div className="flex flex-col gap-4">
        <h6 className="font-label-caps text-label-caps text-primary font-bold">CLIENT CARE</h6>
        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors">
          Returns
        </a>
        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors">
          Privacy Policy
        </a>
        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors">
          Contact
        </a>
        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors">
          Size Guide
        </a>
      </div>

      <div className="flex flex-col gap-4">
        <h6 className="font-label-caps text-label-caps text-primary font-bold">VISIT</h6>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Flagship Store<br />
          24 Rue de Rivoli<br />
          Paris, France
        </p>
        <p className="font-body-md text-body-md text-on-surface-variant mt-4">
          © 2026 NOVA MINIMALIST FASHION. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
