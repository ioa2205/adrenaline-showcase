"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { BRAND } from "@/data/brand";
import { DUR, EASE } from "@/lib/motion";
import { jumpTo } from "@/lib/scroll";
import { seamSources } from "@/lib/seam";
import { useLang } from "@/state/lang";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Col({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="footer-col">
      <h2 className="t-micro text-[var(--fg-2)]">{title}</h2>
      <ul className="t-small">{children}</ul>
    </div>
  );
}

/** Contacts, channels, the app; then the name, set once, the full width of the page. */
export function Footer() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => seamSources.add({ el: ref.current!, get: () => "classic" }), []);

  return (
    <footer ref={ref} id="footer" data-section="footer" data-theme="classic" className="footer">
      <div className="k-grid footer-cols">
        <Col title={t.footer.order}>
          <li>
            <a className="stitch-link" href={`https://t.me/${BRAND.telegram.manager}`} {...ext}>
              @{BRAND.telegram.manager}
            </a>
          </li>
          <li>
            <a className="stitch-link tnum" href={`tel:${BRAND.phones.main.tel}`}>
              {BRAND.phones.main.display}
            </a>
          </li>
          <li>
            <a className="stitch-link" href={`mailto:${BRAND.email}`}>
              {BRAND.email}
            </a>
          </li>
        </Col>
        <Col title={t.footer.sport}>
          <li>
            <a className="stitch-link tnum" href={`tel:${BRAND.phones.sport.tel}`}>
              {BRAND.phones.sport.display}
            </a>
          </li>
          <li className="footer-sub text-[var(--fg-2)]">{t.footer.complaints}</li>
          <li>
            <a className="stitch-link tnum" href={`tel:${BRAND.phones.complaints.tel}`}>
              {BRAND.phones.complaints.display}
            </a>
          </li>
        </Col>
        <Col title={t.footer.channels}>
          <li>
            <a className="stitch-link" href={BRAND.instagram.url} {...ext}>
              Instagram
            </a>
          </li>
          <li>
            <a className="stitch-link" href={BRAND.telegram.channel} {...ext}>
              {t.footer.tgChannel}
            </a>
          </li>
          <li>
            <a className="stitch-link" href={BRAND.facebook} {...ext}>
              Facebook
            </a>
          </li>
          <li>
            <a className="stitch-link" href={BRAND.youtube} {...ext}>
              YouTube
            </a>
          </li>
        </Col>
        <Col title={t.footer.app}>
          <li>
            <a className="stitch-link" href={BRAND.apps.ios} {...ext}>
              App Store
            </a>
          </li>
          <li>
            <a className="stitch-link" href={BRAND.apps.android} {...ext}>
              Google Play
            </a>
          </li>
          <li className="footer-sub text-[var(--fg-2)]">{t.footer.appNote}</li>
          <li>
            <a className="stitch-link" href={BRAND.careers} {...ext}>
              {t.footer.careers}
            </a>
          </li>
        </Col>
      </div>

      <motion.p className="footer-mark f-didone" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
        {BRAND.name.split("").map((ch, i) => (
          <span key={i} className="mask" aria-hidden="true">
            <motion.span className="block" variants={{ hidden: { y: "102%" }, show: { y: "0%", transition: { duration: DUR.reveal, ease: EASE.out, delay: i * 0.045 } } }}>
              {ch}
            </motion.span>
          </span>
        ))}
        <span className="sr-only">{BRAND.name}</span>
      </motion.p>

      <div className="k-grid footer-base t-small">
        <p className="tnum">
          © {BRAND.since}–{BRAND.year} {BRAND.legal}
        </p>
        <p className="text-[var(--fg-2)]">{t.footer.snapshot}</p>
        <p className="f-didone footer-slogan">{t.footer.slogan}</p>
        <button type="button" className="stitch-link footer-top" onClick={() => jumpTo(0)}>
          {t.footer.top} <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  );
}
