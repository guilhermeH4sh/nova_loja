"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartTotal,
    cartCount,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-surface flex flex-col shadow-xl">
          {/* Header */}
          <div className="px-6 py-6 border-b border-outline/10 flex justify-between items-center">
            <h2 className="font-headline-md text-headline-md font-bold tracking-tight text-primary">
              Shopping Bag ({cartCount})
            </h2>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 hover:opacity-60 transition-opacity"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
          </div>

          {/* Cart Items list */}
          <div className="flex-1 py-6 overflow-y-auto px-6 space-y-6 no-scrollbar">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center text-center">
                <span className="material-symbols-outlined text-[48px] text-outline/40 mb-4">
                  shopping_bag
                </span>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                  Your bag is currently empty.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-8 py-3 bg-primary text-white font-button text-button rounded-xl hover:bg-opacity-90 transition-all duration-300"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.color}-${item.size}`}
                  className="flex gap-4 pb-6 border-b border-outline/5 last:border-0"
                >
                  <div className="w-24 aspect-[3/4] bg-surface-container-low rounded-lg overflow-hidden flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-headline-md text-[16px] text-primary leading-tight font-medium">
                          {item.name}
                        </h3>
                        <p className="font-body-md text-[15px] font-semibold">
                          ${item.price}
                        </p>
                      </div>
                      <p className="font-body-md text-[13px] text-on-surface-variant mt-1">
                        {item.color} / Size {item.size}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center border border-outline/20 rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.color, item.size, item.quantity - 1)
                          }
                          className="px-2 py-1 text-on-surface-variant hover:text-primary transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px] font-semibold">remove</span>
                        </button>
                        <span className="px-3 font-body-md text-[14px]">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.color, item.size, item.quantity + 1)
                          }
                          className="px-2 py-1 text-on-surface-variant hover:text-primary transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px] font-semibold">add</span>
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id, item.color, item.size)}
                        className="text-[12px] font-label-caps text-error hover:opacity-60 transition-opacity"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer summary */}
          {cartItems.length > 0 && (
            <div className="border-t border-outline/10 px-6 py-6 space-y-4">
              <div className="flex justify-between items-center font-body-lg text-body-lg">
                <span className="font-medium text-on-surface-variant">Subtotal</span>
                <span className="font-bold text-primary">${cartTotal}</span>
              </div>
              <p className="font-body-md text-[13px] text-on-surface-variant">
                Shipping and taxes calculated at checkout.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full text-center py-4 bg-secondary-container text-white font-button text-button rounded-xl hover:bg-opacity-90 transition-all duration-300 font-bold block"
                >
                  Proceed to Checkout
                </Link>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-full text-center py-3 bg-transparent text-primary font-button text-button rounded-xl border border-primary/20 hover:border-primary/40 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
