import type {
  ForwardRefExoticComponent,
  HTMLAttributes,
  RefAttributes,
} from "react";

interface GlassSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  shape?: string;
  refraction?: number;
  depth?: number;
  zoom?: number;
  dispersion?: number;
  frost?: number;
  tint?: string;
  tintOpacity?: number;
  cutout?: boolean;
  saturation?: number;
  brightness?: number;
  shine?: number;
  lightAngle?: number;
  shadow?: number;
  elasticity?: number;
  interactive?: boolean;
  followPointer?: boolean;
  adaptive?: boolean;
  intro?: boolean;
  introDelay?: number;
}

interface GlassGroupProps extends HTMLAttributes<HTMLDivElement> {
  merge?: number;
  refraction?: number;
  depth?: number;
  zoom?: number;
  dispersion?: number;
  frost?: number;
  saturation?: number;
  brightness?: number;
  shine?: number;
  lightAngle?: number;
  shadow?: number;
  followPointer?: boolean;
}

declare const GlassSurface: ForwardRefExoticComponent<
  GlassSurfaceProps & RefAttributes<HTMLDivElement>
>;

export declare const GlassGroup: ForwardRefExoticComponent<
  GlassGroupProps & RefAttributes<HTMLDivElement>
>;

export default GlassSurface;
