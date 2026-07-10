"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products, Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function ProductDetailContent() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("id");
  const { addToCart } = useCart();

  // Find the product by ID or default to the first product
  const product =
    products.find((p) => p.id === productId) || products[0];

  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  // Accordion state
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    details: true,
    composition: false,
    shipping: false,
  });

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddToBag = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      color: selectedColor,
      size: selectedSize,
      image: product.images[0],
    });
  };

  return (
    <main className="pt-24 max-w-container-max mx-auto px-margin-desktop pb-stack-xl min-h-screen">
      {/* Breadcrumb */}
      <nav className="mb-stack-md flex items-center gap-2 text-on-surface-variant opacity-60 font-label-caps text-[10px] uppercase tracking-wider">
        <Link href="/">HOME</Link>
        <span>/</span>
        <Link href="/products">SHOP</Link>
        <span>/</span>
        <span className="text-on-surface opacity-100 font-bold">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Product Gallery (Left) */}
        <div className="col-span-1 lg:col-span-7 flex flex-col gap-4">
          <div className="aspect-[4/5] overflow-hidden bg-surface-container-low rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover transition-all duration-300"
              src={activeImage}
              alt={product.name}
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`aspect-[4/5] overflow-hidden bg-surface-container-low rounded-lg cursor-pointer transition-all border-2 ${
                    activeImage === img ? "border-primary" : "border-transparent"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover"
                    src={img}
                    alt={`${product.name} detail ${idx + 1}`}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Panel (Right - Sticky) */}
        <div className="col-span-1 lg:col-span-5 lg:sticky lg:top-24 pl-0 lg:pl-stack-md mt-8 lg:mt-0 space-y-8">
          <div>
            <p className="font-label-caps text-label-caps text-on-surface-variant mb-2 font-bold tracking-wider">
              {product.tag || "EDITORIAL EXCELLENCE"}
            </p>
            <h1 className="font-headline-lg text-[28px] md:text-headline-lg text-primary font-bold tracking-tight mb-2">
              {product.name}
            </h1>
            <p className="font-headline-md text-headline-md text-primary font-semibold">
              ${product.price}.00
            </p>
          </div>

          {/* Color Selection */}
          <div>
            <span className="font-label-caps text-label-caps block mb-3 font-bold tracking-wider">
              COLOR: {selectedColor.toUpperCase()}
            </span>
            <div className="flex gap-3">
              {product.colors.map((color) => {
                let colorHex = "#000000";
                if (color === "Charcoal") colorHex = "#444748";
                if (color === "Stone") colorHex = "#E5E2E1";
                if (color === "Black") colorHex = "#0B0B0B";
                if (color === "White") colorHex = "#FFFFFF";
                if (color === "Rust") colorHex = "#A04100";

                return (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full ring-2 ring-offset-2 transition-all ${
                      selectedColor === color ? "ring-primary" : "ring-transparent"
                    }`}
                    style={{
                      backgroundColor: colorHex,
                      border: color === "White" ? "1px solid #c4c7c7" : "none",
                    }}
                    title={color}
                  ></button>
                );
              })}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="font-label-caps text-label-caps font-bold tracking-wider">SIZE</span>
              <button className="text-[11px] underline hover:opacity-60 transition-opacity font-semibold">
                SIZE GUIDE
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`py-3 border rounded-lg font-button transition-all ${
                    selectedSize === sz
                      ? "border-primary bg-primary text-white font-bold"
                      : "border-outline-variant hover:border-primary text-primary"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <div className="space-y-4">
            <button
              onClick={handleAddToBag}
              className="w-full py-5 bg-secondary-container text-white font-button text-[16px] rounded-xl hover:opacity-95 transition-all active:scale-[0.98] font-bold shadow-md cursor-pointer"
            >
              ADD TO BAG
            </button>
            <div className="flex items-center justify-center gap-2 text-on-surface-variant font-label-caps text-[11px] opacity-75 font-semibold">
              <span className="material-symbols-outlined text-[16px]">local_shipping</span>
              COMPLIMENTARY EXPRESS SHIPPING ON ALL ORDERS
            </div>
          </div>

          {/* Accordion Sections */}
          <div className="border-t border-outline/10 pt-4 space-y-4">
            {/* Description Accordion */}
            <div className="border-b border-outline/10 pb-4">
              <button
                onClick={() => toggleAccordion("details")}
                className="w-full flex justify-between items-center py-2 font-label-caps text-label-caps font-bold text-left tracking-wider"
              >
                <span>DETAILS & DESCRIPTION</span>
                <span className="material-symbols-outlined">
                  {openAccordions.details ? "remove" : "add"}
                </span>
              </button>
              {openAccordions.details && (
                <p className="mt-2 text-body-md text-on-surface-variant leading-relaxed text-[15px]">
                  {product.description}
                </p>
              )}
            </div>

            {/* Composition Accordion */}
            <div className="border-b border-outline/10 pb-4">
              <button
                onClick={() => toggleAccordion("composition")}
                className="w-full flex justify-between items-center py-2 font-label-caps text-label-caps font-bold text-left tracking-wider"
              >
                <span>COMPOSITION & ORIGIN</span>
                <span className="material-symbols-outlined">
                  {openAccordions.composition ? "remove" : "add"}
                </span>
              </button>
              {openAccordions.composition && (
                <div className="mt-2 text-body-md text-on-surface-variant space-y-2 text-[15px]">
                  <p><strong>Fabric:</strong> {product.composition}</p>
                  <p><strong>Fit:</strong> {product.fit}</p>
                </div>
              )}
            </div>

            {/* Shipping Accordion */}
            <div className="pb-2">
              <button
                onClick={() => toggleAccordion("shipping")}
                className="w-full flex justify-between items-center py-2 font-label-caps text-label-caps font-bold text-left tracking-wider"
              >
                <span>SHIPPING & RETURNS</span>
                <span className="material-symbols-outlined">
                  {openAccordions.shipping ? "remove" : "add"}
                </span>
              </button>
              {openAccordions.shipping && (
                <p className="mt-2 text-body-md text-on-surface-variant leading-relaxed text-[15px]">
                  {product.shipping}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

// Fallback skeleton loader for Suspense
function ProductDetailSkeleton() {
  return (
    <div className="pt-24 max-w-container-max mx-auto px-margin-desktop pb-stack-xl min-h-screen flex items-center justify-center text-on-surface-variant">
      <span className="material-symbols-outlined animate-spin text-[32px] mr-2">sync</span>
      <p className="font-body-lg text-body-lg">Loading Product Details...</p>
    </div>
  );
}

// Helper wrapper to link inside the bundle
import Link from "next/link";

export default function ProductDetailPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductDetailContent />
      </Suspense>
      <Footer />
    </>
  );
}
