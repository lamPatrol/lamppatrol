"use client";

import { useState } from "react";
import LiquidDrag from "./LiquidDrag";

const LIGHTPATH_SLIDES = [
  {
    title: "Postes LED",
    image: "/images/login/alumbrado-led.jpg",
    background: "#e6ecf8",
    color: "#354551",
    imageScale: 0.96,
    alt: "Poste de alumbrado público LED monitoreado en LightPath",
  },
  {
    title: "Inspección",
    image: "/images/login/inspeccion-campo.jpg",
    background: "#d2f5ee",
    color: "#0d2630",
    imageScale: 0.96,
    alt: "Inspector en campo evaluando un poste de luz con tableta",
  },
  {
    title: "Seguimiento",
    image: "/images/login/seguimiento-postes.jpg",
    background: "#dbe2f5",
    color: "#24313d",
    imageScale: 1.0,
    alt: "Equipo técnico haciendo seguimiento a postes de alumbrado público",
  },
  {
    title: "Ruteros",
    image: "/images/login/ruteros-cobertura.jpg",
    background: "#ecf0f9",
    color: "#2a3744",
    imageScale: 1.0,
    alt: "Ruteros cubriendo luminarias a ambos lados de la vía",
  },
];

const SLIDE_CAPTIONS = [
  "Inventario georreferenciado de luminarias",
  "Inspecciones en campo con evidencia fotográfica",
  "Seguimiento integral de hallazgos y reparaciones",
  "Ruteros organizados a ambos lados de la vía",
];

/**
 * Interactive WebGL showcase displayed on the LightPath login panel.
 */
export function LoginShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="mt-6 w-full max-w-xl lg:mt-8">
      <div className="overflow-hidden rounded-[14px] border border-soft/35 bg-surface shadow-[0_14px_34px_rgba(12,20,28,0.32)]">
        <div className="aspect-[1.9] w-full">
          <LiquidDrag
            items={LIGHTPATH_SLIDES}
            initialIndex={0}
            duration={0.85}
            dragSensitivity={1}
            distortion={1}
            dispersion={1}
            shine={1}
            titleSize={0.92}
            imageSize={0.94}
            rotateImages={false}
            fontFamily="Nunito, IBM Plex Sans, Arial, sans-serif"
            fontWeight={800}
            maxDpr={2}
            draggable
            keyboard
            showArrows
            loop
            onIndexChange={setActiveIndex}
            ariaLabel="Galería operativa de alumbrado público LightPath"
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 text-xs text-soft">
        <span className="truncate">{SLIDE_CAPTIONS[activeIndex]}</span>
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          {LIGHTPATH_SLIDES.map((slide, idx) => (
            <span
              key={slide.title}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeIndex ? "w-5 bg-accent" : "w-1.5 bg-soft/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
