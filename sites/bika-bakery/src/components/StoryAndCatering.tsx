"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Check, Copy, Phone, Send, Sparkles } from "lucide-react";
import {
  BRAND,
  formatDdMmYyyy,
  getOffsetTashkentIso,
  getTashkentNowParts,
  getUpcomingWeekendIso,
} from "@/data/brand";
import { TRANSLATIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { useIsClient } from "@/lib/useIsClient";

const GUEST_PRESETS = ["15", "30", "50", "100+"];

export function StoryAndCatering() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const mounted = useIsClient();

  const [eventIdx, setEventIdx] = useState(0);
  const [guests, setGuests] = useState("30");
  const [eventDate, setEventDate] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errorText, setErrorText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const minDateIso = mounted ? getTashkentNowParts().todayIso : undefined;

  const buildCateringMessage = () => {
    const chosenEvent = t.story.eventTypes[eventIdx] ?? t.story.eventTypes[0];
    return [
      t.story.telegramHeader,
      "──────────────────",
      `${t.story.eventTypeLabel}: ${chosenEvent}`,
      guests.trim() ? `${t.story.guestsLabel}: ${guests.trim()}` : null,
      eventDate.trim()
        ? `${t.story.dateLabel}: ${formatDdMmYyyy(eventDate.trim())}`
        : null,
      contactName.trim() ? `${t.story.nameLabel}: ${contactName.trim()}` : null,
      `${t.story.phoneLabel.replace(" *", "")}: ${phone.trim()}`,
      notes.trim() ? `${t.story.notesLabel}: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmitCatering = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9) {
      setErrorText(t.story.validationError);
      return;
    }
    setErrorText(null);
    window.open(
      `https://t.me/${BRAND.telegramOrderHandle}?text=${encodeURIComponent(
        buildCateringMessage()
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyCatering = async () => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9) {
      setErrorText(t.story.validationError);
      return;
    }
    setErrorText(null);
    try {
      await navigator.clipboard.writeText(buildCateringMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="story"
      className="scroll-mt-20 bg-[#FBF7F4] py-20 text-[#211514] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Heritage & Cookbook Row */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-6"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E182B] sm:text-[11px]">
                {t.story.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium leading-[1.08] tracking-tight text-[#231412] sm:text-5xl">
                {t.story.title}
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[#6F5A57] sm:text-base">
              <p>{t.story.p1}</p>
              <p>{t.story.p2}</p>
            </div>

            {/* Cookbook Feature Block */}
            <div className="flex items-start gap-4 bg-[#F6E5E8] p-5 sm:p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#6E182B] text-[#FBF7F4]">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E182B]">
                  {t.story.cookbookEyebrow}
                </p>
                <p className="mt-0.5 font-display text-xl font-medium text-[#231412]">
                  {t.story.cookbookTitle} · {t.story.cookbookAuthor}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6F5A57] sm:text-sm">
                  {t.story.cookbookDesc}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.5,
              delay: 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4ECE6] lg:col-span-6"
          >
            <Image
              src="/images/atelier-catering.png"
              alt="Bika Bakery — Catering & Dessert Table"
              fill
              sizes="(max-width: 1024px) 92vw, 680px"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Catering & Custom Table Request Builder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 bg-[#F4ECE6] p-6 sm:mt-16 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E182B] sm:text-[11px]">
                <Sparkles className="h-3.5 w-3.5 text-[#E87EA1]" />
                {t.story.cateringEyebrow}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-[#231412] sm:text-4xl">
                {t.story.cateringTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6F5A57]">
                {t.story.cateringDesc}
              </p>

              <div className="mt-6 border-t border-[#6E182B]/14 pt-5">
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#6E182B] transition-opacity hover:opacity-75"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.story.callDirectlyBtn}</span>
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmitCatering}
              noValidate
              className="space-y-4 lg:col-span-7"
            >
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]">
                  {t.story.eventTypeLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {t.story.eventTypes.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={eventIdx === idx}
                      onClick={() => setEventIdx(idx)}
                      className={`px-3 py-2 font-mono text-[11px] transition-colors ${
                        eventIdx === idx
                          ? "bg-[#6E182B] font-medium text-[#FBF7F4]"
                          : "bg-[#FBF7F4] text-[#6F5A57] hover:text-[#211514]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="catering-guests"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]"
                  >
                    {t.story.guestsLabel}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {GUEST_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        aria-pressed={guests === preset}
                        onClick={() => setGuests(preset)}
                        className={`px-2.5 py-2 font-mono text-[11px] tabular-nums transition-colors ${
                          guests === preset
                            ? "bg-[#231412] font-medium text-[#FBF7F4]"
                            : "bg-[#FBF7F4] text-[#6F5A57] hover:text-[#211514]"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                    <input
                      id="catering-guests"
                      type="text"
                      inputMode="numeric"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="min-w-[68px] flex-1 bg-[#FBF7F4] px-3 py-2 text-sm tabular-nums text-[#211514] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label
                      htmlFor="catering-date"
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]"
                    >
                      {t.story.dateLabel}
                    </label>
                    {eventDate && (
                      <span className="font-mono text-[10px] font-medium tabular-nums text-[#6E182B]">
                        {formatDdMmYyyy(eventDate)}
                      </span>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    {mounted && (
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEventDate(getUpcomingWeekendIso())}
                          className="bg-[#FBF7F4] px-2.5 py-1.5 font-mono text-[10px] text-[#6F5A57] transition-colors hover:bg-[#F6E5E8] hover:text-[#6E182B]"
                        >
                          {t.story.quickWeekend}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEventDate(getOffsetTashkentIso(7))}
                          className="bg-[#FBF7F4] px-2.5 py-1.5 font-mono text-[10px] text-[#6F5A57] transition-colors hover:bg-[#F6E5E8] hover:text-[#6E182B]"
                        >
                          {t.story.quickNextWeek}
                        </button>
                      </div>
                    )}
                    <input
                      id="catering-date"
                      type="date"
                      min={minDateIso}
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-[#FBF7F4] px-3.5 py-2 text-sm text-[#211514] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="catering-name"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]"
                  >
                    {t.story.nameLabel}
                  </label>
                  <input
                    id="catering-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={t.story.namePlaceholder}
                    className="w-full bg-[#FBF7F4] px-3.5 py-2.5 text-sm text-[#211514] placeholder:text-[#6F5A57]/60 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="catering-phone"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]"
                  >
                    {t.story.phoneLabel}
                  </label>
                  <input
                    id="catering-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setErrorText(null);
                    }}
                    placeholder={t.story.phonePlaceholder}
                    className="w-full bg-[#FBF7F4] px-3.5 py-2.5 text-sm text-[#211514] placeholder:text-[#6F5A57]/60 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="catering-notes"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]"
                >
                  {t.story.notesLabel}
                </label>
                <textarea
                  id="catering-notes"
                  rows={2}
                  maxLength={240}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.story.notesPlaceholder}
                  className="w-full bg-[#FBF7F4] px-3.5 py-2.5 text-sm text-[#211514] placeholder:text-[#6F5A57]/60 focus:bg-white focus:outline-none"
                />
              </div>

              {errorText && (
                <p
                  role="alert"
                  className="bg-[#6E182B]/10 px-3.5 py-2.5 text-xs font-medium text-[#6E182B]"
                >
                  {errorText}
                </p>
              )}

              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 bg-[#6E182B] px-6 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#FBF7F4] transition-colors hover:bg-[#541120]"
                >
                  <Send className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.story.submitTelegramBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyCatering}
                  className="inline-flex h-12 items-center justify-center gap-2 bg-[#FBF7F4] px-5 font-mono text-xs uppercase tracking-[0.12em] text-[#211514] transition-colors hover:bg-[#F6E5E8]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2C7A4B]" />
                      <span>{t.story.copiedInquiry}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t.story.copyInquiryBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
