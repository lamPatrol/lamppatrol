"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useState } from "react";
import {
  DEMO_LOGIN_CREDENTIALS,
  getRememberedEmail,
  submitLogin,
} from "@/lib/auth/auth-client";
import {
  type AuthActionResult,
  type LoginFieldErrors,
  validateLoginForm,
} from "@/lib/auth/auth-types";
import {
  AuthPasswordField,
  AuthStatusBanner,
  AuthTextField,
} from "./auth-fields";
import {
  ArrowRightIcon,
  CheckIcon,
  CircleAlertIcon,
  CloseIcon,
  LogInIcon,
} from "./auth-icons";
import GlassSurface from "./GlassSurface";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberEmail, setRememberEmail] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
  const [result, setResult] = useState<AuthActionResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isForgotOpen, setIsForgotOpen] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      const saved = getRememberedEmail();
      if (saved) {
        setEmail(saved);
        setRememberEmail(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);

    const errors = validateLoginForm(email, password);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    const response = await submitLogin({
      email,
      password,
      rememberEmail,
    });
    setIsSubmitting(false);
    setResult(response);

    if (response.ok && response.mode === "backend" && response.redirectTo) {
      router.push(response.redirectTo);
    }
  }

  function handleUseDemoCredentials() {
    setEmail(DEMO_LOGIN_CREDENTIALS.email);
    setPassword(DEMO_LOGIN_CREDENTIALS.password);
    setFieldErrors({});
    setResult(null);
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <AuthTextField
          id="login-email"
          name="email"
          type="email"
          label="Correo institucional"
          placeholder="nombre@entidad.gov.co"
          autoComplete="email"
          value={email}
          disabled={isSubmitting}
          error={fieldErrors.email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (fieldErrors.email) {
              setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }
          }}
        />

        <AuthPasswordField
          id="login-password"
          name="password"
          label="Contraseña"
          placeholder="Ingresa tu contraseña"
          autoComplete="current-password"
          value={password}
          visible={showPassword}
          disabled={isSubmitting}
          error={fieldErrors.password}
          onToggleVisibility={() => setShowPassword((prev) => !prev)}
          onChange={(event) => {
            setPassword(event.target.value);
            if (fieldErrors.password) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <label
            htmlFor="login-remember"
            title="Conserva el correo en este navegador"
            className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink select-none"
          >
            <input
              id="login-remember"
              type="checkbox"
              checked={rememberEmail}
              disabled={isSubmitting}
              onChange={(event) => setRememberEmail(event.target.checked)}
              className="size-4 rounded border-soft accent-[#087f8c]"
            />
            <span>Recordarme</span>
          </label>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => setIsForgotOpen(true)}
            className="text-sm font-semibold text-[#087f8c] transition-colors hover:text-[#082d49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087f8c] disabled:opacity-60"
          >
            ¿Olvidaste tu contraseña?
          </button>
        </div>

        <GlassSurface
          width="100%"
          height={48}
          borderRadius={8}
          tint="#082d49"
          tintOpacity={0.78}
          refraction={1.35}
          depth={26}
          dispersion={0.12}
          frost={6}
          saturation={1.3}
          brightness={1.08}
          shine={1.65}
          className="auth-submit-glass"
        >
          <button
            type="submit"
            disabled={isSubmitting}
            className="auth-glass-button inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-md px-5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed"
          >
            <LogInIcon className="size-4" />
            <span>{isSubmitting ? "Ingresando…" : "Ingresar"}</span>
          </button>
        </GlassSurface>
      </form>

      {result ? (
        <AuthStatusBanner
          variant={
            !result.ok
              ? "error"
              : result.mode === "backend"
                ? "success"
                : "preview"
          }
          message={result.message}
        />
      ) : null}

      <div className="mt-5 border-t border-soft/50 pt-4">
        <p className="text-xs text-primary">
          Acceso simulado en frontend mientras se conecta el servicio de
          autenticación.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleUseDemoCredentials}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-transparent px-2 text-sm font-semibold text-[#087f8c] transition-colors hover:bg-[#087f8c]/10 hover:text-[#082d49] active:bg-[#087f8c]/20 disabled:opacity-60"
          >
            <ArrowRightIcon className="size-4" />
            <span>Usar datos de prueba</span>
          </button>

          <Link
            href="/register"
            className="inline-flex min-h-10 items-center text-sm font-semibold text-[#087f8c] underline decoration-[#087f8c]/40 underline-offset-4 transition-colors hover:text-[#082d49]"
          >
            Crear cuenta
          </Link>
        </div>
      </div>

      {isForgotOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-password-title"
          className="fixed inset-0 z-50 grid place-items-center bg-ink/55 p-4 backdrop-blur-[1px]"
          onClick={() => setIsForgotOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-[14px] border border-soft/60 bg-surface p-6 shadow-[0_16px_40px_rgba(53,69,81,0.22)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2
                id="forgot-password-title"
                className="font-display text-lg font-extrabold text-ink"
              >
                Recuperar contraseña
              </h2>
              <button
                type="button"
                aria-label="Cerrar diálogo"
                onClick={() => setIsForgotOpen(false)}
                className="grid size-8 place-items-center rounded-md text-[#087f8c] transition-colors hover:bg-[#087f8c]/10 hover:text-[#082d49]"
              >
                <CloseIcon className="size-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-6 text-primary">
              En esta etapa de frontend aún no hay envío real de correos de
              recuperación. Contacta al administrador de LightPath o utiliza
              los datos de prueba para validar el acceso.
            </p>

            <div className="mt-4 flex items-center gap-2 rounded-md border border-[#087f8c]/25 bg-[#087f8c]/5 px-3 py-2 text-xs text-primary">
              <CircleAlertIcon className="size-4 shrink-0 text-[#087f8c]" />
              <span>Soporte institucional: coordinación técnica LightPath</span>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setIsForgotOpen(false)}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#087f8c] bg-[#082d49] px-4 text-sm font-semibold text-white transition-colors hover:border-[#087f8c] hover:bg-[#087f8c]"
              >
                <CheckIcon className="size-4" />
                <span>Entendido</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
