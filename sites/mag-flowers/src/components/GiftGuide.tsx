"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import { BRAND } from "@/data/brand";
import {
  CATALOG,
  EditionItem,
  EditionSizeOption,
  GUIDE_TAGS,
  GuideOccasion,
  GuideRecipient,
  SizeKey,
} from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { BUDGET_RANGES, BudgetKey, ISSUE_COPY, SECTION_PAGES } from "@/data/issue";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildEditionLineId, useCart } from "@/context/CartContext";
import { QuantityStepper } from "@/components/QuantityStepper";
import { EASE_OUT, SectionHeader } from "@/components/ui";
import { buildCartPayload } from "@/lib/edition";

interface GiftGuideProps {
  onInspect: (item: EditionItem, size: SizeKey) => void;
}

interface Answers {
  recipient?: GuideRecipient;
  occasion?: GuideOccasion;
  budget?: BudgetKey;
}

interface Match {
  item: EditionItem;
  size: EditionSizeOption;
  score: number;
}

const RECIPIENTS: GuideRecipient[] = ["love", "mother", "colleague", "self"];
const OCCASIONS: GuideOccasion[] = ["birthday", "proposal", "newyear", "justbecause"];
const BUDGETS: BudgetKey[] = ["b1", "b2", "b3", "b4"];
const LETTERS = ["A", "B", "C", "D"];

/** Best size of each edition for the budget, scored by budget fit, occasion and recipient. */
function findMatches(answers: Required<Answers>): Match[] {
  const [min, max] = BUDGET_RANGES[answers.budget];
  const scored = CATALOG.map((item) => {
    const inRange = item.sizes.filter((s) => s.price >= min && s.price < max);
    const size =
      inRange.length > 0
        ? inRange.reduce((a, b) => (b.price > a.price ? b : a))
        : item.sizes.reduce((a, b) => {
            const da = a.price < min ? min - a.price : a.price - max;
            const db = b.price < min ? min - b.price : b.price - max;
            return db < da ? b : a;
          });
    const tags = GUIDE_TAGS[item.id];
    const distance = inRange.length > 0 ? 0 : Math.abs(size.price < min ? min - size.price : size.price - max);
    let score = inRange.length > 0 ? 6 : 6 - Math.min(6, distance / 250_000);
    // A bouquet made for fewer occasions/recipients is the more specific (better) answer.
    if (tags?.occasions.includes(answers.occasion)) score += 3 + 1 / tags.occasions.length;
    if (tags?.recipients.includes(answers.recipient)) score += 2 + 0.5 / tags.recipients.length;
    if (item.badge === "deal") score += 0.2;
    return { item, size, score };
  });
  // Budget is a hard limit: suggest only bouquets that fit it, and fall back to
  // the nearest prices only when nothing in the issue fits.
  const fitting = scored.filter((m) => m.size.price >= min && m.size.price < max);
  return (fitting.length > 0 ? fitting : scored).sort((a, b) => b.score - a.score).slice(0, 3);
}

export function GiftGuide({ onInspect }: GiftGuideProps) {
  const { lang } = useLanguage();
  const c = ISSUE_COPY[lang];
  const g = c.guide;
  const t = TRANSLATIONS[lang];
  const { addItem, updateQuantity, getLineQuantity } = useCart();

  const [answers, setAnswers] = useState<Answers>({});
  const step = !answers.recipient ? 0 : !answers.occasion ? 1 : !answers.budget ? 2 : 3;

  const matches = useMemo(
    () =>
      answers.recipient && answers.occasion && answers.budget
        ? findMatches(answers as Required<Answers>)
        : [],
    [answers]
  );

  const back = () => {
    setAnswers((prev) =>
      prev.budget
        ? { recipient: prev.recipient, occasion: prev.occasion }
        : prev.occasion
          ? { recipient: prev.recipient }
          : {}
    );
  };

  const questions = [
    {
      q: g.recipientQ,
      options: RECIPIENTS.map((k) => ({ key: k, label: g.recipients[k] })),
      pick: (k: string) => setAnswers({ recipient: k as GuideRecipient }),
    },
    {
      q: g.occasionQ,
      options: OCCASIONS.map((k) => ({ key: k, label: g.occasions[k] })),
      pick: (k: string) => setAnswers((p) => ({ ...p, occasion: k as GuideOccasion })),
    },
    {
      q: g.budgetQ,
      options: BUDGETS.map((k) => ({ key: k, label: g.budgets[k] })),
      pick: (k: string) => setAnswers((p) => ({ ...p, budget: k as BudgetKey })),
    },
  ];

  const answerLines = [
    answers.recipient ? `${g.answerRecipient}: ${g.recipients[answers.recipient]}` : null,
    answers.occasion ? `${g.answerOccasion}: ${g.occasions[answers.occasion]}` : null,
    answers.budget ? `${g.answerBudget}: ${g.budgets[answers.budget]}` : null,
  ].filter(Boolean) as string[];

  const customHref = `https://t.me/${BRAND.telegramOrderHandle}?text=${encodeURIComponent(
    [g.customHeader, "──────────────────", ...answerLines].join("\n")
  )}`;

  const [best, ...also] = matches;

  return (
    <section id="gift-guide" className="bg-paper-deep py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionHeader folio={SECTION_PAGES["gift-guide"]} kicker={g.kicker} title={g.title} dek={g.dek} />

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Progress & answers so far */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`h-[3px] flex-1 transition-colors duration-500 ${i < step ? "bg-peony" : "bg-ink/12"}`}
                />
              ))}
            </div>
            <p className="label mt-4 text-ink-soft" aria-live="polite">
              {step < 3 ? `${g.question} ${step + 1} ${g.of} 3` : g.resultKicker}
            </p>
            {answerLines.length > 0 && (
              <ul className="mt-5 space-y-1.5 text-[16px]">
                {answerLines.map((line) => (
                  <li key={line} className="text-ink-soft">
                    {line}
                  </li>
                ))}
              </ul>
            )}
            {step > 0 && (
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                <button
                  type="button"
                  onClick={back}
                  className="label inline-flex h-10 items-center gap-2 text-ink transition-colors hover:text-peony"
                >
                  <ArrowLeft className="h-4 w-4 stroke-[1.5]" />
                  {g.back}
                </button>
                <button
                  type="button"
                  onClick={() => setAnswers({})}
                  className="label inline-flex h-10 items-center gap-2 text-ink-soft transition-colors hover:text-peony"
                >
                  <RotateCcw className="h-4 w-4 stroke-[1.5]" />
                  {g.restart}
                </button>
              </div>
            )}
          </div>

          {/* Question or result */}
          <div className="min-w-0 lg:col-span-8">
            <AnimatePresence mode="wait" initial={false}>
              {step < 3 ? (
                <motion.div
                  key={`q-${step}`}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                >
                  <h3 className="font-display text-[34px] leading-[1.05] italic sm:text-[48px]">
                    {questions[step].q}
                  </h3>
                  <ul className="mt-6">
                    {questions[step].options.map((opt, i) => (
                      <li key={opt.key} className="border-t border-ink/12 last:border-b">
                        <button
                          type="button"
                          onClick={() => questions[step].pick(opt.key)}
                          className="group flex w-full items-center gap-5 py-4 text-left sm:py-5"
                        >
                          <span className="folio w-6 text-[18px] text-peony">{LETTERS[i]}</span>
                          <span className="flex-1 font-display text-[26px] leading-[1.1] transition-transform duration-500 group-hover:translate-x-2 sm:text-[34px]">
                            {opt.label}
                          </span>
                          <ArrowRight className="h-5 w-5 stroke-[1.3] text-ink-soft opacity-0 transition-opacity group-hover:opacity-100" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : (
                best && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.5, ease: EASE_OUT }}
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:gap-8">
                      <button
                        type="button"
                        onClick={() => onInspect(best.item, best.size.key)}
                        aria-label={best.item[lang].name}
                        className="group relative aspect-[4/5] w-full overflow-hidden bg-paper-deep"
                      >
                        <Image
                          src={best.item.image}
                          alt={best.item[lang].name}
                          fill
                          sizes="(max-width: 640px) 100vw, 360px"
                          className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]"
                        />
                      </button>
                      <div className="flex flex-col justify-end">
                        <p className="label text-peony">{g.resultKicker}</p>
                        <h3 className="mt-2 font-display text-[32px] leading-[1.05] sm:text-[40px]">
                          {best.item[lang].name}
                        </h3>
                        <p className="mt-3 text-[16px] leading-[1.5] text-ink-soft">{best.item[lang].subtitle}</p>
                        <p className="tabular mt-4 flex flex-wrap items-baseline gap-x-3">
                          <span className="label text-ink-soft">
                            {g.sizeNote} {best.size.key}
                          </span>
                          {best.size.originalPrice && (
                            <span className="text-[15px] text-ink-soft line-through">
                              {formatPrice(best.size.originalPrice, lang)}
                            </span>
                          )}
                          <span className="font-display text-[28px]">{formatPrice(best.size.price, lang)}</span>
                        </p>
                        <div className="mt-5 flex items-center gap-4">
                          <div className="min-w-0 flex-1">
                            <QuantityStepper
                              qty={getLineQuantity(buildEditionLineId(best.item.id, best.size.key))}
                              addLabel={t.catalog.addToBag}
                              inBagLabel={t.catalog.inBagLabel}
                              removeAriaLabel={t.catalog.removeOne}
                              addAriaLabel={t.catalog.addToBag}
                              onAdd={() => addItem(buildCartPayload(best.item, best.size.key, lang))}
                              onDecrement={() =>
                                updateQuantity(buildEditionLineId(best.item.id, best.size.key), -1)
                              }
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => onInspect(best.item, best.size.key)}
                            className="label shrink-0 underline decoration-1 underline-offset-[6px] hover:text-peony"
                          >
                            {g.details}
                          </button>
                        </div>
                      </div>
                    </div>

                    {also.length > 0 && (
                      <div className="mt-10">
                        <p className="label text-ink-soft">{g.alsoKicker}</p>
                        <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {also.map((m) => (
                            <li key={m.item.id}>
                              <button
                                type="button"
                                onClick={() => onInspect(m.item, m.size.key)}
                                className="group flex w-full items-center gap-4 bg-paper/70 p-3 text-left transition-colors hover:bg-paper"
                              >
                                <span className="relative h-20 w-16 shrink-0 overflow-hidden">
                                  <Image src={m.item.image} alt="" fill sizes="64px" className="object-cover" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block font-display text-[19px] leading-[1.15] group-hover:text-peony">
                                    {m.item[lang].name}
                                  </span>
                                  <span className="tabular mt-1 block text-[14px] text-ink-soft">
                                    {m.size.key} · {formatPrice(m.size.price, lang)}
                                  </span>
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                )
              )}
            </AnimatePresence>

            {/* Made to your budget */}
            <div className="mt-10 flex flex-col gap-4 bg-paper p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="max-w-lg">
                <p className="font-display text-[24px] leading-[1.1]">{g.customTitle}</p>
                <p className="mt-2 text-[15px] leading-[1.5] text-ink-soft">{g.customDek}</p>
              </div>
              <a
                href={customHref}
                target="_blank"
                rel="noopener noreferrer"
                className="label inline-flex h-12 shrink-0 items-center justify-center gap-2 bg-midnight px-6 text-paper transition-colors hover:bg-peony"
              >
                {g.customCta}
                <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
