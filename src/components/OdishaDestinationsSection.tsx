"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Compass, Expand, MapPin, X } from "lucide-react";

interface DestinationItem {
  id: string;
  name: string;
  location: string;
  category: "Heritage & Temples" | "Beaches" | "Nature & Hills";
  image: string;
  alt: string;
  description: string;
  featured?: boolean;
}

const DESTINATIONS: DestinationItem[] = [
  {
    id: "jagannath-temple-puri",
    name: "Jagannath Temple, Puri",
    location: "Puri, Odisha",
    category: "Heritage & Temples",
    image: "/images/destinations/jagannath-temple-puri.jpg",
    alt: "Shree Jagannath Temple spires rising against a blue sky in Puri, Odisha",
    description:
      "Sacred 12th-century Char Dham shrine famed for its Kalinga architecture and annual Rath Yatra.",
    featured: true,
  },
  {
    id: "konark-sun-temple",
    name: "Konark Sun Temple",
    location: "Konark, Puri District, Odisha",
    category: "Heritage & Temples",
    image: "/images/destinations/konark-sun-temple.jpg",
    alt: "UNESCO World Heritage Konark Sun Temple bathed in golden sunlight in Odisha",
    description:
      "13th-century UNESCO World Heritage monument sculpted as a monumental stone chariot of the Sun God.",
    featured: true,
  },
  {
    id: "puri-golden-beach",
    name: "Puri Golden Beach",
    location: "Puri, Odisha",
    category: "Beaches",
    image: "/images/destinations/puri-golden-beach.jpg",
    alt: "Panoramic aerial view of Puri Golden Beach and the Bay of Bengal shoreline",
    description:
      "Expansive golden shoreline along the Bay of Bengal, celebrated for sunrise walks and coastal breeze.",
  },
  {
    id: "chilika-lake",
    name: "Chilika Lake",
    location: "Puri, Khordha & Ganjam, Odisha",
    category: "Nature & Hills",
    image: "/images/destinations/chilika-lake.jpg",
    alt: "Scenic aerial view of Chilika Lake lagoon meeting lush green shores in Odisha",
    description:
      "Asia’s largest brackish water lagoon, known for boat cruises, migratory birds, and Irrawaddy dolphins.",
  },
  {
    id: "dhauli-shanti-stupa",
    name: "Dhauli Shanti Stupa",
    location: "Dhauli Hills, Bhubaneswar, Odisha",
    category: "Heritage & Temples",
    image: "/images/destinations/dhauli-shanti-stupa.jpg",
    alt: "White Dhauli Shanti Stupa peace pagoda atop green hills beside the Daya River",
    description:
      "Iconic hilltop white Peace Pagoda overlooking the Daya River and historic site of the Kalinga War.",
  },
  {
    id: "lingaraj-temple",
    name: "Lingaraj Temple",
    location: "Old Town, Bhubaneswar, Odisha",
    category: "Heritage & Temples",
    image: "/images/destinations/lingaraj-temple.jpg",
    alt: "Carved sandstone spires inside the Lingaraj Temple complex in Bhubaneswar, Odisha",
    description:
      "Grand 11th-century sandstone shrine showcasing the pinnacle of Kalinga temple architecture.",
  },
  {
    id: "daringbadi",
    name: "Daringbadi",
    location: "Kandhamal District, Odisha",
    category: "Nature & Hills",
    image: "/images/destinations/daringbadi.jpg",
    alt: "Cascading rocky waterfall stream surrounded by forest in Daringbadi, Odisha",
    description:
      "Cool highland retreat nicknamed the Kashmir of Odisha for its pine valleys, waterfalls, and coffee gardens.",
  },
  {
    id: "bhitarkanika-national-park",
    name: "Bhitarkanika National Park",
    location: "Rajnagar, Kendrapara, Odisha",
    category: "Nature & Hills",
    image: "/images/destinations/bhitarkanika-national-park.jpg",
    alt: "Lush green mangrove canopy pathway inside Bhitarkanika National Park, Kendrapara",
    description:
      "Kendrapara’s renowned mangrove sanctuary, home to saltwater crocodiles, creek safaris, and rich birdlife.",
  },
  {
    id: "gopalpur-beach",
    name: "Gopalpur Beach",
    location: "Gopalpur-on-Sea, Ganjam, Odisha",
    category: "Beaches",
    image: "/images/destinations/gopalpur-beach.jpg",
    alt: "Serene golden sunrise reflecting over gentle waves at Gopalpur-on-Sea beach",
    description:
      "Peaceful coastal getaway cherished for tranquil dawn views, soft golden sand, and unhurried seaside charm.",
  },
  {
    id: "chandipur-beach",
    name: "Chandipur Beach",
    location: "Balasore District, Odisha",
    category: "Beaches",
    image: "/images/destinations/chandipur-beach.jpg",
    alt: "Golden sunrise reflecting across the receding low-tide sands of Chandipur Beach",
    description:
      "Famous ‘vanishing sea’ beach where the tide recedes kilometres out, revealing mirror-like sands.",
  },
  {
    id: "deomali-hills",
    name: "Deomali Hills",
    location: "Koraput District, Odisha",
    category: "Nature & Hills",
    image: "/images/destinations/deomali-hills.jpg",
    alt: "Panoramic view of misty green Deomali Hills mountain peaks under a blue sky in Koraput, Odisha",
    description:
      "Odisha’s highest mountain peak in the Eastern Ghats, famed for sweeping valley views, rolling clouds, and crisp hill air.",
  },
  {
    id: "kolab-dam",
    name: "Kolab Dam",
    location: "Koraput District, Odisha",
    category: "Nature & Hills",
    image: "/images/destinations/kolab-dam.jpg",
    alt: "Upper Kolab Dam wall and landscaped green garden against hills in Koraput, Odisha",
    description:
      "Scenic reservoir and landscaped garden set beside green hills, a popular Koraput spot for calm waterside views.",
  },
  {
    id: "rani-duduma-waterfall",
    name: "Rani Duduma Waterfall",
    location: "Nandapur, Koraput District, Odisha",
    category: "Nature & Hills",
    image: "/images/destinations/rani-duduma-waterfall.jpg",
    alt: "Rani Duduma Waterfall cascading over rugged rock cliffs surrounded by greenery in Koraput, Odisha",
    description:
      "Picturesque forest waterfall tumbling down rocky cliffs in the serene hills of Koraput.",
  },
  {
    id: "damanjodi-hanuman-temple",
    name: "Damanjodi Hanuman Temple",
    location: "Damanjodi, Koraput District, Odisha",
    category: "Heritage & Temples",
    image: "/images/destinations/damanjodi-hanuman-temple.jpg",
    alt: "Illuminated towering Lord Hanuman statue at Damanjodi Hanuman Temple in Koraput, Odisha",
    description:
      "Revered pilgrimage landmark in Damanjodi known for its towering Lord Hanuman statue and vibrant temple grounds.",
  },
];

type DestinationFilter = "All" | DestinationItem["category"];

export default function OdishaDestinationsSection() {
  const [filter, setFilter] = useState<DestinationFilter>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();

  const visibleItems =
    filter === "All"
      ? DESTINATIONS
      : DESTINATIONS.filter((item) => item.category === filter);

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
    setActiveIndex((activeIndex - 1 + visibleItems.length) % visibleItems.length);
  };

  const showNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % visibleItems.length);
  };

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <section
      id="odisha-destinations"
      aria-labelledby="odisha-destinations-heading"
      className="bg-gradient-to-b from-white via-[#f3f9fe] to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef9ef] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1f7a29]">
              <Compass className="h-3.5 w-3.5" />
              Discover Odisha
            </span>
            <h2
              id="odisha-destinations-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Famous Tourist Destinations of{" "}
              <span className="text-[#0e7fc0]">Odisha</span>
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-600">
              Explore iconic temples, golden beaches, serene lagoons, misty hills, and lush
              mangrove sanctuaries across Odisha—captured through authentic photographs.
            </p>
          </div>

          {/* Filter Chips */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter Odisha destinations by category"
          >
            {(["All", "Heritage & Temples", "Beaches", "Nature & Hills"] as DestinationFilter[]).map(
              (cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFilter(cat);
                      setActiveIndex(null);
                    }}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? "bg-[#0e7fc0] text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-[#0e7fc0]/40 hover:text-[#0e7fc0]"
                    }`}
                  >
                    {cat === "All" ? `All (${DESTINATIONS.length})` : cat}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Premium Responsive Bento Gallery (2 featured + 4 + 4 = 10 on desktop) */}
        <div
          className={`mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
            filter === "All" ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {visibleItems.map((dest, idx) => {
            const isFeatured = filter === "All" && dest.featured;
            return (
              <article
                key={dest.id}
                className={`reveal-item group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0e7fc0]/45 hover:shadow-xl hover:shadow-sky-900/15 ${
                  isFeatured ? "lg:col-span-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`View larger photo of ${dest.name}, ${dest.location}`}
                  className={`relative block w-full cursor-pointer text-left focus-visible:outline-offset-[-3px] ${
                    isFeatured
                      ? "aspect-[16/10] lg:aspect-[16/9]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={dest.image}
                    alt={dest.alt}
                    fill
                    sizes={
                      isFeatured
                        ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    }
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle gradient scrim for crisp legibility */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/10 transition-opacity duration-300 group-hover:from-slate-950/95"
                  />

                  {/* Top Badges */}
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4">
                    <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold tracking-wide text-slate-900 shadow-xs backdrop-blur-sm">
                      {dest.category}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/55 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Destination Details */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="inline-flex items-center gap-1 text-xs font-semibold text-sky-200">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#58c2ff]" />
                      <span>{dest.location}</span>
                    </p>
                    <h3
                      className={`mt-1 font-display font-bold leading-snug text-white ${
                        isFeatured ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
                      }`}
                    >
                      {dest.name}
                    </h3>
                    <p
                      className={`mt-1.5 text-slate-200/95 ${
                        isFeatured
                          ? "max-w-xl text-sm leading-relaxed line-clamp-2"
                          : "text-xs leading-relaxed line-clamp-2"
                      }`}
                    >
                      {dest.description}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Native Accessible Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setActiveIndex(null)}
        className="w-full max-w-4xl rounded-3xl border border-white/15 bg-slate-950 p-0 text-white shadow-2xl"
      >
        {activeItem && (
          <div className="relative">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div>
                <p className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{activeItem.location}</span>
                </p>
                <h1 id={dialogTitleId} className="mt-0.5 font-display text-lg font-bold text-white sm:text-xl">
                  {activeItem.name}
                </h1>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Close destination photo preview"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            </div>

            <div className="relative aspect-[16/9] w-full bg-black">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous destination photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-900/75 text-white backdrop-blur-sm transition-colors hover:bg-[#0e7fc0]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next destination photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-slate-900/75 text-white backdrop-blur-sm transition-colors hover:bg-[#0e7fc0]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-white/10 px-5 py-3.5 text-xs text-slate-300 sm:flex-row sm:items-center sm:text-sm">
              <p>{activeItem.description}</p>
              <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-200">
                {(activeIndex ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
