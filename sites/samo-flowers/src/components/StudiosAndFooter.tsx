"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Instagram, MapPin, Phone, Plus, Send } from "lucide-react";
import { BRAND } from "@/data/brand";
import { TRANSLATIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useIsClient } from "@/lib/useIsClient";

function getTashkentClockInfo() {
  const now = new Date();
  const totalMinutes = ((now.getUTCHours() + 5) % 24) * 60 + now.getUTCMinutes();
  const h = Math.floor(totalMinutes / 60)
    .toString()
    .padStart(2, "0");
  const m = (totalMinutes % 60).toString().padStart(2, "0");
  const isOpen = totalMinutes >= 9 * 60 || totalMinutes < 1 * 60;
  return { clock: `${h}:${m}`, isOpen };
}

export function StudiosAndFooter() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { scrollToHash } = useSmoothScroll();
  const mounted = useIsClient();

  const [eventTypeIdx, setEventTypeIdx] = useState(0);
  const [eventDate, setEventDate] = useState("");
  const [eventVolume, setEventVolume] = useState("");
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((n) => n + 1), 30000);
    return () => window.clearInterval(id);
  }, []);

  void tick;
  const clockInfo = mounted
    ? getTashkentClockInfo()
    : { clock: "14:00", isOpen: true };

  const studioMeta = BRAND.studio;
  const studioCopy = t.studios.studio;
  const activeTelegramSlug = BRAND.defaultTelegramOrderHandle;

  const buildBrief = () => {
    return [
      `SAMO FLOWERS — ${t.studios.eventsTitle}`,
      `${t.studios.briefBranch}: ${studioCopy.name} (${studioMeta.telegramHandle})`,
      `${t.studios.briefFormat}: ${t.studios.eventTypes[eventTypeIdx] ?? t.studios.eventTypes[0]}`,
      eventDate.trim() ? `${t.studios.briefDate}: ${eventDate.trim()}` : null,
      eventVolume.trim()
        ? `${t.studios.briefScale}: ${eventVolume.trim()}`
        : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBrief());
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      // Clipboard blocked in frame
    }
  };

  return (
    <>
      <section
        id="studios"
        className="relative border-t border-[#171314]/[0.08] bg-[#FAF7F2] py-24 text-[#171314] sm:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Quiet Header + Live Tashkent Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-4 border-b border-[#171314]/[0.09] pb-8 md:flex-row md:items-end"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8C5E3E]">
                {t.studios.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.01em] sm:text-5xl">
                {t.studios.title}
              </h2>
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#665C5E] tabular-nums">
              {t.studios.tashkentTimePrefix} {clockInfo.clock} ·{" "}
              <span className={clockInfo.isOpen ? "text-[#3B5648]" : "text-[#665C5E]"}>
                {clockInfo.isOpen ? t.studios.openNow : t.studios.opensLater}
              </span>
            </p>
          </motion.div>

          {/* Boutique Location + Bespoke Brief */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Boutique Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between bg-[#F3EDE6] p-7 sm:p-10 lg:col-span-6"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C5E3E]">
                  {studioCopy.district} · {studioMeta.hours}
                </p>
                <h3 className="mt-2 font-display text-3xl font-normal">
                  {studioCopy.name}
                </h3>
                <p className="mt-3 text-base text-[#171314]">{studioCopy.address}</p>
                <p className="mt-1 text-xs text-[#665C5E]">
                  {studioCopy.landmark}
                </p>

                <div className="mt-8 border-t border-[#171314]/[0.09] pt-7">
                  <a
                    href={`tel:${studioMeta.phonePrimaryRaw}`}
                    className="inline-flex items-center gap-2.5 bg-[#171314] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:bg-[#8C5E3E]"
                  >
                    <Phone className="h-3.5 w-3.5 stroke-[1.5]" />
                    {studioMeta.phonePrimaryDisplay}
                  </a>

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs">
                    <a
                      href={studioMeta.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-b border-[#171314]/25 pb-1 font-mono text-[11px] text-[#171314] transition-colors hover:border-[#8C5E3E] hover:text-[#8C5E3E]"
                    >
                      <Send className="h-3 w-3 stroke-[1.5] text-[#8C5E3E]" />
                      {studioMeta.telegramHandle}
                    </a>
                    <a
                      href={studioMeta.channelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-b border-[#171314]/25 pb-1 font-mono text-[11px] text-[#171314] transition-colors hover:border-[#8C5E3E] hover:text-[#8C5E3E]"
                    >
                      <Send className="h-3 w-3 stroke-[1.5] text-[#8C5E3E]" />
                      {studioMeta.channelHandle}
                    </a>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-b border-[#171314]/25 pb-1 font-mono text-[11px] text-[#171314] transition-colors hover:border-[#8C5E3E] hover:text-[#8C5E3E]"
                    >
                      <Instagram className="h-3 w-3 stroke-[1.5] text-[#8C5E3E]" />
                      {BRAND.instagramHandle}
                    </a>
                    <a
                      href={studioMeta.mapQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-b border-[#171314]/20 pb-1 font-mono text-[11px] text-[#665C5E] transition-colors hover:border-[#171314] hover:text-[#171314]"
                    >
                      <MapPin className="h-3 w-3 stroke-[1.5]" />
                      {t.studios.mapBtn}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Bespoke Bridal & Luxury Order Brief */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between bg-[#F3EDE6] p-7 sm:p-10 lg:col-span-6"
            >
              <div>
                <h3 className="font-display text-2xl font-normal sm:text-3xl">
                  {t.studios.eventsTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#665C5E]">
                  {t.studios.eventsDesc}
                </p>

                <div className="mt-6 flex flex-wrap gap-5 border-b border-[#171314]/[0.09] pb-3">
                  {t.studios.eventTypes.map((type, idx) => (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={eventTypeIdx === idx}
                      onClick={() => setEventTypeIdx(idx)}
                      className={`pb-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                        eventTypeIdx === idx
                          ? "border-b border-[#171314] font-medium text-[#171314]"
                          : "text-[#665C5E] hover:text-[#171314]"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder={t.studios.datePlaceholder}
                    className="bg-[#FAF7F2] px-4 py-3 text-sm text-[#171314] placeholder:text-[#665C5E]/65 transition-colors focus:outline-none"
                  />
                  <input
                    type="text"
                    value={eventVolume}
                    onChange={(e) => setEventVolume(e.target.value)}
                    placeholder={t.studios.volumePlaceholder}
                    className="bg-[#FAF7F2] px-4 py-3 text-sm text-[#171314] placeholder:text-[#665C5E]/65 transition-colors focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => {
                    window.open(
                      `https://t.me/${activeTelegramSlug}?text=${encodeURIComponent(
                        buildBrief()
                      )}`,
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                  className="inline-flex items-center gap-2 bg-[#171314] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:bg-[#8C5E3E]"
                >
                  <Send className="h-3.5 w-3.5 stroke-[1.5]" />
                  {t.studios.sendBriefTelegram}
                </button>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1.5 border-b border-[#171314]/30 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#171314] transition-colors hover:border-[#8C5E3E] hover:text-[#8C5E3E]"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#3B5648]" />
                      {t.studios.copiedBrief}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 stroke-[1.5]" />
                      {t.studios.copyBrief}
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Open Editorial FAQ — Whisper Hairlines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-24 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8C5E3E]">
                {t.studios.faqEyebrow}
              </p>
              <h3 className="mt-2 font-display text-3xl font-normal">
                {t.studios.faqTitle}
              </h3>
            </div>
            <div className="divide-y divide-[#171314]/[0.1] border-y border-[#171314]/[0.1] lg:col-span-8">
              {t.studios.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-0.5 text-left"
                    >
                      <span className="font-display text-xl font-normal sm:text-2xl">
                        {item.q}
                      </span>
                      <Plus
                        className={`h-4 w-4 shrink-0 stroke-[1.25] text-[#665C5E] transition-transform duration-300 ${
                          isOpen ? "rotate-45 text-[#171314]" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 pr-10 text-sm leading-relaxed text-[#665C5E]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quiet Architectural Maison Footer */}
      <footer className="bg-[#171314] pt-20 pb-20 text-[#FAF7F2] lg:pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 border-b border-[#FAF7F2]/[0.08] pb-14 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="max-w-md font-display text-2xl font-normal leading-snug text-[#FAF7F2]">
                {t.footer.statement}
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B58863]">
                {t.footer.demoNote}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 text-xs sm:grid-cols-3 md:col-span-6">
              <div className="space-y-3">
                <a
                  href="#runway"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash("#runway");
                  }}
                  className="block text-[#FAF7F2]/70 transition-colors hover:text-[#FAF7F2]"
                >
                  {t.nav.runway}
                </a>
                <a
                  href="#archive"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash("#archive");
                  }}
                  className="block text-[#FAF7F2]/70 transition-colors hover:text-[#FAF7F2]"
                >
                  {t.nav.archive}
                </a>
                <a
                  href="#lab"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash("#lab");
                  }}
                  className="block text-[#FAF7F2]/70 transition-colors hover:text-[#FAF7F2]"
                >
                  {t.nav.lab}
                </a>
                <a
                  href="#protocol"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash("#protocol");
                  }}
                  className="block text-[#FAF7F2]/70 transition-colors hover:text-[#FAF7F2]"
                >
                  {t.nav.protocol}
                </a>
                <a
                  href="#studios"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash("#studios");
                  }}
                  className="block text-[#FAF7F2]/70 transition-colors hover:text-[#FAF7F2]"
                >
                  {t.nav.studios}
                </a>
              </div>

              <div className="space-y-2.5 text-[#FAF7F2]/70">
                <p className="font-mono text-[11px] text-[#FAF7F2]">
                  {studioCopy.address}
                </p>
                <a
                  href={`tel:${studioMeta.phonePrimaryRaw}`}
                  className="block font-mono text-[11px] transition-colors hover:text-[#FAF7F2]"
                >
                  {studioMeta.phonePrimaryDisplay}
                </a>
                <p className="font-mono text-[10px] tracking-wider text-[#FAF7F2]/45">
                  {BRAND.dailyHours}
                </p>
              </div>

              <div className="space-y-3 text-[#FAF7F2]/75">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#B58863]"
                >
                  <Instagram className="h-3.5 w-3.5 stroke-[1.5]" />
                  {BRAND.instagramHandle}
                </a>
                <a
                  href={BRAND.telegramMainUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-[#B58863]"
                >
                  <Send className="h-3.5 w-3.5 stroke-[1.5]" />
                  {BRAND.telegramMainHandle}
                </a>
                <a
                  href={BRAND.telegramChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-[#B58863]"
                >
                  <Send className="h-3.5 w-3.5 stroke-[1.5]" />
                  {BRAND.telegramChannelHandle}
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden py-10 text-center">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.1rem,9.2vw,8.4rem)] font-normal uppercase leading-[0.9] tracking-[0.06em] whitespace-nowrap text-[#FAF7F2]/92 select-none"
            >
              SAMO FLOWERS
            </motion.p>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FAF7F2]/45 sm:flex-row">
            <span>{t.footer.copyright}</span>
            <span>{BRAND.dailyHours}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
