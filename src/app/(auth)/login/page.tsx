import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Iniciar sesión — LightPath",
  description:
    "Acceso institucional al panel operativo y de interventoría de LightPath.",
};

export default function LoginPage() {
  return (
    <>
      <h1
        id="login-title"
        className="font-display text-[28px] font-extrabold leading-tight text-ink"
      >
        Iniciar sesión
      </h1>
      <p className="mt-1.5 text-sm leading-6 text-primary">
        Ingresa tus credenciales para acceder al panel de LightPath.
      </p>
      <LoginForm />
    </>
  );
}
