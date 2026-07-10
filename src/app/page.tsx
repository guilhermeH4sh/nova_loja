"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

// Mock products for home highlight
const highlightProducts = [
  {
    id: "structured-linen-blazer",
    name: "Structured Linen Blazer",
    color: "Ivory White",
    price: 340,
    tag: "NEW IN",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsLQ64KI2OWbwKkAy9Mq5a3t35NxjSAszHmroc1lR8EfwQSTXf-QlnyPwRGMMZ4BlkpEsygshmyuF6qN8qBCyKr0g-9z7degZNNC-MzqMra9atnZ9R5lySW1Slxi4gPVpM3WlAid6NtDjV7Q1gbKVkZZF2d4JK9hLDu3Wk43QTLM5jHrMANX1SsuHT2luHB_LvuQf5x0QxSpFRzYpn0m0vO1I3vwtJ_OgwQNcFijdd7jyolrYCMiob=s0",
  },
  {
    id: "wide-leg-tailored-trouser",
    name: "Wide-Leg Tailored Trouser",
    color: "Charcoal",
    price: 220,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTQMK55RQXYTuznOVeE7eURdHDP5ARSr6fF6RcNMCpyxqZ4QEO0oRH32pTmepoAO2_2uxfHdjoYsaYrjFZ7NV8E88EpZZvWM-br72JiO-9czqd_YruBB6yVI8s-A3RLlBATOitso2iQl6Sq1QnZ2AK4pJeaawyrL2-8rsaVyshWm2bKMosfzUhQdQp20I3A6t6LxrinCqArKEV-DYYztzOBlQE9cQ5jaPlvKqvrLswZUtF9NhPqoy_=s0",
  },
  {
    id: "raw-silk-bias-dress",
    name: "Raw Silk Bias Dress",
    color: "Midnight Black",
    price: 280,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC20EdZYQZki66ya2vVsMLh_uto4ER5ly3IG-2CKmG1pTq1ZKrOC4eHnpCJa5vbvdLEpvpIRjY1auASmTiXuBdXtQWUCRmnnmQyfAiY7Z3rRPkyn6i55TmwE40ivG7hqQvNazJ0zkyIBd4dJ4WG_-q7XF_mwzlkBDy3dkxZ1YGUn6_l_1zowoCLD3dDIfnqYuZhB2rcHegiFeU3dsDOwOQ9GqlLrHAAoBZRqyPqnbA5pCXWRsDneYC4=s0",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative w-full h-[80vh] md:h-[921px] overflow-hidden reveal">
          <div
            className="absolute inset-0 bg-cover bg-top"
            style={{
              backgroundImage:
                "url('/hero_bg.png')",
            }}
          ></div>
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10 flex flex-col justify-end h-full px-margin-desktop pb-stack-xl max-w-container-max mx-auto">
            <div className="max-w-2xl text-left">
              <span className="font-label-caps text-label-caps text-white mb-4 block tracking-widest font-semibold">
                SPRING / SUMMER 2026
              </span>
              <h1 className="font-display-xl text-[48px] md:text-display-xl text-white mb-8 leading-tight font-bold tracking-tight">
                THE ART OF REDUCTION.
              </h1>
              <Link
                href="/products"
                className="inline-block px-12 py-5 bg-white text-primary font-button text-button rounded-xl hover:bg-opacity-90 transition-all duration-300 transform hover:scale-[1.02] font-semibold"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </section>

        {/* SS26 Series: Product Grid */}
        <section className="px-margin-desktop py-stack-xl max-w-container-max mx-auto reveal reveal-delay-1">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-stack-lg gap-4">
            <div>
              <h2 className="font-headline-lg text-[32px] md:text-headline-lg text-primary font-bold tracking-tight">
                SS26 Series
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">
                Precision-cut essentials for the modern silhouette.
              </p>
            </div>
            <Link
              href="/products"
              className="font-label-caps text-label-caps text-primary border-b border-primary hover:opacity-60 transition-opacity font-bold pb-1"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {highlightProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product?id=${product.id}`}
                className="group cursor-pointer block"
              >
                <div className="aspect-[3/4] bg-surface-container-low overflow-hidden rounded-xl mb-stack-sm relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    src={product.image}
                    alt={product.name}
                  />
                  {product.tag && (
                    <span className="absolute top-4 left-4 bg-primary text-white font-label-caps text-[10px] px-2 py-1 rounded-sm tracking-wider font-semibold">
                      {product.tag}
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-start mt-4">
                  <div>
                    <h3 className="font-headline-md text-[18px] md:text-headline-md text-primary font-bold leading-tight group-hover:opacity-60 transition-opacity">
                      {product.name}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                      {product.color}
                    </p>
                  </div>
                  <p className="font-body-md text-body-md font-semibold text-primary">
                    ${product.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Philosophy Section */}
        <section id="philosophy" className="bg-primary py-stack-xl text-white reveal">
          <div className="px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
            <div className="space-y-6">
              <h2 className="font-display-xl text-[36px] md:text-display-xl mb-stack-md leading-tight font-bold tracking-tight">
                WE BELIEVE IN
                <br />
                <span className="text-secondary-container">LESS, BUT BETTER.</span>
              </h2>
              <p className="font-body-lg text-body-lg text-on-primary-container max-w-lg mb-stack-lg leading-relaxed text-gray-300">
                NOVA is founded on the principles of architectural clarity and sustainable longevity.
                We discard the noise of trends to focus on the essential—the cut, the fabric, and the wearer.
              </p>
              <div className="flex gap-12 pt-4">
                <div>
                  <div className="font-headline-md text-[32px] font-bold text-secondary-container mb-2">
                    100%
                  </div>
                  <div className="font-label-caps text-label-caps opacity-80 text-white font-semibold tracking-wider">
                    ORGANIC COTTON
                  </div>
                </div>
                <div>
                  <div className="font-headline-md text-[32px] font-bold text-secondary-container mb-2">
                    LOCAL
                  </div>
                  <div className="font-label-caps text-label-caps opacity-80 text-white font-semibold tracking-wider">
                    CRAFTSMANSHIP
                  </div>
                </div>
              </div>
            </div>
            <div className="relative mt-8 md:mt-0">
              <div className="aspect-square bg-primary-container rounded-2xl overflow-hidden border border-outline/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover opacity-80"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAD5IfbrBBoVmFVDrwm5FfBkfXqtRuw5Zf0nTmWGJKzjZJkiFYRtSITC-SCWTFg3RJdqIgdQi3-VnIvI27CgHkeSClR16FMhmbbeMLcVEjsgFoSLn4NQ_Tzq8zVmDoeeLY3Fw8reSesV39WJpe-L7j5d7yD5NHXKH9LSbPl2lWoCjcRQnBsKCjVVwyDV9ngHIWm3EoDLvM0culx5Ac2Byx5RdA6l36ddfvgTL1pg1mVOIxWu75CHvN=s0"
                  alt="Architectural fabric draping"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 p-8 bg-secondary-container text-white rounded-xl max-w-xs hidden lg:block shadow-lg">
                <p className="font-label-caps text-label-caps leading-relaxed tracking-wider font-semibold">
                  OUR COMMITMENT: EVERY PIECE IS DESIGNED TO LAST A DECADE, NOT A SEASON.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Best Sellers / Bento Grid */}
        <section className="px-margin-desktop py-stack-xl max-w-container-max mx-auto reveal reveal-delay-2">
          <h2 className="font-headline-lg text-[32px] md:text-headline-lg text-primary mb-stack-lg text-center font-bold tracking-tight">
            Curated Icons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-none md:grid-rows-2 gap-gutter h-auto md:h-[800px]">
            {/* Bento 1: Left double size */}
            <Link
              href="/product?id=signature-oversized-knit"
              className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-xl bg-surface-container-low cursor-pointer aspect-[3/4] md:aspect-auto block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvpJlsLRxv60YmzVbpsAodVTq0NJDA9JASIZGAcHdoGVxN-XBUDtDbFp6ijthPUmNF_MG2rfB5sX9rnZbTfM5-xgR-KK0w4wqLt8pS5YQpzvDdZcpvnkHxdwkECgsbZEqS-bnAKE-HCCPvIGBCUN-V_Ste8GckJ0wIa71q6z3nXIv7okeeAnfzoBgWPunHNlkDnKTkooZyB2U88mKFotgopyCjZkqf_9v5nbXvcFO2EjURI1G6L_h3=s0"
                alt="Signature Oversized Knit"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
                <span className="font-label-caps text-label-caps text-white/80 mb-2 font-semibold tracking-wider">
                  MOST LOVED
                </span>
                <h4 className="font-headline-lg text-[24px] md:text-headline-lg text-white font-bold tracking-tight">
                  The Signature Oversized Knit
                </h4>
                <span className="mt-4 text-white border-b border-white w-fit font-label-caps text-label-caps group-hover:opacity-60 transition-opacity pb-1 font-semibold">
                  Shop the Icon
                </span>
              </div>
            </Link>

            {/* Bento 2: Right top wide */}
            <Link
              href="/products"
              className="md:col-span-2 md:row-span-1 group relative overflow-hidden rounded-xl bg-surface-container-low cursor-pointer aspect-video md:aspect-auto block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwm9JA-YF5MANtwHZZl1lzYPNa87McJirMmYeqqHHXpFWK01I_0CmOaJl-3SBElOgrrHjRmSwR36_q4qSNiZne0Pp0XohiiIuy1myqg6BGaZL1wo4K90JKxwJcrnZKvjkRwECK65DQrM75Cta8ejQSwWBWamivOEiP_t9s2DaG8Y_L9_yUmk7mgcI1BUFyQjeZIAXa9I4NtB20J9Wf32CaCOIjARHic6PmZDeA1zTrbDZXHt0PY-65=s0"
                alt="Chelsea boots"
              />
              <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-8">
                <h4 className="font-headline-md text-white text-[20px] md:text-headline-md font-bold">
                  Archival Footwear
                </h4>
              </div>
            </Link>

            {/* Bento 3: Right bottom left */}
            <Link
              href="/products"
              className="md:col-span-1 md:row-span-1 group relative overflow-hidden rounded-xl bg-surface-container-low cursor-pointer aspect-square md:aspect-auto block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRtC6O1AQgVI_nvbOxOuXY_G7uJUGCTEj0CN0kFZvIRnG8edK2kO6H2cjEj8jDUjwda8hISajN--Dj5RSe4rj9Fmbl2RaU1SGLaVfbHZxPzElqztsbDc7GCuvX459TXsoOX6YIoPvq3isryvddLq55LsAk_yMj-glOyaY2nsRu-PBDMX73QDOe1qNyVV-M7_RhqWtFFR0NcCt4s5Hyt8NQa44cRTYpFD2MC2Q-g_HmCLJkwtBn3zSc=s0"
                alt="Accessories flatlay"
              />
            </Link>

            {/* Bento 4: Right bottom right */}
            <Link
              href="/product?id=archival-leather-tote"
              className="md:col-span-1 md:row-span-1 group relative overflow-hidden rounded-xl bg-surface-container-low cursor-pointer aspect-square md:aspect-auto block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhKD0w_Z0x9Osy9BmJAvfoCTPtq2hP_kmwRfQ9Jwso4ftjGTiwQ-MyoR6mpCCub1-btvvAOrGVa-kiEI7SrIKf7-ma_S5yQXGdV8r8z2J7K1RJy58Ici1Yk_2c9OVvYStteNUZEsH3ijVOe0ZGCihXAUdDdmS7-Y5VpsXE22rZzFw-m2yC3j5600zukplm_jEf_M2SeWEnKCgB4xrja5JSxkfLGPc9fH4uhFeMNe2LJFAXf3ExRCOH=s0"
                alt="Tote Bag"
              />
            </Link>
          </div>
        </section>

        {/* Newsletter / Journal Section */}
        <section id="journal" className="bg-surface-container-low px-margin-desktop py-stack-xl reveal">
          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
            <div className="space-y-6">
              <span className="font-label-caps text-label-caps text-secondary mb-4 block font-semibold tracking-wider">
                THE NOVA JOURNAL
              </span>
              <h2 className="font-headline-lg text-[32px] md:text-headline-lg text-primary font-bold tracking-tight">
                Stories of Design and Intent.
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                Receive monthly curations on minimalist living, architectural inspiration, and early access to our seasonal capsules.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you for joining the Nova Journal.");
                }}
                className="flex gap-0 border-b border-primary w-full max-w-md pt-4"
              >
                <input
                  className="bg-transparent border-none focus:outline-none focus:ring-0 w-full py-4 px-0 font-body-md text-body-md placeholder:text-outline/60 text-primary"
                  placeholder="Email Address"
                  type="email"
                  required
                />
                <button
                  className="font-label-caps text-label-caps text-primary uppercase py-4 font-semibold hover:opacity-60 transition-opacity"
                  type="submit"
                >
                  Join
                </button>
              </form>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8 md:mt-0">
              <div className="space-y-4">
                <div className="aspect-video bg-white rounded-lg overflow-hidden group cursor-pointer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-all duration-300"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBmoWIciuQRhfdoksQf1cFXH5eJ2wLeTML6RRzH9na-ZUhAXWRvi6EXXuy16FsFagSfoF4RIuyI_yReQuSH54Qry2q2qIR2obkdOvdbhfD1GrZxlA_0rtKotT9cih_HrPYkegopEz-bqgJUWR-UkbxFmZNsWYL06c0PhpU2Mh09Ka3LrqyYsnZHGGBSLd7QNLWlDJh14Uj_TN76Rpo0ANdF6XpPYBr0aWETKw2SXukP1V3NL7Az1w6=s0"
                    alt="Minimalist office space"
                  />
                </div>
                <h5 className="font-label-caps text-[10px] text-primary font-bold tracking-wider">
                  01. THE MINIMALIST HOME
                </h5>
              </div>
              <div className="space-y-4 pt-12">
                <div className="aspect-video bg-white rounded-lg overflow-hidden group cursor-pointer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-all duration-300"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGalUjlUSkwxdPMJNFsz6EOHY_6APmcrE1qRqpPhyT6YgCadAPR8lsyajQBHG5i2aSXw3geFboRpKfWLwQ13l0mLp3DZjeOE16gUsoBgkPXTBzQCE1O2J2fGCrfdYB1uyaG-8sRBgdo6PrB_fgxq_HZ7XArhgMvCKW0R3xdCJnRct2ys7OAi1Ciz3nIKt66W5BK7knoke-D9zopdgkA4ssWyvWEVVC_-d15qUiygNxmYtFiyMKITfs=s0"
                    alt="Local artisan sewing"
                  />
                </div>
                <h5 className="font-label-caps text-[10px] text-primary font-bold tracking-wider">
                  02. MEET THE MAKERS
                </h5>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
