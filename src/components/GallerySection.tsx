"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/lib/business";

type GalleryFilter = "All" | GalleryItem["category"];

export default function GallerySection({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  const filtered =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);
  const items = limit ? filtered.slice(0, limit) : filtered;

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let downOutside = false;
    const onDown = (e: PointerEvent) => {
      downOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (downOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const showPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + items.length) % items.length);
  };

  const showNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % items.length);
  };

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-gradient-to-b from-[#f4f9fd] to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#eef7fd] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b6ea8]">
              Vehicle Gallery
            </span>
            <h2
              id="gallery-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Explore Our <span className="text-[#2c9b38]">Fleet &amp; Routes</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
            {(["All", "Cars & SUVs", "Tempo Traveller", "Travel Routes"] as GalleryFilter[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={filter === cat}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    filter === cat
                      ? "bg-[#0e7fc0] text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#0e7fc0]/40"
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(idx)}
              className="reveal-item group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left shadow-xs focus-visible:outline-offset-2"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-slate-900 opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-3.5">
                <p className="font-display text-sm font-bold text-white">{item.title}</p>
                <p className="text-xs text-sky-100">{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Native Accessible Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={headingId}
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setActiveIndex(null)}
        className="w-full max-w-4xl rounded-3xl border border-white/10 bg-slate-950 p-0 text-white shadow-2xl"
      >
        {activeItem && (
          <div className="relative">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <h1 id={headingId} className="font-display text-lg font-bold text-white">
                  {activeItem.title}
                </h1>
                <p className="text-xs text-sky-200">{activeItem.subtitle}</p>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Close image preview"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            </div>
            <div className="relative aspect-[16/9] w-full bg-black">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-900/75 text-white transition-colors hover:bg-[#0e7fc0]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-900/75 text-white transition-colors hover:bg-[#0e7fc0]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
