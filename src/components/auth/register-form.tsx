"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { submitRegister } from "@/lib/auth/auth-client";
import {
  type AuthActionResult,
  type RegisterFieldErrors,
  type UserRoleCode,
  validateRegisterForm,
} from "@/lib/auth/auth-types";
import {
  AuthPasswordField,
  AuthStatusBanner,
  AuthTextField,
} from "./auth-fields";
import { CircleAlertIcon, UserPlusIcon } from "./auth-icons";
import GlassSurface from "./GlassSurface";

const ROLE_OPTIONS: ReadonlyArray<{
  code: UserRoleCode;
  label: string;
  description: string;
}> = [
  {
    code: "RUTERO",
    label: "Rutero de campo",
    description: "Inspecciones en ruta y reporte de hallazgos",
  },
  {
    code: "ADMIN",
    label: "Coordinador / Admin",
    description: "Programación, seguimiento y tablero operativo",
  },
];

export function RegisterForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [documentNumber, setDocumentNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [roleCode, setRoleCode] = useState<UserRoleCode>("RUTERO");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptPolicies, setAcceptPolicies] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({});
  const [result, setResult] = useState<AuthActionResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);

    const payload = {
      fullName,
      email,
      documentNumber,
      phone,
      roleCode,
      password,
      confirmPassword,
      acceptPolicies,
    };

    const errors = validateRegisterForm(payload);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    const response = await submitRegister(payload);
    setIsSubmitting(false);
    setResult(response);

    if (response.ok && response.mode === "backend" && response.redirectTo) {
      router.push(response.redirectTo);
    }
  }

  function clearFieldError(field: keyof RegisterFieldErrors) {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
        <AuthTextField
          id="register-full-name"
          name="fullName"
          type="text"
          label="Nombre completo"
          placeholder="Ej. Ana Torres"
          autoComplete="name"
          value={fullName}
          disabled={isSubmitting}
          error={fieldErrors.fullName}
          onChange={(event) => {
            setFullName(event.target.value);
            clearFieldError("fullName");
          }}
        />

        <AuthTextField
          id="register-email"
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
            clearFieldError("email");
          }}
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <AuthTextField
            id="register-document"
            name="documentNumber"
            type="text"
            label="Documento (opcional)"
            placeholder="Ej. 1045678901"
            value={documentNumber}
            disabled={isSubmitting}
            error={fieldErrors.documentNumber}
            onChange={(event) => {
              setDocumentNumber(event.target.value);
              clearFieldError("documentNumber");
            }}
          />

          <AuthTextField
            id="register-phone"
            name="phone"
            type="tel"
            label="Teléfono (opcional)"
            placeholder="Ej. 300 123 4567"
            autoComplete="tel"
            value={phone}
            disabled={isSubmitting}
            error={fieldErrors.phone}
            onChange={(event) => {
              setPhone(event.target.value);
              clearFieldError("phone");
            }}
          />
        </div>

        <fieldset disabled={isSubmitting}>
          <legend className="mb-1.5 block text-[13px] font-medium text-ink">
            Rol operativo
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {ROLE_OPTIONS.map((option) => {
              const selected = roleCode === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setRoleCode(option.code)}
                  className={`rounded-md border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087f8c] ${
                    selected
                      ? "border-[#087f8c] bg-[#087f8c]/10 ring-1 ring-[#087f8c]"
                      : "border-soft bg-surface hover:border-[#087f8c]/60 hover:bg-[#087f8c]/5"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2 text-xs font-semibold text-ink">
                    <span>{option.label}</span>
                    <span
                      className={`size-2 rounded-full ${
                        selected ? "bg-[#087f8c]" : "bg-soft"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-4 text-primary">
                    {option.description}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <AuthPasswordField
          id="register-password"
          name="password"
          label="Contraseña"
          placeholder="Mínimo 8 caracteres"
          autoComplete="new-password"
          value={password}
          visible={showPassword}
          disabled={isSubmitting}
          error={fieldErrors.password}
          onToggleVisibility={() => setShowPassword((prev) => !prev)}
          onChange={(event) => {
            setPassword(event.target.value);
            clearFieldError("password");
          }}
        />

        <AuthPasswordField
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirmar contraseña"
          placeholder="Repite tu contraseña"
          autoComplete="new-password"
          value={confirmPassword}
          visible={showConfirmPassword}
          disabled={isSubmitting}
          error={fieldErrors.confirmPassword}
          onToggleVisibility={() => setShowConfirmPassword((prev) => !prev)}
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            clearFieldError("confirmPassword");
          }}
        />

        <div>
          <label
            htmlFor="register-policies"
            className="inline-flex cursor-pointer items-start gap-2 text-xs leading-5 text-ink select-none"
          >
            <input
              id="register-policies"
              type="checkbox"
              checked={acceptPolicies}
              disabled={isSubmitting}
              onChange={(event) => {
                setAcceptPolicies(event.target.checked);
                clearFieldError("acceptPolicies");
              }}
              className="mt-0.5 size-4 shrink-0 rounded border-soft accent-[#087f8c]"
            />
            <span>
              Acepto los lineamientos institucionales de operación y uso de
              credenciales de LightPath.
            </span>
          </label>
          {fieldErrors.acceptPolicies ? (
            <p
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger"
            >
              <CircleAlertIcon className="size-[15px] shrink-0" />
              <span>{fieldErrors.acceptPolicies}</span>
            </p>
          ) : null}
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
            <UserPlusIcon className="size-4" />
            <span>{isSubmitting ? "Registrando cuenta…" : "Crear cuenta"}</span>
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

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-soft/50 pt-4 text-sm">
        <span className="text-primary">¿Ya tienes una cuenta?</span>
        <Link
          href="/login"
          className="font-semibold text-[#087f8c] underline decoration-[#087f8c]/40 underline-offset-4 transition-colors hover:text-[#082d49]"
        >
          Iniciar sesión
        </Link>
      </div>
    </>
  );
}
