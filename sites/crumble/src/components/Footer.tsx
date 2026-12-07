"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { BRAND } from "@/data/brand";
import { Reveal } from "@/components/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const WORDMARK = "Crumble".split("");

export function Footer() {
  const { t } = useLanguage();
  const { scrollToTop } = useSmoothScroll();
  const links = [
    { label: t.footer.orders, handle: `@${BRAND.telegramOrderHandle}`, href: BRAND.telegramOrderUrl },
    { label: t.footer.channel, handle: `@${BRAND.telegramChannelHandle}`, href: BRAND.telegramChannelUrl },
    { label: t.footer.instagram, handle: `@${BRAND.instagramHandle}`, href: BRAND.instagramUrl },
  ];
  const year = 2026;

  return (
    <footer className="velvet relative overflow-hidden text-cream">
      <div className="mx-auto max-w-[1400px] px-5 pb-8 pt-20 sm:px-8 sm:pt-28">
        <Reveal>
          <p className="max-w-3xl font-display text-[clamp(1.4rem,4.2vw,2.8rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
            {t.footer.manifesto}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <ul className="grid gap-0 sm:max-w-xl">
            {links.map((l, i) => (
              <li key={l.href} className="relative">
                {i > 0 && <span aria-hidden className="hairline absolute inset-x-0 top-0" />}
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="text-sm text-cream/60">{l.label}</span>
                  <span className="flex items-center gap-2 font-display text-lg font-semibold tracking-[-0.02em]">
                    {l.handle}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 text-sm text-cream/70 md:items-end md:text-right">
            <span>{t.footer.delivery}</span>
            <span>{t.footer.payments}</span>
            <span className="text-[12px] text-cream/45">
              © {year} {t.footer.rights}
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="mt-3 flex h-11 w-fit items-center gap-2 rounded-full bg-white/10 px-4 text-[13px] font-medium text-cream hover:bg-white/15"
            >
              <ArrowUp className="h-4 w-4" />
              {t.footer.toTop}
            </button>
          </div>
        </div>
      </div>

      {/* Full wordmark, edge to edge: letters are spread to the container width and rise in on arrival. */}
      <div aria-hidden className="relative select-none">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="@container pb-[max(1rem,2.4cqw,env(safe-area-inset-bottom))]">
            <motion.div
              className="flex justify-between overflow-hidden py-[0.07em] font-display font-extrabold leading-[0.8] text-cream"
              style={{ fontSize: "17.6cqw" }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.35 }}
            >
              {WORDMARK.map((ch, i) => (
                <motion.span
                  key={i}
                  className="block"
                  variants={{
                    hidden: { y: "112%" },
                    show: { y: "0%", transition: { duration: 1, ease: EASE, delay: i * 0.055 } },
                  }}
                  whileHover={{ y: "-7%", transition: { type: "spring", stiffness: 380, damping: 18 } }}
                >
                  {ch}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
