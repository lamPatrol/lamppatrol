import type { InputHTMLAttributes } from "react";
import {
  CheckCircleIcon,
  CircleAlertIcon,
  EyeIcon,
  EyeOffIcon,
} from "./auth-icons";

interface AuthTextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  id: string;
  label: string;
  error?: string;
  hint?: string;
}

const BASE_INPUT_CLASSES =
  "min-h-11 h-11 w-full rounded-md border bg-surface px-3 text-sm text-ink placeholder:text-secondary/90 outline-none transition-colors focus:border-[#087f8c] focus:ring-1 focus:ring-[#087f8c] disabled:cursor-not-allowed disabled:bg-canvas";

export function AuthTextField({
  id,
  label,
  error,
  hint,
  ...inputProps
}: AuthTextFieldProps) {
  const errorId = `${id}-error`;
  const hasError = Boolean(error);

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[13px] font-medium text-ink"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={hasError}
        aria-describedby={hasError ? errorId : undefined}
        className={`${BASE_INPUT_CLASSES} ${
          hasError ? "border-danger focus:border-danger focus:ring-danger" : "border-soft"
        }`}
        {...inputProps}
      />
      {hasError ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger"
        >
          <CircleAlertIcon className="size-[15px] shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="mt-1 text-xs text-secondary">{hint}</p>
      ) : null}
    </div>
  );
}

interface AuthPasswordFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "type"> {
  id: string;
  label: string;
  visible: boolean;
  onToggleVisibility: () => void;
  error?: string;
  hint?: string;
}

export function AuthPasswordField({
  id,
  label,
  visible,
  onToggleVisibility,
  error,
  hint,
  ...inputProps
}: AuthPasswordFieldProps) {
  const errorId = `${id}-error`;
  const hasError = Boolean(error);

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[13px] font-medium text-ink"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={`${BASE_INPUT_CLASSES} pr-12 ${
            hasError ? "border-danger focus:border-danger focus:ring-danger" : "border-soft"
          }`}
          {...inputProps}
        />
        <button
          type="button"
          onClick={onToggleVisibility}
          aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          title={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-md text-[#087f8c] transition-colors hover:bg-[#087f8c]/10 hover:text-[#082d49] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#087f8c]"
        >
          {visible ? (
            <EyeOffIcon className="size-[18px]" />
          ) : (
            <EyeIcon className="size-[18px]" />
          )}
        </button>
      </div>
      {hasError ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger"
        >
          <CircleAlertIcon className="size-[15px] shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="mt-1 text-xs text-secondary">{hint}</p>
      ) : null}
    </div>
  );
}

interface AuthStatusBannerProps {
  variant: "error" | "success" | "preview";
  message: string;
}

export function AuthStatusBanner({ variant, message }: AuthStatusBannerProps) {
  const styles =
    variant === "error"
      ? "border-danger/40 bg-danger/5 text-danger"
      : variant === "success"
        ? "border-success/40 bg-success/10 text-ink"
        : "border-[#087f8c]/35 bg-[#087f8c]/10 text-ink";

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`mt-4 flex items-start gap-2.5 rounded-md border px-3.5 py-3 text-xs leading-5 ${styles}`}
    >
      {variant === "error" ? (
        <CircleAlertIcon className="mt-0.5 size-4 shrink-0 text-danger" />
      ) : (
        <CheckCircleIcon
          className={`mt-0.5 size-4 shrink-0 ${
            variant === "success" ? "text-success" : "text-[#087f8c]"
          }`}
        />
      )}
      <span>{message}</span>
    </div>
  );
}
