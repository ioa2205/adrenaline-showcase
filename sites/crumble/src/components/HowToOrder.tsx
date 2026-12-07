"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { telegramOrderLink } from "@/data/brand";
import { Reveal } from "@/components/Reveal";

export function HowToOrder() {
  const { t } = useLanguage();
  return (
    <section id="order" aria-labelledby="order-title" className="relative bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-crimson">{t.how.eyebrow}</p>
          <h2 id="order-title" className="display mt-3 text-[clamp(2rem,7vw,4.6rem)] text-espresso">
            {t.how.title}
          </h2>
        </Reveal>

        <ol className="mt-12 grid gap-0 md:grid-cols-3 md:gap-8 lg:gap-10">
          {t.how.steps.map((step, i) => (
            <Reveal as="li" key={i} delay={i * 0.08} className="relative py-7 md:py-0">
              {i > 0 && <span aria-hidden className="hairline absolute inset-x-0 top-0 text-espresso md:hidden" />}
              <span className="font-display text-[4.5rem] font-bold leading-none tracking-[-0.06em] text-crimson/90 tabular-nums sm:text-[6rem]">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.03em] text-espresso">{step.title}</h3>
              <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">{step.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-16 rounded-[2rem] bg-cream p-6 sm:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-espresso">{t.how.codewordsTitle}</h3>
            <p className="text-sm text-muted">{t.how.codewordsLead}</p>
          </div>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {t.how.codewords.map((c) => (
              <li key={c.word}>
                <a
                  href={telegramOrderLink(c.word)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start justify-between gap-3 rounded-2xl bg-paper p-4 transition-colors hover:bg-crimson hover:text-cream"
                >
                  <span>
                    <span className="block font-display text-[15px] font-bold tracking-[0.02em] text-crimson group-hover:text-cream">
                      «{c.word}»
                    </span>
                    <span className="mt-1 block text-[13px] text-muted group-hover:text-cream/80">{c.text}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-crimson transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cream" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
