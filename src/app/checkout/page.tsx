"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);

  // Form states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  const estimatedTax = Math.round(cartTotal * 0.08 * 100) / 100;
  const grandTotal = cartTotal + estimatedTax;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !address || !city || !postalCode) {
      alert("Please fill in all shipping information.");
      return;
    }
    // Simulate successful checkout
    setIsOrdered(true);
    clearCart();
  };

  if (isOrdered) {
    return (
      <div className="min-h-screen bg-surface flex flex-col justify-center items-center px-6 py-12">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl text-center space-y-6 reveal">
          <div className="w-16 h-16 bg-secondary-container text-white rounded-full flex items-center justify-center mx-auto animate-bounce">
            <span className="material-symbols-outlined text-[32px]">check</span>
          </div>
          <h1 className="font-headline-lg text-[28px] text-primary font-bold tracking-tight">
            Order Confirmed
          </h1>
          <p className="font-body-md text-on-surface-variant leading-relaxed">
            Thank you for your order. We have sent a confirmation email with details and a tracking number to follow your delivery.
          </p>
          <div className="border-t border-outline/10 pt-6">
            <Link
              href="/products"
              className="inline-block w-full py-4 bg-primary text-white font-button text-button rounded-xl hover:bg-opacity-90 transition-all font-semibold"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header simplified */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-desktop py-4 max-w-container-max mx-auto bg-surface border-b border-outline/5">
        <Link href="/" className="font-headline-md text-headline-md font-bold tracking-tighter text-primary">
          NOVA
        </Link>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-on-surface-variant">lock</span>
          <span className="font-label-caps text-label-caps text-on-surface-variant font-bold tracking-wider">
            SECURE CHECKOUT
          </span>
        </div>
      </header>

      <main className="pt-32 pb-stack-xl px-margin-desktop max-w-container-max mx-auto min-h-screen">
        {cartItems.length === 0 ? (
          <div className="h-[60vh] flex flex-col justify-center items-center text-center max-w-md mx-auto space-y-6">
            <span className="material-symbols-outlined text-[64px] text-outline/30">shopping_bag</span>
            <h1 className="font-headline-lg text-[24px] font-bold">Your Bag is Empty</h1>
            <p className="font-body-md text-on-surface-variant">
              Please add some items to your bag before proceeding to checkout.
            </p>
            <Link
              href="/products"
              className="px-8 py-4 bg-primary text-white font-button text-button rounded-xl hover:bg-opacity-95 transition-all font-semibold"
            >
              Go to Products
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            {/* Left Column: Checkout Steps */}
            <div className="col-span-1 lg:col-span-8 flex flex-col gap-12">
              {/* Step 1: Shipping */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 border-b border-outline/10 pb-4">
                  <span className="w-8 h-8 rounded-full border border-primary flex items-center justify-center font-label-caps text-[12px] font-bold">
                    01
                  </span>
                  <h2 className="font-headline-md text-[20px] font-bold">Shipping Information</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-caps text-[11px] text-on-surface-variant font-bold">
                      FIRST NAME
                    </label>
                    <input
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all font-body-md"
                      placeholder="e.g. Julian"
                      type="text"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-caps text-[11px] text-on-surface-variant font-bold">
                      LAST NAME
                    </label>
                    <input
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all font-body-md"
                      placeholder="e.g. Vossen"
                      type="text"
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="font-label-caps text-[11px] text-on-surface-variant font-bold">
                      STREET ADDRESS
                    </label>
                    <input
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all font-body-md"
                      placeholder="123 Minimalist Way"
                      type="text"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-caps text-[11px] text-on-surface-variant font-bold">
                      CITY
                    </label>
                    <input
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all font-body-md"
                      placeholder="Berlin"
                      type="text"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-caps text-[11px] text-on-surface-variant font-bold">
                      POSTAL CODE
                    </label>
                    <input
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all font-body-md"
                      placeholder="10115"
                      type="text"
                    />
                  </div>
                </div>
              </section>

              {/* Step 2: Payment */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 border-b border-outline/10 pb-4">
                  <span className="w-8 h-8 rounded-full border border-primary flex items-center justify-center font-label-caps text-[12px] font-bold">
                    02
                  </span>
                  <h2 className="font-headline-md text-[20px] font-bold">Payment Method</h2>
                </div>
                <div className="space-y-4">
                  <div className="p-4 border border-primary rounded-xl flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">credit_card</span>
                      <span className="font-body-md font-medium">Credit or Debit Card</span>
                    </div>
                    <div className="w-4 h-4 rounded-full border-2 border-primary p-0.5">
                      <div className="w-full h-full bg-primary rounded-full"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 bg-surface-container-lowest p-6 rounded-xl border border-outline/5 shadow-xs">
                    <div className="col-span-2 flex flex-col gap-1.5">
                      <label className="font-label-caps text-[11px] text-on-surface-variant font-bold">
                        CARD NUMBER
                      </label>
                      <input
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all font-body-md"
                        placeholder="0000 0000 0000 0000"
                        type="text"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-caps text-[11px] text-on-surface-variant font-bold">
                        EXPIRY DATE
                      </label>
                      <input
                        required
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all font-body-md"
                        placeholder="MM / YY"
                        type="text"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-label-caps text-[11px] text-on-surface-variant font-bold">
                        CVC
                      </label>
                      <input
                        required
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value)}
                        className="bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-primary focus:outline-none transition-all font-body-md"
                        placeholder="123"
                        type="text"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Step 3: Review */}
              <section className="space-y-4">
                <div className="flex items-center gap-3 border-b border-outline/10 pb-4">
                  <span className="w-8 h-8 rounded-full border border-outline/40 flex items-center justify-center font-label-caps text-[12px] font-bold text-on-surface-variant">
                    03
                  </span>
                  <h2 className="font-headline-md text-[20px] font-bold text-on-surface-variant">
                    Review & Confirmation
                  </h2>
                </div>
                <p className="text-on-surface-variant font-body-md leading-relaxed text-[14px]">
                  Please verify your shipping and billing details before completing your order. By clicking &quot;Place Order,&quot; you agree to NOVA&apos;s terms and conditions.
                </p>
              </section>
            </div>

            {/* Right Column: Order Summary */}
            <aside className="col-span-1 lg:col-span-4 mt-8 lg:mt-0">
              <div className="sticky top-28 bg-surface-container-lowest p-6 rounded-2xl border border-outline/10 shadow-md space-y-6">
                <h3 className="font-headline-md text-[20px] font-bold border-b border-outline/5 pb-4">
                  Order Summary
                </h3>

                {/* Items */}
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 no-scrollbar">
                  {cartItems.map((item) => (
                    <div key={`${item.id}-${item.color}-${item.size}`} className="flex gap-3">
                      <div className="w-16 aspect-[3/4] bg-surface-container rounded-lg overflow-hidden flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <h4 className="font-body-md text-[14px] font-medium leading-tight text-primary">
                            {item.name}
                          </h4>
                          <p className="font-label-caps text-[9px] text-on-surface-variant mt-1">
                            {item.color} / SIZE {item.size}
                          </p>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="font-body-md text-[13px] text-on-surface-variant">
                            Qty: {item.quantity}
                          </span>
                          <span className="font-body-md text-[14px] font-semibold">
                            ${item.price}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Calculation breakdown */}
                <div className="border-t border-outline/5 pt-4 space-y-3 font-body-md">
                  <div className="flex justify-between text-[15px] text-on-surface-variant">
                    <span>Subtotal</span>
                    <span>${cartTotal}.00</span>
                  </div>
                  <div className="flex justify-between text-[15px] text-on-surface-variant">
                    <span>Shipping</span>
                    <span className="text-secondary font-bold">Free</span>
                  </div>
                  <div className="flex justify-between text-[15px] text-on-surface-variant">
                    <span>Estimated Tax</span>
                    <span>${estimatedTax}</span>
                  </div>
                  <div className="flex justify-between text-[18px] font-bold pt-3 border-t border-outline/5">
                    <span>Total</span>
                    <span>${grandTotal}</span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="relative flex items-center">
                  <input
                    className="w-full bg-surface-container-low border-none rounded-xl p-4 font-label-caps text-[11px] focus:ring-1 focus:ring-primary focus:outline-none"
                    placeholder="PROMO CODE"
                    type="text"
                  />
                  <button
                    type="button"
                    className="absolute right-4 font-label-caps text-[11px] text-primary hover:opacity-60 transition-opacity font-bold"
                  >
                    APPLY
                  </button>
                </div>

                {/* Checkout CTA */}
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-5 rounded-xl font-button text-button uppercase tracking-widest hover:bg-opacity-95 transition-all flex items-center justify-center gap-2 group font-semibold cursor-pointer shadow-md"
                >
                  PLACE ORDER
                  <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </button>

                <p className="text-center font-label-caps text-[10px] text-on-surface-variant font-medium">
                  Free express shipping and 30-day returns on all orders.
                </p>
              </div>
            </aside>
          </form>
        )}
      </main>

      {/* Footer simplified */}
      <footer className="w-full py-8 px-margin-desktop bg-surface border-t border-outline/5 mt-auto">
        <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-label-caps text-[10px] tracking-widest text-on-surface-variant uppercase font-medium">
            © 2026 NOVA MINIMALIST FASHION. ALL RIGHTS RESERVED.
          </span>
          <div className="flex gap-6">
            <a href="#" className="font-label-caps text-[10px] text-on-surface-variant hover:text-primary transition-colors font-medium">
              HELP
            </a>
            <a href="#" className="font-label-caps text-[10px] text-on-surface-variant hover:text-primary transition-colors font-medium">
              RETURNS
            </a>
            <a href="#" className="font-label-caps text-[10px] text-on-surface-variant hover:text-primary transition-colors font-medium">
              PRIVACY
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
