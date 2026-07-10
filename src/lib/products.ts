export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  sizes: string[];
  colors: string[];
  images: string[];
  description: string;
  composition: string;
  fit: string;
  shipping: string;
  tag?: string;
}

export const products: Product[] = [
  {
    id: "sculpted-wool-overcoat",
    name: "Sculpted Wool Overcoat",
    price: 495,
    category: "Outerwear",
    sizes: ["S", "M", "L"],
    colors: ["Charcoal", "Black"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBe2Lfe1p66sclplRMJcFZ7-5ozVh31fOG29Xw0APy5YGDBEB7ECeSFBb9fdusxj056RpGoHO1tHvU57hnAbe2joIsVe3jjdsWliWoPnhBWEYUNs3Fm1-piCJymT8OuIsm71etsXIhsJ_bq7FvtH6oCAXsAdaUoDdWLv0ur9bSpwjPa5uaDAsZ2XCL4Chx9xlbDQW2KYi3Jqbvq69_dMIdLlIjgYOmBPDqx6H7PzlmVZAsotvx1q7GB=s0",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDm97EqHM5fIUsL8gMCOL3PL9enm_al3rHeiP8DtBln0rFOcw-K5arSaITeDq3dcQa3Wv1kNZtjsZ5zvCyUS-2tKT7-VYsQWmbyymp4DMsetyCnCd3QqsEpoBZgM4-UZ7pwLIEKqIKCzHwWtF8VEH-syIbSbe-Sj9DwDaiUSl2p2ZpL4aajI-Nwiz79x5LaTYPCG4A3NYrKLkvFLhWAJ3rjRfP217w_dQC_4mDGpNTtysBobFP1p0_s=s0",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBF90HoGUUlA1hsw3sIrq2CBY7xuMT33PXSO_VokvG4FIPfLnGFeEZ2Gem45KN1HkVpEHBGsX8XXpS1eShL1I69UWeuLEUCGd7ftNOV-tYE8TMzv5Rhs8s1Sv_wcJsiMZfOA8VimOEPOpYgVfC0sepHBNX4JlBBsoFDDFVz9QZ4t-zjtOJlKXfpNADkvt-YsLl5LB3Qp6ZoFZ0Cs1dVT6xJD9t2W-Pxwh5oPAICyYtdj4UZYAjujlhd=s0",
    ],
    description: "Designed with architectural lines and a relaxed, structured drape, this overcoat is tailored from heavy-weight double-faced virgin wool. It features structured shoulders, deep welt pockets, and a classic silhouette that effortlessly transitions from formal to casual settings.",
    composition: "100% Virgin Wool. Made in Portugal.",
    fit: "Oversized silhouette. Designed to be worn loose. We recommend taking your normal size.",
    shipping: "Complimentary express shipping on all orders. Returns are accepted within 14 days.",
  },
  {
    id: "cashmere-relaxed-knit",
    name: "Cashmere Relaxed Knit",
    price: 320,
    category: "Knitwear",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Stone", "White"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAXi4ZQlRpDwt3EFJi5M1OeaihZENfMs_bRtnieXkfyh6A68rjmZ4m_CsXDtwaMVmEztoMjIe1Gv7EdtWdccxQRkf_TxXxqXCW3WRNvn2AunLbvkj9xNJrcR2pIY1kTpjoSPMvc6NNchMK6d88kDgWYDOc8hYrFDKiKDNjTxgjkITmPslmV_uVE6RxKF4BSsyO7KmJBKdNbyzxRxCsg3VcD3RnSyjuxvGkDt6Tx_kGOulS6MFB2szSx=s0",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvpJlsLRxv60YmzVbpsAodVTq0NJDA9JASIZGAcHdoGVxN-XBUDtDbFp6ijthPUmNF_MG2rfB5sX9rnZbTfM5-xgR-KK0w4wqLt8pS5YQpzvDdZcpvnkHxdwkECgsbZEqS-bnAKE-HCCPvIGBCUN-V_Ste8GckJ0wIa71q6z3nXIv7okeeAnfzoBgWPunHNlkDnKTkooZyB2U88mKFotgopyCjZkqf_9v5nbXvcFO2EjURI1G6L_h3=s0",
    ],
    description: "An essential seasonal knitwear piece, crafted from pure long-staple cashmere. Knitted in a medium weight with a clean ribbed neckline, cuffs, and hem. It has a plush, soft hand feel and a clean minimalist drape.",
    composition: "100% Long-Staple Cashmere. Made in Italy.",
    fit: "Relaxed fit. Model is 185cm and wears size M.",
    shipping: "Complimentary express shipping on all orders. Returns are accepted within 14 days.",
  },
  {
    id: "structured-pleat-trouser",
    name: "Structured Pleat Trouser",
    price: 245,
    category: "Pants",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Charcoal", "Black"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBKFt9hDeaXCKISh_OiMs_UQ4ke07tFH-WGbMD_kWsEWwKFjphtxTxZIlJSeeEs2szQ9B6xgFmbBtpuvLIwA_DOEBNQzZPSjrNKooavhL_6txUSm0oPrc6C-_UztoGpc9uXY5I1U2ZtN9MSf3R_dVkeffxx7Q8u_05x444Xx5ttjeaK2fsHIOCPu3s1MqPraqM24Ima82-X6B9-fKHifNnLUmDbup7lTJh_rHFqCMsGNdTrnAICGbz5=s0",
    ],
    description: "Tailored trouser in premium wool-blend. Features sharp front creases, structured side pockets, and an adjustable waist belt. Designed with a wide-leg cut for a modern architectural posture.",
    composition: "80% Virgin Wool, 20% Polyester. Made in Portugal.",
    fit: "High-waisted, wide-leg cut. Runs true to size.",
    shipping: "Complimentary express shipping on all orders. Returns are accepted within 14 days.",
    tag: "NEW",
  },
  {
    id: "archival-leather-tote",
    name: "Archival Leather Tote",
    price: 580,
    category: "Accessories",
    sizes: ["One Size"],
    colors: ["Rust", "Black"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCuG7rniY_c2gCj3j5qcFnWV0dGXOj14VY3Jr1UtaXNAog0b_DxzST_y42HVb4OUGSQg40PdokQkIG4cBEKxlU2xBANwpgZnoJoUMxfnwr3qVb4kMCVIadAfv2_o9haMVykzkStMDnpivvZ0PlJFl_D2pbFoLvJ4vXFh-njwNTpx1UIYlLHALR42rRb6sDtQuCjZKBCjnNmKbtWUzXM52rf2e9FRdJsZ82Tr5MkjS3d4o2jaobWdJ3K=s0",
    ],
    description: "An architectural tote bag crafted from premium Italian box calf leather. Features a spacious main compartment, internal card slots, and hand-painted edges. Designed to capture structured simplicity and elevate everyday carrying.",
    composition: "100% Box Calf Leather. Made in Italy.",
    fit: "Dimensions: Height 38cm, Width 30cm, Depth 12cm.",
    shipping: "Complimentary express shipping on all orders. Returns are accepted within 14 days.",
  },
  {
    id: "signature-poplin-shirt",
    name: "Signature Poplin Shirt",
    price: 185,
    category: "Tops",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Stone"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAaPD54ZgrTsJrrkFvOIMNPAH7udKhGCodvdpZ_I4Ngwg3nLfIRTH4U3XNcC3YvMHJ_Ul8Pru4SX3VjMTKkbBc1YbGu879SONFH56uB4qmGVTXKvHuY-sQz_KaJy0yLh8PpDyRQyivV2fx5QK5rBUbcfcqaeDw--D68NEnbGi2Zp9o47W-hyauOBjtmy4jOMBU3D7zJotkbr_4YOvnUZ9Tdtrm-tg6GpOJwp5ATEQCwAPC_UqMPhara=s0",
    ],
    description: "A timeless minimalist staple. Crafted from dense 100% organic cotton poplin. Features an oversized silhouette, mother-of-pearl buttons, and sharp, clean architectural cuffs.",
    composition: "100% Organic Cotton. Made in Italy.",
    fit: "Oversized. We recommend sizing down if you prefer a closer fit.",
    shipping: "Complimentary express shipping on all orders. Returns are accepted within 14 days.",
  },
  {
    id: "unstructured-merino-blazer",
    name: "Unstructured Merino Blazer",
    price: 425,
    category: "Outerwear",
    sizes: ["M", "L", "XL"],
    colors: ["Charcoal", "Black"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBICnlqASBJxDh9qNm8S6V2eiOa9T7YHAwC9bZAhzMATNCItctEJ562bN0-1vjuJGryTbPHv3o6vDebGlCfXlMhrljjqggbPb41stInYZR9TVk7hh699wZGP2AcmX-JEN9qvGUgCECsKTkZ01gi_oyVaeOndQZyUgERW5gvuojtxIh1G1ROfbSqor_mdWruy36fQB2tG2KpwfvgGNyuQgl0s4sOR5XQ62bSwpnr0B2dfDdpXUDcDS7s=s0",
    ],
    description: "Tailored unstructured blazer crafted from fine Italian merino wool. Unlined for a lightweight, breathable drape, featuring clean raw edge seam details and two patch pockets.",
    composition: "100% Extra-Fine Merino Wool. Made in Italy.",
    fit: "Regular fit, unstructured design. Fits true to size.",
    shipping: "Complimentary express shipping on all orders. Returns are accepted within 14 days.",
  },
  {
    id: "asymmetric-wrap-dress",
    name: "Asymmetric Wrap Dress",
    price: 380,
    category: "Dress",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Rust"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDQrDCTd1m7O40NtUVXZqnzOPaP9HZMTbDDMKrsX9wks1n_X2ibJrevY5E_9NUiGBKLMtyERGDEr72Nj9T6fIAokLM9C4IyUzqE3a-IU_ONnyX5Hb8i2XCVlxtKCzpq93VS4XrdfQTEo49uJmqkF6a-qAlmysTyPte2CqSCEp8b3Bup2fkLH3xp3-yBFMSh_J0tl9l5eJxDhx7dnYVyRShrXjFIThgHpgDhR2QRhDz-cfuJ29IwQ0yQ=s0",
    ],
    description: "Modern midi dress featuring an asymmetric draped neckline and wrap waist detailing. Crafted from heavyweight fluid silk crepe. Drapes beautifully to create a sculpture-like silhouette.",
    composition: "100% Silk Crepe. Made in Italy.",
    fit: "Fluid wrap drape. Adjustable waist tie ensures a perfect fit.",
    shipping: "Complimentary express shipping on all orders. Returns are accepted within 14 days.",
  },
  {
    id: "heavy-silk-lounge-pant",
    name: "Heavy Silk Lounge Pant",
    price: 295,
    category: "Pants",
    sizes: ["S", "M", "L"],
    colors: ["Stone", "Rust"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCtIiqcs9nYyBIVS2w9wWX5nO2ng58IT1YvJwikCaMvG8IynmhI0RnymGYq-YfbM2eVupDnJhR83PvNP3gUJ7WOx9cOaewqvITwJywQe-v0IdPXMmNf_yEfuyY3iG10w5MSodu932XIt-vxzmpcVNVHHJit7CVmuqVfQhRQ9P2eqvNdMG6uLcvKBSjdJw-jumG5Wd4DzdZEf2dzwZ4XU2Y8cZlp5j3Ee6p508atiCAgQyIrAn4avs-L=s0",
    ],
    description: "Relaxed-leg loungewear trouser tailored from high-weight sandwashed silk. Features an elasticated drawstring waistband, side slip pockets, and a clean minimalist hem.",
    composition: "100% Sandwashed Silk. Made in Italy.",
    fit: "Relaxed fit, straight leg. Runs true to size.",
    shipping: "Complimentary express shipping on all orders. Returns are accepted within 14 days.",
  },
  {
    id: "structured-linen-blazer",
    name: "Structured Linen Blazer",
    price: 340,
    category: "Outerwear",
    sizes: ["XS", "S", "M", "L"],
    colors: ["White", "Stone"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBsLQ64KI2OWbwKkAy9Mq5a3t35NxjSAszHmroc1lR8EfwQSTXf-QlnyPwRGMMZ4BlkpEsygshmyuF6qN8qBCyKr0g-9z7degZNNC-MzqMra9atnZ9R5lySW1Slxi4gPVpM3WlAid6NtDjV7Q1gbKVkZZF2d4JK9hLDu3Wk43QTLM5jHrMANX1SsuHT2luHB_LvuQf5x0QxSpFRzYpn0m0vO1I3vwtJ_OgwQNcFijdd7jyolrYCMiob=s0",
    ],
    description: "Minimalist blazer crafted from premium breathable organic linen. Fully lined with light organic cotton. Features strong structured shoulders and deep pockets for a confident everyday vibe.",
    composition: "100% Organic Linen. Made in Italy.",
    fit: "Structured fit. Designed with strong shoulder silhouette.",
    shipping: "Complimentary express shipping on all orders. Returns are accepted within 14 days.",
    tag: "NEW IN",
  },
  {
    id: "signature-oversized-knit",
    name: "Signature Oversized Knit",
    price: 350,
    category: "Knitwear",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Stone", "Black"],
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvpJlsLRxv60YmzVbpsAodVTq0NJDA9JASIZGAcHdoGVxN-XBUDtDbFp6ijthPUmNF_MG2rfB5sX9rnZbTfM5-xgR-KK0w4wqLt8pS5YQpzvDdZcpvnkHxdwkECgsbZEqS-bnAKE-HCCPvIGBCUN-V_Ste8GckJ0wIa71q6z3nXIv7okeeAnfzoBgWPunHNlkDnKTkooZyB2U88mKFotgopyCjZkqf_9v5nbXvcFO2EjURI1G6L_h3=s0",
    ],
    description: "The signature knitwear highlight of the SS26 capsule. Heavy ribbed cashmere sweater in a gorgeous, structural silhouette. Warm, breathable, and designed to wear for a lifetime.",
    composition: "100% Organic Cashmere. Made in Italy.",
    fit: "Oversized posture. We suggest taking your standard size.",
    shipping: "Complimentary express shipping on all orders. Returns are accepted within 14 days.",
  },
];
