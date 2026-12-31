'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/site-config';

interface Product {
  id: string;
  name: string;
  category: 'Outerwear' | 'Shirts' | 'Trousers';
  price: number;
  fabric: string;
  tone: string;
  image: string;
}

const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Draped Charcoal Wrap Jacket', category: 'Outerwear', price: 4890, fabric: 'Handloom Cotton-Wool', tone: 'from-[#2A2D34] to-[#17191E]', image: '/images/clothing-product-black-wrap-jacket.webp' },
  { id: 'p2', name: 'Ivory Structured Overshirt', category: 'Shirts', price: 2690, fabric: '100% Organic Linen', tone: 'from-[#EAE4D9] to-[#CFC7B9]', image: '/images/clothing-product-ivory-overshirt.webp' },
  { id: 'p3', name: 'Indigo Pleated Tailored Trouser', category: 'Trousers', price: 3290, fabric: 'Natural Indigo Twill', tone: 'from-[#263C5A] to-[#162336]', image: '/images/clothing-product-indigo-trousers.webp' },
  { id: 'p4', name: 'Raw Silk Mandarin Tunic', category: 'Shirts', price: 3890, fabric: 'Textured Mulberry Blend', tone: 'from-[#413A34] to-[#24201C]', image: '/images/clothing-product-ivory-kurta.webp' },
  { id: 'p5', name: 'Stone Relaxed Linen Pant', category: 'Trousers', price: 2890, fabric: 'Breathable Belgian Weave', tone: 'from-[#C8C2B8] to-[#9E978D]', image: '/images/clothing-product-stone-linen-pants.webp' },
  { id: 'p6', name: 'Midnight Architectural Blazer', category: 'Outerwear', price: 6490, fabric: 'Brushed Wool Blend', tone: 'from-[#1F2430] to-[#10131B]', image: '/images/clothing-product-navy-blazer.webp' },
];

interface CartLine {
  product: Product;
  size: string;
  qty: number;
}

export default function ClothingDemo() {
  const [cat, setCat] = useState<'All' | Product['category']>('All');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [cart, setCart] = useState<CartLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const visible =
    cat === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);

  const addToCart = (product: Product) => {
    const size = selectedSizes[product.id] ?? 'M';
    setCart((prev) => {
      const idx = prev.findIndex((l) => l.product.id === product.id && l.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { product, size, qty: 1 }];
    });
    setDrawerOpen(true);
  };

  const updateQty = (id: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((line) =>
          line.product.id === id && line.size === size
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = cart.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  const checkoutSummary =
    cart.length === 0
      ? ''
      : `Hello Umar! I tried the Clothing Store demo cart with:\n${cart
          .map(
            (l) =>
              `- ${l.product.name} (Size ${l.size}) × ${l.qty} = ₹${(
                l.product.price * l.qty
              ).toLocaleString('en-IN')}`
          )
          .join('\n')}\nDemo Subtotal: ₹${subtotal.toLocaleString(
          'en-IN'
        )}\nI'd like an e-commerce store like this for my brand.`;

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#181715]">
      {/* Store Sub-Header */}
      <div className="border-b border-black/10 bg-[#F7F5F0]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <span className="font-[family-name:var(--font-outfit)] text-lg font-bold tracking-[0.14em]">
            KALAA LOOMS
          </span>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold transition-colors hover:bg-black hover:text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Bag ({totalItems})</span>
          </button>
        </div>
      </div>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6D28D9]">
            Concept E-Commerce Store
          </p>
          <h1 className="text-balance mt-4 font-[family-name:var(--font-outfit)] text-[clamp(2.4rem,4.8vw,3.9rem)] font-bold leading-[1.04] tracking-tight">
            Architectural Essentials, Crafted in Small Batches.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#57534E]">
            Interactive fashion store demo featuring live size selection, category tabs,
            and a working shopping bag drawer with WhatsApp order preview.
          </p>
          <a
            href="#store-catalog"
            className="mt-7 inline-flex min-h-[48px] items-center rounded-full bg-[#181715] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6D28D9]"
          >
            Shop Collection
          </a>
        </div>
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-black/10 shadow-xl">
            <Image
              src="/images/clothing-store-front.webp"
              alt="Kalaa Looms Clothing Boutique"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              referrerPolicy="no-referrer"
              className="object-cover"
              priority
            />
            <div className="absolute bottom-3 right-3 z-10 h-[30%] w-[38%] overflow-hidden rounded-xl border-2 border-white shadow-xl sm:bottom-4 sm:right-4 sm:rounded-2xl">
              <Image
                src="/images/clothing-store-interior.webp"
                alt="Second view of the modern clothing boutique"
                fill
                sizes="(max-width: 768px) 38vw, 220px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section id="store-catalog" className="border-t border-black/10 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6D28D9]">
                New Season
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-outfit)] text-3xl font-bold">
                Featured Garments
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-xl bg-[#F3F1EC] p-1">
              {(['All', 'Outerwear', 'Shirts', 'Trousers'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCat(tab)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                    cat === tab ? 'bg-[#181715] text-white' : 'text-[#57534E]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => {
              const activeSize = selectedSizes[item.id] ?? 'M';
              return (
                <div
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#FAF9F6]"
                >
                  <div className={`relative flex aspect-[4/5] items-end overflow-hidden bg-gradient-to-br p-5 ${item.tone}`}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/5" />
                    <span className="relative z-10 font-mono text-[11px] uppercase tracking-wider text-white drop-shadow">
                      {item.category} · {item.fabric}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-mono tabular-nums text-sm font-bold">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5">
                      {['S', 'M', 'L', 'XL'].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() =>
                            setSelectedSizes((prev) => ({ ...prev, [item.id]: s }))
                          }
                          className={`h-8 w-9 rounded-lg border font-mono text-xs font-semibold transition-colors ${
                            activeSize === s
                              ? 'border-[#181715] bg-[#181715] text-white'
                              : 'border-black/15 bg-white text-[#57534E] hover:border-black/40'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#181715] text-xs font-semibold text-white transition-colors hover:bg-[#6D28D9]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add to Bag
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Slide-over Cart Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col bg-white p-6 text-[#181715] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <h3 className="font-[family-name:var(--font-outfit)] text-xl font-bold">
                  Your Bag ({totalItems})
                </h3>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close bag"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto py-5">
                {cart.length === 0 ? (
                  <p className="py-12 text-center text-sm text-[#78716C]">
                    Your bag is empty. Add a garment to test the live cart flow.
                  </p>
                ) : (
                  cart.map((line) => (
                    <div
                      key={`${line.product.id}-${line.size}`}
                      className="flex items-start justify-between gap-3 rounded-xl border border-black/10 p-3.5"
                    >
                      <div>
                        <p className="text-sm font-semibold">{line.product.name}</p>
                        <p className="mt-0.5 text-xs text-[#78716C]">
                          Size {line.size} · ₹{line.product.price.toLocaleString('en-IN')}
                        </p>
                        <div className="mt-2.5 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQty(line.product.id, line.size, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-black/15"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono text-xs font-semibold">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(line.product.id, line.size, 1)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-black/15"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => updateQty(line.product.id, line.size, -line.qty)}
                        aria-label="Remove item"
                        className="text-[#78716C] hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-black/10 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#78716C]">Demo Subtotal</span>
                  <span className="font-mono tabular-nums text-lg font-bold">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#78716C]">
                  Interactive concept preview — no payment is charged.
                </p>
                {cart.length > 0 && (
                  <a
                    href={buildWhatsAppUrl(checkoutSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#181715] text-xs font-semibold text-white transition-colors hover:bg-[#6D28D9]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Preview WhatsApp Order
                  </a>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
