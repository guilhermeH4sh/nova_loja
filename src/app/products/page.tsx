"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { products } from "@/lib/products";

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const colorParam = searchParams.get("color");

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSize, setSelectedSize] = useState<string>("All");
  const [selectedColor, setSelectedColor] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(600);
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});

  // Sync category and color from query parameters
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory("All");
    }
  }, [categoryParam]);

  useEffect(() => {
    if (colorParam) {
      setSelectedColor(colorParam);
    } else {
      setSelectedColor("All");
    }
  }, [colorParam]);

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchSize =
        selectedSize === "All" || product.sizes.includes(selectedSize);
      const matchColor =
        selectedColor === "All" || product.colors.includes(selectedColor);
      const matchPrice = product.price <= maxPrice;

      return matchCategory && matchSize && matchColor && matchPrice;
    });
  }, [selectedCategory, selectedSize, selectedColor, maxPrice]);

  return (
    <main className="pt-[88px] max-w-container-max mx-auto px-margin-desktop pb-stack-xl min-h-screen">
      {/* Category Header */}
      <header className="flex justify-between items-end mb-stack-lg pt-stack-md">
        <div>
          <nav className="flex gap-2 text-on-surface-variant font-label-caps text-[10px] mb-2 uppercase tracking-widest">
            <Link href="/">Home</Link> <span>/</span> <span className="text-primary font-semibold">New Arrivals</span>
          </nav>
          <h1 className="font-headline-lg text-[32px] md:text-headline-lg font-bold tracking-tight">The New Arrivals</h1>
        </div>
        <div className="font-label-caps text-label-caps text-on-surface-variant uppercase pb-2">
          {filteredProducts.length} Results
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-gutter items-start">
        {/* Sticky Sidebar Filters */}
        <aside className="w-full lg:w-64 lg:sticky lg:top-[108px] space-y-8 pr-0 lg:pr-4 flex-shrink-0">
          {/* Category Filter */}
          <section className="border-b border-surface-container pb-6">
            <h3 className="font-label-caps text-label-caps mb-4 uppercase font-bold tracking-wider">
              Category
            </h3>
            <ul className="space-y-3 font-body-md">
              {["All", "Outerwear", "Knitwear", "Tops", "Pants", "Dress", "Accessories"].map((cat) => {
                const count =
                  cat === "All"
                    ? products.length
                    : products.filter((p) => p.category === cat).length;
                return (
                  <li
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex justify-between items-center cursor-pointer transition-colors ${
                      selectedCategory === cat
                        ? "text-primary font-bold"
                        : "text-on-surface-variant hover:text-primary"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="text-[10px] opacity-40">({count})</span>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Size Filter */}
          <section className="border-b border-surface-container pb-6">
            <h3 className="font-label-caps text-label-caps mb-4 uppercase font-bold tracking-wider">
              Size
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedSize("All")}
                className={`px-3 py-2 border font-label-caps text-[11px] transition-all rounded-sm ${
                  selectedSize === "All"
                    ? "border-primary bg-primary text-white font-bold"
                    : "border-outline-variant hover:border-primary text-primary"
                }`}
              >
                All
              </button>
              {["XS", "S", "M", "L", "XL"].map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz === selectedSize ? "All" : sz)}
                  className={`w-10 h-10 border font-label-caps text-[11px] transition-all rounded-sm ${
                    selectedSize === sz
                      ? "border-primary bg-primary text-white font-bold"
                      : "border-outline-variant hover:border-primary text-primary"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </section>

          {/* Color Filter */}
          <section className="border-b border-surface-container pb-6">
            <h3 className="font-label-caps text-label-caps mb-4 uppercase font-bold tracking-wider">
              Color
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedColor("All")}
                className={`w-6 h-6 rounded-full border border-outline/30 flex items-center justify-center font-label-caps text-[9px] font-bold ${
                  selectedColor === "All" ? "ring-1 ring-offset-2 ring-primary" : ""
                }`}
                title="All Colors"
              >
                ALL
              </button>
              {[
                { name: "Black", hex: "#0B0B0B" },
                { name: "Stone", hex: "#E5E2E1" },
                { name: "Charcoal", hex: "#444748" },
                { name: "White", hex: "#FFFFFF" },
                { name: "Rust", hex: "#A04100" },
              ].map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name === selectedColor ? "All" : color.name)}
                  className={`w-6 h-6 rounded-full ring-1 ring-offset-2 transition-all ${
                    selectedColor === color.name ? "ring-primary" : "ring-transparent"
                  } hover:ring-outline-variant`}
                  style={{
                    backgroundColor: color.hex,
                    border: color.name === "White" ? "1px solid #c4c7c7" : "none",
                  }}
                  title={color.name}
                ></button>
              ))}
            </div>
          </section>

          {/* Price Filter */}
          <section className="pb-6">
            <h3 className="font-label-caps text-label-caps mb-4 uppercase font-bold tracking-wider">
              Price Range
            </h3>
            <div className="space-y-4">
              <input
                className="w-full h-1 bg-surface-container-highest appearance-none cursor-pointer accent-primary"
                type="range"
                min="100"
                max="600"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
              <div className="flex justify-between font-label-caps text-[11px] font-semibold text-on-surface-variant">
                <span>$100</span>
                <span className="text-primary font-bold">Max: ${maxPrice}</span>
                <span>$600</span>
              </div>
            </div>
          </section>
        </aside>

        {/* Product Grid */}
        <div className="flex-1 w-full">
          {filteredProducts.length === 0 ? (
            <div className="h-64 flex flex-col justify-center items-center text-center text-on-surface-variant">
              <span className="material-symbols-outlined text-[48px] opacity-40 mb-4">
                inventory_2
              </span>
              <p className="font-body-lg text-body-lg">
                No products match the selected filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedSize("All");
                  setSelectedColor("All");
                  setMaxPrice(600);
                }}
                className="mt-4 text-primary border-b border-primary font-label-caps text-label-caps tracking-wider pb-1 font-bold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-gutter gap-y-stack-lg">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="product-card group cursor-pointer relative"
                >
                  <Link href={`/product?id=${product.id}`} className="block">
                    <div className="relative overflow-hidden aspect-[3/4] bg-surface-container-low mb-4 rounded-xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                        src={product.images[0]}
                        alt={product.name}
                      />
                      <button
                        onClick={(e) => toggleWishlist(product.id, e)}
                        className="wishlist-btn absolute top-4 right-4 bg-white/85 backdrop-blur-xs p-2 rounded-full hover:bg-white transition-all shadow-xs z-10"
                      >
                        <span
                          className={`material-symbols-outlined text-[20px] flex items-center justify-center transition-all ${
                            wishlist[product.id]
                              ? "text-secondary-container fill-1 font-bold"
                              : "text-primary"
                          }`}
                          style={{
                            fontVariationSettings: wishlist[product.id]
                              ? "'FILL' 1, 'wght' 400"
                              : "'FILL' 0, 'wght' 300",
                          }}
                        >
                          favorite
                        </span>
                      </button>
                      {product.tag && (
                        <div className="absolute top-4 left-4 border border-primary bg-white px-2 py-1 font-label-caps text-[10px] tracking-widest text-primary font-bold">
                          {product.tag}
                        </div>
                      )}
                      <div className="absolute bottom-4 left-4 bg-primary text-white font-label-caps text-[10px] px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity font-semibold shadow-md">
                        QUICK ADD
                      </div>
                    </div>
                    <div>
                      <h3 className="font-body-md text-[15px] font-medium text-on-surface mb-1 group-hover:underline">
                        {product.name}
                      </h3>
                      <p className="font-label-caps text-label-caps text-on-surface-variant font-semibold">
                        ${product.price}.00
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}

          {/* Load More / Pagination */}
          {filteredProducts.length > 0 && (
            <div className="mt-stack-xl flex flex-col items-center gap-stack-md border-t border-outline/5 pt-8">
              <p className="font-label-caps text-[11px] text-on-surface-variant font-bold">
                Showing {filteredProducts.length} of {products.length} Products
              </p>
              <div className="w-48 h-[1px] bg-surface-container-highest relative">
                <div
                  className="absolute left-0 top-0 h-full bg-primary transition-all duration-500"
                  style={{ width: `${(filteredProducts.length / products.length) * 100}%` }}
                ></div>
              </div>
              <button className="px-10 py-4 border border-primary text-primary font-button hover:bg-primary hover:text-white transition-all duration-300 rounded-xl font-semibold">
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

// Fallback skeleton loader for Suspense
function ProductsSkeleton() {
  return (
    <div className="pt-24 max-w-container-max mx-auto px-margin-desktop pb-stack-xl min-h-screen flex items-center justify-center text-on-surface-variant">
      <span className="material-symbols-outlined animate-spin text-[32px] mr-2">sync</span>
      <p className="font-body-lg text-body-lg">Loading Products Catalog...</p>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<ProductsSkeleton />}>
        <ProductsContent />
      </Suspense>
      <Footer />
    </>
  );
}
