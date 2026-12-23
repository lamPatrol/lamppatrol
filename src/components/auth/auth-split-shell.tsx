"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  LightbulbIcon,
  LockKeyholeIcon,
  ShieldCheckIcon,
  UserPlusIcon,
} from "./auth-icons";
import { LoginShowcase } from "./login-showcase";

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
            <span className="grid size-10 shrink-0 place-items-center rounded-md border border-soft/40 bg-white/8 text-white transition-colors group-hover:border-accent/70">
              <LightbulbIcon className="size-[21px]" />
            </span>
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
              <div className="grid size-11 place-items-center rounded-md border border-soft/50 bg-surface-alt text-primary">
                {isRegister ? (
                  <UserPlusIcon className="size-5" />
                ) : (
                  <LockKeyholeIcon className="size-5" />
                )}
              </div>

              <nav
                aria-label="Cambiar entre inicio de sesión y registro"
                className="inline-flex rounded-md border border-soft/50 bg-surface-alt p-1 text-xs font-semibold"
              >
                <Link
                  href="/login"
                  className={`rounded px-3 py-1.5 transition-colors ${
                    !isRegister
                      ? "bg-primary text-white"
                      : "text-primary hover:text-ink"
                  }`}
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/register"
                  className={`rounded px-3 py-1.5 transition-colors ${
                    isRegister
                      ? "bg-primary text-white"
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
