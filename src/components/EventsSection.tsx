"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  MapPin,
  Instagram,
  MessageCircle,
  Sparkles,
  X,
  ArrowUpRight,
  Clock,
  Tag,
  Archive,
} from "lucide-react";
import {
  getUpcomingEvents,
  getArchivedEvents,
  ThreelogyEvent,
} from "@/data/events";
import { INSTAGRAM_POSTS, InstagramPostItem } from "@/data/instagram";
import { getActiveUpdates, ThreelogyUpdate } from "@/data/updates";
import { Language } from "@/data/translations";
import { BUSINESS_INFO } from "@/data/business";
import { SPRING_PILL } from "@/lib/motion";
import { ScrollReveal } from "./ScrollReveal";
import { HorizontalCardCarousel } from "./HorizontalCardCarousel";

interface EventsSectionProps {
  lang: Language;
}

type SubsectionTab = "all" | "upcoming" | "releases" | "archive" | "instagram";

type ModalPayload =
  | { kind: "event"; data: ThreelogyEvent }
  | { kind: "update"; data: ThreelogyUpdate }
  | { kind: "instagram"; data: InstagramPostItem };

export function EventsSection({ lang }: EventsSectionProps) {
  const [activeTab, setActiveTab] = useState<SubsectionTab>("all");
  const [modalItem, setModalItem] = useState<ModalPayload | null>(null);

  const upcomingEvents = useMemo(() => getUpcomingEvents(), []);
  const archivedEvents = useMemo(() => getArchivedEvents(), []);
  const activeUpdates = useMemo(() => getActiveUpdates(), []);
  const instagramPosts = INSTAGRAM_POSTS;

  const copy =
    lang === "id"
      ? {
          eyebrow: "Berita, Rilis & Agenda",
          title: "What's Happening at Threelogy",
          subtitle:
            "Agenda mendatang, rilis terbaru, arsip acara, serta sorotan resmi dari @threelogycoffee.",
          tabs: {
            all: "Semua",
            upcoming: "Acara Mendatang",
            releases: "Rilis & Promo",
            archive: "Arsip Acara",
            instagram: "Instagram",
          } as Record<SubsectionTab, string>,
          upcomingTitle: "Acara Mendatang",
          upcomingEmptyTitle: "Stay tuned. Something good is brewing.",
          upcomingEmptySub:
            "Nantikan pengumuman workshop kopi, sesi tasting, dan acara komunitas berikutnya di @threelogycoffee.",
          upcomingBadge: "Akan Datang",
          reserveCta: "Reservasi via WhatsApp",
          releasesTitle: "Rilis Baru & Pembaruan Aktif",
          releasesBadge: "Aktif",
          archiveTitle: "Arsip Acara Sebelumnya",
          archiveBadge: "Arsip",
          instagramTitle: "Terbaru dari Instagram @threelogycoffee",
          instagramNote:
            "Dikurasi secara manual dari unggahan publik resmi @threelogycoffee.",
          instagramCta: "Buka @threelogycoffee",
          whatsappCta: "Hubungi via WhatsApp",
          detailsCta: "Detail",
          prevCard: "Kartu sebelumnya",
          nextCard: "Kartu berikutnya",
        }
      : {
          eyebrow: "Events, Releases & News",
          title: "What's Happening at Threelogy",
          subtitle:
            "Upcoming gatherings, active releases, past events archive, and official highlights from @threelogycoffee.",
          tabs: {
            all: "All",
            upcoming: "Upcoming Events",
            releases: "New Releases",
            archive: "Past Archive",
            instagram: "Instagram",
          } as Record<SubsectionTab, string>,
          upcomingTitle: "Upcoming Events",
          upcomingEmptyTitle: "Stay tuned. Something good is brewing.",
          upcomingEmptySub:
            "Follow @threelogycoffee on Instagram or reach out on WhatsApp for upcoming coffee workshops, tastings, and community gatherings.",
          upcomingBadge: "Upcoming",
          reserveCta: "Reserve via WhatsApp",
          releasesTitle: "New Releases & Active Updates",
          releasesBadge: "Active",
          archiveTitle: "Past Events Archive",
          archiveBadge: "Archived",
          instagramTitle: "Latest from Instagram @threelogycoffee",
          instagramNote:
            "Manually curated from public @threelogycoffee posts — each card links directly to Instagram.",
          instagramCta: "Open @threelogycoffee",
          whatsappCta: "Message on WhatsApp",
          detailsCta: "Details",
          prevCard: "Previous card",
          nextCard: "Next card",
        };

  const featuredUpcoming = upcomingEvents.find((e) => e.featured) ?? upcomingEvents[0];
  const otherUpcoming = upcomingEvents.filter((e) => e.id !== featuredUpcoming?.id);

  const showUpcoming = activeTab === "all" || activeTab === "upcoming";
  const showReleases = activeTab === "all" || activeTab === "releases";
  const showArchive = activeTab === "all" || activeTab === "archive";
  const showInstagram = activeTab === "all" || activeTab === "instagram";

  return (
    <section
      id="whats-happening"
      className="py-20 sm:py-28 bg-cream/65 border-t border-espresso/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-olive font-semibold mb-3">
              {copy.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-tight mb-3">
              {copy.title}
            </h2>
            <p className="text-charcoal/80 text-base leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-end rounded-full border border-espresso/25 bg-ivory px-5 py-2.5 text-xs font-semibold text-espresso hover:bg-espresso hover:text-ivory transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.instagramCta}</span>
          </a>
        </div>
        </ScrollReveal>

        {/* Internal Subsection Navigation Tabs */}
        <div
          role="tablist"
          aria-label="What's Happening Subsections"
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-12 scrollbar-none"
        >
          {(Object.keys(copy.tabs) as SubsectionTab[]).map((tabKey) => {
            const isActive = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tabKey)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "text-ivory"
                    : "bg-ivory/85 text-charcoal/80 hover:bg-ivory hover:text-espresso border border-espresso/15"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="events-active-tab"
                    transition={SPRING_PILL}
                    className="absolute inset-0 rounded-full bg-espresso -z-10"
                  />
                )}
                <span className="relative z-10">{copy.tabs[tabKey]}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-16">
          {/* 1. UPCOMING EVENTS */}
          {showUpcoming && (
            <div>
              <div className="flex items-center justify-between border-b border-espresso/15 pb-3 mb-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso">
                  {copy.upcomingTitle}
                </h3>
                <span className="text-xs font-mono text-olive">
                  {upcomingEvents.length}
                </span>
              </div>

              {upcomingEvents.length === 0 ? (
                <div className="rounded-2xl bg-ivory border border-espresso/15 p-8 sm:p-10 text-center">
                  <Sparkles className="w-6 h-6 text-olive mx-auto mb-3" aria-hidden="true" />
                  <h4 className="font-serif text-2xl sm:text-3xl font-medium text-espresso mb-2">
                    {copy.upcomingEmptyTitle}
                  </h4>
                  <p className="text-sm text-charcoal/75 max-w-xl mx-auto leading-relaxed mb-6">
                    {copy.upcomingEmptySub}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-5 py-2.5 text-xs font-semibold hover:bg-charcoal transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.instagramCta}</span>
                    </a>
                    <a
                      href={BUSINESS_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-cream px-5 py-2.5 text-xs font-semibold text-espresso hover:bg-espresso hover:text-ivory transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.whatsappCta}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {featuredUpcoming && (
                    <article
                      onClick={() => setModalItem({ kind: "event", data: featuredUpcoming })}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setModalItem({ kind: "event", data: featuredUpcoming });
                        }
                      }}
                      className="group cursor-pointer rounded-2xl overflow-hidden bg-ivory border border-espresso/15 shadow-sm hover:shadow-md transition-all grid grid-cols-1 lg:grid-cols-12"
                    >
                      {featuredUpcoming.image && (
                        <div className="lg:col-span-5 h-60 lg:h-auto overflow-hidden bg-cream">
                          <img
                            src={featuredUpcoming.image}
                            alt={
                              lang === "id"
                                ? featuredUpcoming.titleId
                                : featuredUpcoming.titleEn
                            }
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div
                        className={`${
                          featuredUpcoming.image ? "lg:col-span-7" : "lg:col-span-12"
                        } p-6 sm:p-8 flex flex-col justify-between`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="text-[10px] uppercase tracking-[0.18em] font-semibold bg-espresso text-ivory px-3 py-1 rounded-full">
                              {copy.upcomingBadge}
                            </span>
                            <span className="text-xs text-olive font-medium inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                              {featuredUpcoming.startDate}
                              {featuredUpcoming.timeLabel ? ` · ${featuredUpcoming.timeLabel}` : ""}
                            </span>
                          </div>
                          <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso mb-3">
                            {lang === "id"
                              ? featuredUpcoming.titleId
                              : featuredUpcoming.titleEn}
                          </h4>
                          <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed mb-5">
                            {lang === "id"
                              ? featuredUpcoming.descriptionId
                              : featuredUpcoming.descriptionEn}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-espresso/10 text-xs">
                          <span className="inline-flex items-center gap-1.5 text-charcoal/75">
                            <MapPin className="w-3.5 h-3.5 text-olive" aria-hidden="true" />
                            {featuredUpcoming.location}
                          </span>
                          <span className="font-semibold text-espresso inline-flex items-center gap-1">
                            {copy.reserveCta}
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </article>
                  )}

                  {otherUpcoming.length > 0 && (
                    <HorizontalCardCarousel
                      ariaLabel={copy.upcomingTitle}
                      prevLabel={copy.prevCard}
                      nextLabel={copy.nextCard}
                    >
                      {otherUpcoming.map((ev) => (
                        <article
                          key={ev.id}
                          onClick={() => setModalItem({ kind: "event", data: ev })}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setModalItem({ kind: "event", data: ev });
                            }
                          }}
                          className="snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-[31.5%] cursor-pointer rounded-2xl bg-ivory border border-espresso/10 p-5 hover:border-espresso/30 transition-all"
                        >
                          <span className="inline-block text-[10px] uppercase tracking-wider font-semibold bg-espresso text-ivory px-2.5 py-0.5 rounded-full mb-3">
                            {copy.upcomingBadge}
                          </span>
                          <h4 className="font-serif text-xl font-semibold text-espresso mb-2">
                            {lang === "id" ? ev.titleId : ev.titleEn}
                          </h4>
                          <p className="text-sm text-charcoal/80 mb-4">
                            {lang === "id" ? ev.descriptionId : ev.descriptionEn}
                          </p>
                          <p className="text-xs text-olive font-medium">
                            {ev.startDate} · {ev.location}
                          </p>
                        </article>
                      ))}
                    </HorizontalCardCarousel>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 2. NEW RELEASES & ACTIVE PROMOTIONS */}
          {showReleases && activeUpdates.length > 0 && (
            <div>
              <div className="flex items-center justify-between border-b border-espresso/15 pb-3 mb-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso">
                  {copy.releasesTitle}
                </h3>
                <span className="text-xs font-mono text-olive">
                  {activeUpdates.length}
                </span>
              </div>

              <HorizontalCardCarousel
                ariaLabel={copy.releasesTitle}
                prevLabel={copy.prevCard}
                nextLabel={copy.nextCard}
              >
                {activeUpdates.map((upd) => (
                  <article
                    key={upd.id}
                    onClick={() => setModalItem({ kind: "update", data: upd })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setModalItem({ kind: "update", data: upd });
                      }
                    }}
                    className="snap-start shrink-0 w-[85%] sm:w-[72%] lg:w-[47%] group cursor-pointer rounded-2xl overflow-hidden bg-ivory border border-espresso/15 hover:border-espresso/30 hover:shadow-sm transition-all flex flex-col sm:flex-row"
                  >
                    {upd.image && (
                      <div className="sm:w-44 h-48 sm:h-auto shrink-0 overflow-hidden bg-cream">
                        <img
                          src={upd.image}
                          alt={lang === "id" ? upd.titleId : upd.titleEn}
                          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] font-semibold bg-olive/15 text-olive px-2.5 py-0.5 rounded-full">
                            <Tag className="w-3 h-3" aria-hidden="true" />
                            {copy.releasesBadge}
                          </span>
                        </div>
                        <h4 className="font-serif text-xl sm:text-2xl font-semibold text-espresso mb-2 group-hover:text-olive transition-colors">
                          {lang === "id" ? upd.titleId : upd.titleEn}
                        </h4>
                        <p className="text-sm text-charcoal/80 leading-relaxed mb-4">
                          {lang === "id" ? upd.descriptionId : upd.descriptionEn}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-espresso/10 flex items-center justify-between gap-2 text-xs text-charcoal/70">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-olive" aria-hidden="true" />
                          <span>
                            {lang === "id"
                              ? upd.availabilityPeriodId
                              : upd.availabilityPeriodEn}
                          </span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-espresso shrink-0" aria-hidden="true" />
                      </div>
                    </div>
                  </article>
                ))}
              </HorizontalCardCarousel>
            </div>
          )}

          {/* 3. PAST EVENTS ARCHIVE */}
          {showArchive && archivedEvents.length > 0 && (
            <div>
              <div className="flex items-center justify-between border-b border-espresso/15 pb-3 mb-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso">
                  {copy.archiveTitle}
                </h3>
                <span className="text-xs font-mono text-olive">
                  {archivedEvents.length}
                </span>
              </div>

              <HorizontalCardCarousel
                ariaLabel={copy.archiveTitle}
                prevLabel={copy.prevCard}
                nextLabel={copy.nextCard}
              >
                {archivedEvents.map((ev) => (
                  <article
                    key={ev.id}
                    onClick={() => setModalItem({ kind: "event", data: ev })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setModalItem({ kind: "event", data: ev });
                      }
                    }}
                    className="snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-[31.5%] group cursor-pointer rounded-2xl overflow-hidden bg-ivory/85 border border-espresso/10 hover:border-espresso/30 transition-all flex flex-col justify-between"
                  >
                    {ev.image && (
                      <div className="h-44 overflow-hidden bg-cream">
                        <img
                          src={ev.image}
                          alt={lang === "id" ? ev.titleId : ev.titleEn}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold text-charcoal/65 border border-espresso/15 px-2.5 py-0.5 rounded-full">
                            <Archive className="w-3 h-3" aria-hidden="true" />
                            {copy.archiveBadge}
                          </span>
                          <span className="text-xs text-olive font-medium">
                            {ev.startDate}
                          </span>
                        </div>
                        <h4 className="font-serif text-xl font-semibold text-espresso mb-2 group-hover:text-olive transition-colors">
                          {lang === "id" ? ev.titleId : ev.titleEn}
                        </h4>
                        <p className="text-sm text-charcoal/75 leading-relaxed mb-4">
                          {lang === "id" ? ev.descriptionId : ev.descriptionEn}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-espresso/10 flex items-center justify-between text-xs text-charcoal/70">
                        <span>{ev.location}</span>
                        <span className="font-semibold text-espresso inline-flex items-center gap-0.5">
                          {copy.detailsCta}
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </HorizontalCardCarousel>
            </div>
          )}

          {/* 4. LATEST FROM INSTAGRAM (@threelogycoffee) */}
          {showInstagram && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-espresso/15 pb-3 mb-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso">
                    {copy.instagramTitle}
                  </h3>
                  <p className="text-xs text-charcoal/70 mt-1">
                    {copy.instagramNote}
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-olive hover:text-espresso underline underline-offset-4"
                >
                  @threelogycoffee
                </a>
              </div>

              <HorizontalCardCarousel
                ariaLabel={copy.instagramTitle}
                prevLabel={copy.prevCard}
                nextLabel={copy.nextCard}
              >
                {instagramPosts.map((post) => (
                  <article
                    key={post.id}
                    onClick={() => setModalItem({ kind: "instagram", data: post })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setModalItem({ kind: "instagram", data: post });
                      }
                    }}
                    className="snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-[31.5%] group cursor-pointer rounded-2xl overflow-hidden bg-ivory border border-espresso/10 hover:border-espresso/30 hover:shadow-sm transition-all flex flex-col justify-between"
                  >
                    <div>
                      {post.thumbnail && (
                        <div className="h-44 overflow-hidden bg-cream">
                          <img
                            src={post.thumbnail}
                            alt={lang === "id" ? post.titleId : post.titleEn}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 mb-2.5 text-[11px]">
                          <span className="uppercase tracking-[0.14em] font-semibold text-olive">
                            {post.tag}
                          </span>
                          <span className="text-charcoal/60">{post.displayDate}</span>
                        </div>
                        <h4 className="font-serif text-xl font-semibold text-espresso mb-2 group-hover:text-olive transition-colors">
                          {lang === "id" ? post.titleId : post.titleEn}
                        </h4>
                        <p className="text-xs sm:text-sm text-charcoal/75 italic line-clamp-3 leading-relaxed">
                          &ldquo;{post.caption}&rdquo;
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-espresso/10 flex items-center justify-between text-xs">
                      <span className="text-charcoal/65">{post.branch}</span>
                      <a
                        href={post.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-semibold text-espresso hover:text-olive"
                      >
                        <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Instagram</span>
                      </a>
                    </div>
                  </article>
                ))}
              </HorizontalCardCarousel>
            </div>
          )}
        </div>
      </div>

      {/* Unified Detail Modal */}
      <AnimatePresence>
        {modalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-espresso/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setModalItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full rounded-2xl bg-ivory border border-espresso/15 p-6 sm:p-7 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setModalItem(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-cream text-espresso flex items-center justify-center hover:bg-espresso hover:text-ivory transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {modalItem.kind === "event" && (
                <>
                  <span className="inline-block text-[10px] uppercase tracking-wider font-semibold bg-cream text-espresso border border-espresso/15 px-2.5 py-0.5 rounded-full mb-3">
                    {modalItem.data.status === "upcoming"
                      ? copy.upcomingBadge
                      : copy.archiveBadge}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso mb-2 pr-8">
                    {lang === "id" ? modalItem.data.titleId : modalItem.data.titleEn}
                  </h3>
                  <p className="text-xs text-charcoal/70 mb-4">
                    {modalItem.data.startDate} · {modalItem.data.location}
                  </p>
                  <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed mb-6">
                    {lang === "id"
                      ? modalItem.data.descriptionId
                      : modalItem.data.descriptionEn}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-espresso/10">
                    <a
                      href={modalItem.data.bookingUrl || BUSINESS_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-5 py-2.5 text-xs font-semibold hover:bg-charcoal transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.whatsappCta}</span>
                    </a>
                    {modalItem.data.instagramUrl && (
                      <a
                        href={modalItem.data.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-cream px-5 py-2.5 text-xs font-semibold text-espresso hover:bg-espresso hover:text-ivory transition-colors"
                      >
                        <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.instagramCta}</span>
                      </a>
                    )}
                  </div>
                </>
              )}

              {modalItem.kind === "update" && (
                <>
                  <span className="inline-block text-[10px] uppercase tracking-wider font-semibold bg-olive/15 text-olive px-2.5 py-0.5 rounded-full mb-3">
                    {copy.releasesBadge}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso mb-2 pr-8">
                    {lang === "id" ? modalItem.data.titleId : modalItem.data.titleEn}
                  </h3>
                  <p className="text-xs text-olive font-medium mb-4">
                    {lang === "id"
                      ? modalItem.data.availabilityPeriodId
                      : modalItem.data.availabilityPeriodEn}
                  </p>
                  <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed mb-6">
                    {lang === "id"
                      ? modalItem.data.descriptionId
                      : modalItem.data.descriptionEn}
                  </p>
                  {modalItem.data.ctaUrl && (
                    <div className="pt-4 border-t border-espresso/10">
                      <a
                        href={modalItem.data.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-5 py-2.5 text-xs font-semibold hover:bg-charcoal transition-colors"
                      >
                        <span>
                          {lang === "id"
                            ? modalItem.data.ctaLabelId
                            : modalItem.data.ctaLabelEn}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </>
              )}

              {modalItem.kind === "instagram" && (
                <>
                  <span className="inline-block text-[10px] uppercase tracking-wider font-semibold text-olive mb-2">
                    @threelogycoffee · {modalItem.data.displayDate}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso mb-3 pr-8">
                    {lang === "id" ? modalItem.data.titleId : modalItem.data.titleEn}
                  </h3>
                  <p className="text-sm sm:text-base text-charcoal/85 italic leading-relaxed mb-4">
                    &ldquo;{modalItem.data.caption}&rdquo;
                  </p>
                  <p className="text-xs text-charcoal/65 mb-6">
                    {modalItem.data.branch}
                  </p>
                  <div className="pt-4 border-t border-espresso/10">
                    <a
                      href={modalItem.data.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-espresso text-ivory px-5 py-2.5 text-xs font-semibold hover:bg-charcoal transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.instagramCta}</span>
                    </a>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
