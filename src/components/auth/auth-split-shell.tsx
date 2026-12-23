"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  LockKeyholeIcon,
  ShieldCheckIcon,
  UserPlusIcon,
} from "./auth-icons";
import { LoginShowcase } from "./login-showcase";
import GlassSurface from "./GlassSurface";
import { ElectricBulbMark } from "@/components/brand/ElectricBulbMark";

interface AuthSplitShellProps {
  children: ReactNode;
}

/**
 * Persistent 50/50 institutional split layout shared by /login and /register so
 * the interactive LiquidDrag showcase stays mounted across route transitions.
 */
export function AuthSplitShell({ children }: AuthSplitShellProps) {
  const pathname = usePathname();
  const isRegister = pathname.startsWith("/register");

  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <section
        aria-label="LightPath"
        className="relative flex flex-col justify-between gap-8 overflow-hidden bg-ink px-6 py-8 text-white sm:px-10 lg:gap-12 lg:px-12 xl:px-16 xl:py-11"
      >
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-3.5">
            <ElectricBulbMark className="size-10 shrink-0 rounded-md border border-soft/40 bg-white/8 text-white transition-colors group-hover:border-accent/70" />
            <span>
              <span className="block font-display text-lg font-extrabold leading-tight text-white">
                LightPath
              </span>
              <span className="block font-mono text-xs tracking-wider text-soft">
                SISTEMA DE ALUMBRADO PÚBLICO
              </span>
            </span>
          </Link>
        </div>

        <div className="my-auto py-2">
          <p className="inline-flex items-center gap-2 text-sm text-soft">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            Barranquilla · Atlántico
          </p>

          <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white lg:text-4xl xl:text-5xl">
            Gestión y control de interventoría de alumbrado público
          </h2>

          <LoginShowcase />
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-soft">
          <span className="inline-flex items-center gap-2">
            <ShieldCheckIcon className="size-[17px] shrink-0 text-accent" />
            Portal institucional de operación
          </span>
          <span className="font-mono text-xs text-soft">LightPath · v1.0</span>
        </div>
      </section>

      <section
        aria-labelledby={isRegister ? "register-title" : "login-title"}
        className="grid place-items-center bg-canvas px-4 py-8 sm:px-8 lg:py-12"
      >
        <div className="w-full max-w-md">
          <div className="rounded-[14px] border border-soft/50 bg-surface p-5 shadow-[0_8px_24px_rgba(53,69,81,0.12)] sm:p-8">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="grid size-11 place-items-center rounded-md border border-[#087f8c]/30 bg-[#087f8c]/10 text-[#087f8c]">
                {isRegister ? (
                  <UserPlusIcon className="size-5" />
                ) : (
                  <LockKeyholeIcon className="size-5" />
                )}
              </div>

              <nav
                aria-label="Cambiar entre inicio de sesión y registro"
                className="auth-switcher relative isolate grid grid-cols-2 rounded-full border border-soft/50 bg-surface-alt p-1 text-xs font-semibold"
              >
                <GlassSurface
                  aria-hidden="true"
                  width="calc(50% - 4px)"
                  height="calc(100% - 8px)"
                  borderRadius={999}
                  tint="#087f8c"
                  tintOpacity={0.76}
                  refraction={1.4}
                  depth={24}
                  dispersion={0.12}
                  frost={5}
                  saturation={1.3}
                  brightness={1.08}
                  shine={1.7}
                  interactive={false}
                  followPointer={false}
                  intro={false}
                  className={`auth-switcher__glass ${
                    isRegister ? "auth-switcher__glass--register" : ""
                  }`}
                >
                  <span />
                </GlassSurface>
                <Link
                  href="/login"
                  aria-current={!isRegister ? "page" : undefined}
                  className={`auth-switcher__link rounded px-3 py-2 text-center transition-colors ${
                    !isRegister
                      ? "text-white"
                      : "text-primary hover:text-ink"
                  }`}
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/register"
                  aria-current={isRegister ? "page" : undefined}
                  className={`auth-switcher__link rounded px-3 py-2 text-center transition-colors ${
                    isRegister
                      ? "text-white"
                      : "text-primary hover:text-ink"
                  }`}
                >
                  Registro
                </Link>
              </nav>
            </div>

            {children}
          </div>

          <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-primary">
            <ShieldCheckIcon className="size-4 shrink-0" />
            Acceso restringido — uso exclusivo de interventoría y supervisión
          </p>
        </div>
      </section>
    </main>
  );
}
