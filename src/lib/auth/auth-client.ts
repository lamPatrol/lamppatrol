import type {
  AuthActionResult,
  AuthUserSummary,
  LoginPayload,
  RegisterPayload,
} from "./auth-types.ts";

const REMEMBERED_EMAIL_KEY = "lightpath.auth.rememberedEmail";
const PREVIEW_SESSION_KEY = "lightpath.auth.previewSession";

export const DEMO_LOGIN_CREDENTIALS = {
  email: "ana.torres@lightpath.example",
  password: "acceso-demo",
} as const;

/**
 * Reads the remembered institutional email stored locally, if available.
 */
export function getRememberedEmail(): string {
  if (typeof window === "undefined") {
    return "";
  }
  try {
    return window.localStorage.getItem(REMEMBERED_EMAIL_KEY) ?? "";
  } catch {
    return "";
  }
}

/**
 * Persists or clears the remembered email depending on user consent.
 */
export function syncRememberedEmail(email: string, remember: boolean): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    if (remember && email.trim().length > 0) {
      window.localStorage.setItem(REMEMBERED_EMAIL_KEY, email.trim());
    } else {
      window.localStorage.removeItem(REMEMBERED_EMAIL_KEY);
    }
  } catch {
    // Ignore storage quota or restricted-mode errors in client preview.
  }
}

function savePreviewSession(user: AuthUserSummary): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.sessionStorage.setItem(PREVIEW_SESSION_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage restrictions.
  }
}

function parseJsonSafely(response: Response): Promise<Record<string, unknown> | null> {
  return response
    .json()
    .then((data: unknown) =>
      typeof data === "object" && data !== null
        ? (data as Record<string, unknown>)
        : null,
    )
    .catch(() => null);
}

/**
 * Submits credentials to POST /api/auth/login when available, or provides a
 * non-blocking frontend preview response when backend auth (#6 PB-04) is pending.
 */
export async function submitLogin(
  payload: LoginPayload,
): Promise<AuthActionResult> {
  const normalizedEmail = payload.email.trim().toLowerCase();
  syncRememberedEmail(normalizedEmail, payload.rememberEmail);

  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: normalizedEmail,
        password: payload.password,
      }),
    });

    if (response.status === 404) {
      const previewUser: AuthUserSummary = {
        id: "preview-user",
        fullName:
          normalizedEmail === DEMO_LOGIN_CREDENTIALS.email
            ? "Ana Torres"
            : normalizedEmail.split("@")[0] ?? "Usuario LightPath",
        email: normalizedEmail,
        role: "ADMIN",
      };
      savePreviewSession(previewUser);
      return {
        ok: true,
        mode: "preview",
        message:
          "Validación exitosa en interfaz LightPath. El endpoint /api/auth/login aún está pendiente de integración por backend.",
        user: previewUser,
      };
    }

    const data = await parseJsonSafely(response);

    if (!response.ok) {
      return {
        ok: false,
        mode: "backend",
        message:
          typeof data?.error === "string"
            ? data.error
            : typeof data?.message === "string"
              ? data.message
              : "Credenciales inválidas o usuario inactivo.",
      };
    }

    const userRecord =
      typeof data?.user === "object" && data.user !== null
        ? (data.user as Partial<AuthUserSummary>)
        : undefined;

    const user: AuthUserSummary = {
      id: typeof userRecord?.id === "string" ? userRecord.id : "authenticated",
      fullName:
        typeof userRecord?.fullName === "string"
          ? userRecord.fullName
          : normalizedEmail,
      email:
        typeof userRecord?.email === "string"
          ? userRecord.email
          : normalizedEmail,
      role: userRecord?.role === "RUTERO" ? "RUTERO" : "ADMIN",
    };

    return {
      ok: true,
      mode: "backend",
      message: "Sesión iniciada correctamente.",
      user,
      redirectTo: user.role === "RUTERO" ? "/mis-recorridos" : "/dashboard",
    };
  } catch {
    return {
      ok: false,
      mode: "backend",
      message:
        "No fue posible conectar con el servidor de autenticación. Verifica tu conexión.",
    };
  }
}

/**
 * Submits registration payload to POST /api/auth/register when available, or
 * returns a frontend preview confirmation until the backend endpoint is created.
 */
export async function submitRegister(
  payload: RegisterPayload,
): Promise<AuthActionResult> {
  const normalizedEmail = payload.email.trim().toLowerCase();

  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: payload.fullName.trim(),
        email: normalizedEmail,
        documentNumber: payload.documentNumber?.trim() || undefined,
        phone: payload.phone?.trim() || undefined,
        roleCode: payload.roleCode,
        password: payload.password,
      }),
    });

    if (response.status === 404) {
      const previewUser: AuthUserSummary = {
        id: "preview-registered",
        fullName: payload.fullName.trim(),
        email: normalizedEmail,
        role: payload.roleCode,
      };
      return {
        ok: true,
        mode: "preview",
        message:
          "Registro validado en interfaz LightPath. El endpoint POST /api/auth/register requiere implementación en backend para persistir en PostgreSQL.",
        user: previewUser,
      };
    }

    const data = await parseJsonSafely(response);

    if (!response.ok) {
      return {
        ok: false,
        mode: "backend",
        message:
          typeof data?.error === "string"
            ? data.error
            : typeof data?.message === "string"
              ? data.message
              : "No fue posible completar el registro. Revisa los datos ingresados.",
      };
    }

    return {
      ok: true,
      mode: "backend",
      message: "Cuenta registrada correctamente. Ya puedes iniciar sesión.",
      redirectTo: "/login",
    };
  } catch {
    return {
      ok: false,
      mode: "backend",
      message:
        "No fue posible conectar con el servidor de registro. Verifica tu conexión.",
    };
  }
}
