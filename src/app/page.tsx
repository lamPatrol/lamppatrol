import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 py-16 text-slate-100">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl">
        <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
          LampPatrol MVP · Base Setup (PB-03)
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">
          LampPatrol
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Plataforma web para programación de recorridos, inspecciones
          georreferenciadas en campo y seguimiento de hallazgos del alumbrado
          público.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Stack Base
            </p>
            <p className="mt-1 text-sm font-medium text-slate-100">
              Next.js App Router + TypeScript + PostgreSQL (Prisma ORM)
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Verificación de Servicio
            </p>
            <Link
              href="/api/health"
              className="mt-1 inline-flex text-sm font-medium text-amber-300 underline decoration-amber-500/40 underline-offset-4 hover:text-amber-200"
            >
              GET /api/health
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
