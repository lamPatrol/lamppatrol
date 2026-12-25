export type UserRoleCode = "ADMIN" | "RUTERO";

export interface LoginPayload {
  email: string;
  password: string;
  rememberEmail: boolean;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  documentNumber?: string;
  phone?: string;
  roleCode: UserRoleCode;
  password: string;
  confirmPassword: string;
  acceptPolicies: boolean;
}

export interface AuthUserSummary {
  id: string;
  fullName: string;
  email: string;
  role: UserRoleCode;
}

export interface AuthActionResult {
  ok: boolean;
  mode: "backend" | "preview";
  message: string;
  user?: AuthUserSummary;
  redirectTo?: string;
  fieldErrors?: Record<string, string>;
}

export type LoginFieldErrors = Partial<Record<"email" | "password", string>>;

export type RegisterFieldErrors = Partial<
  Record<
    | "fullName"
    | "email"
    | "documentNumber"
    | "phone"
    | "roleCode"
    | "password"
    | "confirmPassword"
    | "acceptPolicies",
    string
  >
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates that an institutional email address has a complete local and domain part.
 */
export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

/**
 * Validates the login form fields against the LightPath institutional rules.
 */
export function validateLoginForm(
  email: string,
  password: string,
): LoginFieldErrors {
  const errors: LoginFieldErrors = {};

  if (!isValidEmail(email)) {
    errors.email = "Ingresa una dirección de correo completa.";
  }

  if (password.trim().length === 0) {
    errors.password = "Ingresa tu contraseña para continuar.";
  }

  return errors;
}

/**
 * Validates the registration form fields aligned with the User schema constraints.
 */
export function validateRegisterForm(
  payload: RegisterPayload,
): RegisterFieldErrors {
  const errors: RegisterFieldErrors = {};

  if (payload.fullName.trim().length < 3) {
    errors.fullName = "Ingresa tu nombre completo (mínimo 3 caracteres).";
  }

  if (!isValidEmail(payload.email)) {
    errors.email = "Ingresa una dirección de correo institucional válida.";
  }

  const documentTrimmed = payload.documentNumber?.trim() ?? "";
  if (documentTrimmed.length > 0 && !/^[A-Za-z0-9-]{5,20}$/.test(documentTrimmed)) {
    errors.documentNumber =
      "El documento debe tener entre 5 y 20 caracteres alfanuméricos.";
  }

  const phoneTrimmed = payload.phone?.trim() ?? "";
  if (phoneTrimmed.length > 0 && !/^[0-9+\s()-]{7,20}$/.test(phoneTrimmed)) {
    errors.phone = "Ingresa un número de teléfono válido (mínimo 7 dígitos).";
  }

  if (payload.password.length < 8) {
    errors.password = "La contraseña debe tener al menos 8 caracteres.";
  }

  if (payload.confirmPassword !== payload.password) {
    errors.confirmPassword = "Las contraseñas no coinciden.";
  }

  if (!payload.acceptPolicies) {
    errors.acceptPolicies =
      "Debes aceptar los lineamientos institucionales de LightPath.";
  }

  return errors;
}
