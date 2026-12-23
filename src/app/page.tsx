import Link from "next/link";
import {
  ArrowRightIcon,
  LightbulbIcon,
  LogInIcon,
  UserPlusIcon,
} from "@/components/auth/auth-icons";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-canvas px-6 py-16 text-ink">
      <div className="w-full max-w-2xl rounded-[14px] border border-soft/60 bg-surface p-8 shadow-[0_8px_24px_rgba(53,69,81,0.12)]">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-md bg-ink text-white">
            <LightbulbIcon className="size-5" />
          </span>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-0.5 text-xs font-semibold text-accent-strong">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              LightPath · Portal Institucional
            </span>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink">
              LightPath
            </h1>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-primary">
          Plataforma institucional para programación de recorridos, inspecciones
          georreferenciadas en campo y seguimiento integral de hallazgos del
          alumbrado público.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/login"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-primary bg-primary px-5 text-sm font-semibold text-white transition-colors hover:border-ink hover:bg-ink"
          >
            <LogInIcon className="size-4" />
            <span>Iniciar sesión</span>
          </Link>
          <Link
            href="/register"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-soft bg-surface-alt px-5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:bg-canvas"
          >
            <UserPlusIcon className="size-4" />
            <span>Crear cuenta</span>
          </Link>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-soft/50 bg-surface-alt p-4">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-secondary">
              Stack Base
            </p>
            <p className="mt-1 text-sm font-medium text-ink">
              Next.js App Router + TypeScript + PostgreSQL (Prisma ORM)
            </p>
          </div>
          <div className="rounded-lg border border-soft/50 bg-surface-alt p-4">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-secondary">
              Verificación de Servicio
            </p>
            <Link
              href="/api/health"
              className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline decoration-soft underline-offset-4 hover:text-ink"
            >
              <span>GET /api/health</span>
              <ArrowRightIcon className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
