// One motion vocabulary for CSS, GSAP and Framer Motion.
// cloth  — Classic: slow, settles like fabric (≈ expo.out)
// snap   — Sport and cuts: hard in, hard out (≈ power4.inOut)
// ui     — controls and panels (≈ quint.out)

export const EASE = {
  cloth: [0.16, 1, 0.3, 1] as [number, number, number, number],
  snap: [0.76, 0, 0.24, 1] as [number, number, number, number],
  ui: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

export const GSAP_EASE = {
  cloth: "expo.out",
  snap: "power4.inOut",
  ui: "quint.out",
} as const;

export const DUR = {
  micro: 0.2,
  ui: 0.45,
  reveal: 0.9,
  slow: 1.4,
} as const;

/** Framer reveal used below pinned sections (GSAP reveals there can stall). */
export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -12% 0px" },
  transition: { duration: DUR.reveal, ease: EASE.cloth },
} as const;

export const lineReveal = (i = 0) =>
  ({
    initial: { y: "104%" },
    whileInView: { y: "0%" },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: DUR.reveal, ease: EASE.cloth, delay: i * 0.08 },
  }) as const;
