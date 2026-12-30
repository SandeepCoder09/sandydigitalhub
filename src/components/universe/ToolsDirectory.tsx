"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  FileImage,
  FileText,
  LockKeyhole,
  QrCode,
  Search,
  Type,
  Wrench,
  X,
} from "lucide-react";
import { PerspectiveGrid } from "@/components/sdh/PerspectiveGrid";
import { SectionHeading } from "@/components/sdh/PlatformUI";

const TOOLS = [
  { href: "/tools/govt-photo-resizer", title: "Govt Job Photo & Signature Resizer", category: "Images", description: "Resize photos and signatures for exact application specs.", icon: FileImage, badge: "Popular", image: "/hero-dashboard.png" },
  { href: "/image-tools/compress", title: "Image Compressor", category: "Images", description: "Reduce image file size directly in your browser.", icon: FileImage, badge: "Popular", image: "/games/reaction-rush.jpg" },
  { href: "/image-tools/passport-photo", title: "Passport Photo Maker", category: "Images", description: "Prepare standard passport-size photo sheets.", icon: FileImage, image: "/services/passport-photo-printing.webp" },
  { href: "/image-tools/background-remove", title: "Background Remover", category: "Images", description: "Remove a plain background from an image.", icon: FileImage, image: "/games/pattern-detective.jpg" },
  { href: "/image-tools/convert", title: "Image Format Converter", category: "Images", description: "Convert JPG, PNG, and WebP files.", icon: FileImage, image: "/games/odd-one-out.jpg" },
  { href: "/image-tools/resize", title: "Image Resizer", category: "Images", description: "Resize images to exact pixel dimensions.", icon: FileImage, image: "/games/memory-matrix.jpg" },
  { href: "/image-tools/crop", title: "Image Cropper", category: "Images", description: "Crop images with standard aspect ratios.", icon: FileImage, image: "/games/memory-match.jpg" },
  { href: "/image-tools/watermark", title: "Watermark Adder", category: "Images", description: "Add custom text watermarks to images.", icon: FileImage, image: "/portfolio/portfolio3d-new.jpg" },
  { href: "/image-tools/image-to-pdf", title: "Image to PDF", category: "Documents", description: "Combine image files into a printable PDF.", icon: FileText, image: "/services/document-printing-color.webp" },
  { href: "/image-tools/qr-generator", title: "QR & UPI Generator", category: "Utilities", description: "Create QR codes for URLs, text, Wi-Fi, or UPI.", icon: QrCode, badge: "Useful", image: "/portfolio/qr-gendecoder-new.jpg" },
  { href: "/tools/word-counter", title: "Word & Character Counter", category: "Text", description: "Count words, characters, sentences, and reading time.", icon: Type, badge: "Local", image: "/services/resume-cover-letter.webp" },
  { href: "/tools/password-generator", title: "Secure Password Generator", category: "Utilities", description: "Generate strong passwords with custom rules.", icon: LockKeyhole, badge: "Local", image: "/games/number-sprint.jpg" },
];

const FILTERS = ["All tools", "Images", "Documents", "Text", "Utilities"];

export function ToolsDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All tools");

  const visibleTools = useMemo(
    () =>
      TOOLS.filter((tool) => {
        const matchesCat = category === "All tools" || tool.category === category;
        const text = `${tool.title} ${tool.description} ${tool.category}`.toLowerCase();
        return matchesCat && text.includes(query.trim().toLowerCase());
      }),
    [category, query],
  );

  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20">
        <PerspectiveGrid />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              eyebrow="Free Digital Toolbox"
              title="Everyday tools."
              accent="Zero clutter."
              description="Twelve practical utilities for images, PDFs, text, and security — running directly inside your browser wherever supported."
            />
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] shadow-[0_28px_60px_-24px_rgba(91,33,182,0.5)]">
              <Image
                src="/auth-bg.png"
                alt="SANDY DIGITAL HUB utility suite visual"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090810]/85 via-[#090810]/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="font-bold">12 Browser-First Utilities</span>
                <span className="sdh-mono rounded-full border border-[#A78BFA]/45 bg-[#7C3AED]/70 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white backdrop-blur-sm">
                  Free Forever
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--sdh-bg-soft)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="sdh-surface flex flex-col gap-4 rounded-3xl p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative flex-1 max-w-md">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--sdh-accent-text)]"
              />
              <span className="sr-only">Search digital tools</span>
              <input
                id="tools-search"
                name="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools..."
                className="w-full rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-input)] py-2.5 pl-10 pr-9 text-sm text-[var(--sdh-text)] placeholder:text-[var(--sdh-text-muted)] focus:border-[#8B5CF6] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--sdh-text-muted)] hover:text-[var(--sdh-text)]"
                >
                  <X size={15} />
                </button>
              )}
            </label>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tools">
              {FILTERS.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(item)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "border-[#7C3AED] bg-[#7C3AED] text-white"
                        : "border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text-secondary)] hover:border-[#8B5CF6]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--sdh-text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <Wrench size={14} className="text-[var(--sdh-accent-text)]" /> Browser-local workflows where supported
            </span>
            <span>
              <strong className="text-[var(--sdh-text)]">{visibleTools.length}</strong> tool{visibleTools.length !== 1 ? "s" : ""} shown
            </span>
          </div>

          {visibleTools.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleTools.map(({ href, title, description, category: cat, icon: Icon, badge, image }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] shadow-[var(--sdh-shadow-sm)] transition-all hover:-translate-y-1 hover:border-[#8B5CF6]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111019]">
                    <Image
                      src={image}
                      alt={title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090810]/85 via-[#090810]/20 to-transparent" />
                    <div className="absolute left-3.5 right-3.5 bottom-3 flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#090810]/70 text-[#C4B5FD] backdrop-blur-sm">
                        <Icon size={17} />
                      </span>
                      <span className="rounded-full border border-white/20 bg-[#090810]/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                        {badge || cat}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                    <div className="space-y-1.5">
                      <h2 className="sdh-display text-lg font-bold text-[var(--sdh-text)] group-hover:text-[var(--sdh-accent-text)]">
                        {title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[var(--sdh-text-secondary)]">
                        {description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[var(--sdh-border)] pt-3.5 text-xs font-bold text-[var(--sdh-accent-text)]">
                      <span>Open tool</span>
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="sdh-surface space-y-3 rounded-3xl p-10 text-center">
              <Search size={24} className="mx-auto text-[var(--sdh-text-muted)]" />
              <h2 className="sdh-display text-lg font-bold text-[var(--sdh-text)]">No matching tools</h2>
              <p className="text-sm text-[var(--sdh-text-secondary)]">Try another search term or category.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All tools");
                }}
                className="cursor-pointer rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
