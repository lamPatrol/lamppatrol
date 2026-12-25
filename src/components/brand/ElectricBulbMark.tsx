"use client";

import ElectricLogo from "./ElectricLogo";
import { LightbulbIcon } from "../auth/auth-icons";
import "./ElectricBulbMark.css";

interface ElectricBulbMarkProps {
  className?: string;
}

export function ElectricBulbMark({ className = "" }: ElectricBulbMarkProps) {
  return (
    <span
      className={`electric-bulb-mark ${className}`}
      aria-hidden="true"
    >
      <LightbulbIcon className="electric-bulb-mark__fallback" />
      <ElectricLogo
        src="/images/brand/electric-led.svg"
        color="#eaffff"
        glowColor="#00d9c6"
        scale={0.8}
        intensity={1.1}
        glow={0.9}
        thickness={1.25}
        strands={3}
        bend={0.24}
        crackle={0.8}
        arcs={0.45}
        flicker={0.35}
        fill={0.02}
        speed={1.4}
        interactive
        cursorIntensity={0.7}
        cursorRadius={44}
        theme="dark"
        className="electric-bulb-mark__effect"
      />
    </span>
  );
}
