"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CONTENTS_ORDER, ISSUE_COPY, SECTION_PAGES } from "@/data/issue";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { motion } from "framer-motion";
import { EASE_OUT, Reveal } from "@/components/ui";

const THUMBS: Record<(typeof CONTENTS_ORDER)[number], string> = {
  stories: "/images/mag-dopamine-couture.jpg",
  edit: "/images/mag-pink-dream.jpg",
  "gift-guide": "/images/mag-first-sight.jpg",
  backstage: "/images/mag-dutch-collection.jpg",
  society: "/images/mag-banquet-runner.jpg",
  colophon: "/images/mag-hero-peonies.jpg",
};

export function Contents() {
  const { lang } = useLanguage();
  const c = ISSUE_COPY[lang];
  const { scrollToHash } = useSmoothScroll();

  return (
    <section id="contents" className="bg-paper-deep py-16 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        <Reveal className="lg:col-span-4">
          <div className="flex items-center justify-between text-ink-soft lg:block">
            <span className="label">{c.contents.kicker}</span>
            <span className="folio lg:mt-2 lg:block">{SECTION_PAGES.contents}</span>
          </div>
          <h2 className="mt-4 font-display text-[52px] leading-[0.95] font-normal tracking-[-0.025em] italic sm:text-[72px] lg:mt-8 lg:text-[96px]">
            {c.contents.title}
          </h2>
          <p className="mt-5 text-[17px] text-ink-soft">{c.issue.label}</p>
        </Reveal>

        <ol className="lg:col-span-8">
          {CONTENTS_ORDER.map((id, i) => (
            <motion.li
              key={id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: EASE_OUT }}
              className="border-t border-ink/12 last:border-b"
            >
                <button
                  type="button"
                  onClick={() => scrollToHash(`#${id}`)}
                  className="group flex w-full items-center gap-4 py-5 text-left sm:gap-6 lg:py-6"
                >
                  <span className="folio w-8 shrink-0 text-[16px] text-peony sm:w-12 sm:text-[20px]">
                    {SECTION_PAGES[id]}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[28px] leading-[1.05] tracking-[-0.01em] transition-transform duration-500 group-hover:translate-x-2 sm:text-[40px] lg:text-[46px]">
                      {c.contents.items[id].title}
                    </span>
                    <span className="mt-1 block text-[15px] text-ink-soft sm:text-[16px]">
                      {c.contents.items[id].dek}
                    </span>
                  </span>
                  <span className="relative hidden h-20 w-16 shrink-0 overflow-hidden lg:block">
                    <span className="absolute inset-0 origin-right scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100">
                      <Image src={THUMBS[id]} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 stroke-[1.3] text-ink-soft transition-colors group-hover:text-peony" />
                </button>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
