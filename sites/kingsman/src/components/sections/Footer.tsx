"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BRAND } from "@/data/brand";
import { seamSources } from "@/lib/seam";
import { useLang } from "@/state/lang";
import { goTo } from "@/state/ui";

/** Colophon: every verified contact, and the wordmark sewn shut as the page ends. */
export function Footer() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  useEffect(() => seamSources.add({ el: ref.current!, get: () => "classic" }), []);

  // The thread is pulled through the wordmark as the footer arrives.
  const { scrollYProgress } = useScroll({ target: mark, offset: ["start end", "end end"] });
  const clip = useTransform(scrollYProgress, (v) => `inset(0 ${((1 - v) * 100).toFixed(2)}% 0 0)`);

  const col = "col-span-2 md:col-span-4 lg:col-span-3";
  const link = "stitch-link";
  return (
    <footer ref={ref} data-theme="classic" className="surface relative overflow-clip pt-24 md:pt-32">
      <div className="k-grid gap-y-12">
        <div className={col}>
          <h2 className="t-micro text-[var(--fg-2)]">{t.footer.order}</h2>
          <ul className="t-body mt-4 space-y-2">
            <li>
              <a className={link} href={`https://t.me/${BRAND.telegram.manager}`} target="_blank" rel="noopener noreferrer">
                @{BRAND.telegram.manager}
              </a>
            </li>
            <li>
              <a className={`${link} tnum`} href={`tel:${BRAND.phones.main.tel}`}>
                {BRAND.phones.main.display}
              </a>
            </li>
          </ul>
        </div>
        <div className={col}>
          <h2 className="t-micro text-[var(--fg-2)]">{t.footer.sport}</h2>
          <ul className="t-body mt-4 space-y-2">
            <li>
              <a className={`${link} tnum`} href={`tel:${BRAND.phones.sport.tel}`}>
                {BRAND.phones.sport.display}
              </a>
            </li>
          </ul>
          <h2 className="t-micro mt-8 text-[var(--fg-2)]">{t.footer.complaints}</h2>
          <ul className="t-body mt-4 space-y-2">
            <li>
              <a className={`${link} tnum`} href={`tel:${BRAND.phones.complaints.tel}`}>
                {BRAND.phones.complaints.display}
              </a>
            </li>
            <li>
              <a className={link} href={`mailto:${BRAND.email}`}>
                {BRAND.email}
              </a>
            </li>
          </ul>
        </div>
        <div className={col}>
          <h2 className="t-micro text-[var(--fg-2)]">{t.footer.channels}</h2>
          <ul className="t-body mt-4 space-y-2">
            <li>
              <a className={link} href={BRAND.instagram.url} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a className={link} href={BRAND.telegram.channel} target="_blank" rel="noopener noreferrer">
                {t.footer.tgChannel}
              </a>
            </li>
            <li>
              <a className={link} href={BRAND.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </li>
            <li>
              <a className={link} href={BRAND.youtube} target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
            </li>
          </ul>
        </div>
        <div className={col}>
          <h2 className="t-micro text-[var(--fg-2)]">{t.footer.app}</h2>
          <ul className="t-body mt-4 space-y-2">
            <li>
              <a className={link} href={BRAND.apps.ios} target="_blank" rel="noopener noreferrer">
                App Store
              </a>
            </li>
            <li>
              <a className={link} href={BRAND.apps.android} target="_blank" rel="noopener noreferrer">
                Google Play
              </a>
            </li>
          </ul>
          <p className="t-small mt-4 max-w-[28ch] text-[var(--fg-2)]">{t.footer.appNote}</p>
          <p className="t-body mt-8">
            <a className={link} href={BRAND.careers} target="_blank" rel="noopener noreferrer">
              {t.footer.careers}
            </a>
          </p>
        </div>
      </div>

      <div ref={mark} className="footer-mark relative mt-24 md:mt-32" aria-hidden="true">
        <p className="footer-word f-serif">KINGSMAN</p>
        <motion.span className="footer-stitch" style={{ clipPath: clip }} />
      </div>

      <div className="k-grid hair-t mt-6 items-baseline gap-y-3 pb-8 pt-5 md:pb-10">
        <p className="t-small col-span-full text-[var(--fg-2)] md:col-span-4">
          © {BRAND.since}–{BRAND.year} {BRAND.legal}
        </p>
        <p className="t-small col-span-full text-[var(--fg-2)] md:col-span-4">{t.footer.snapshot}</p>
        <p className="f-serif t-small col-span-3 md:col-span-7 lg:col-span-3">{t.footer.slogan}</p>
        <p className="col-span-1 text-right">
          <button type="button" className="stitch-link t-small" onClick={() => goTo("top")}>
            {t.footer.top} <span aria-hidden="true">↑</span>
          </button>
        </p>
      </div>
    </footer>
  );
}
