import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Crear cuenta — LightPath",
  description:
    "Registro de usuarios operativos y de coordinación para la plataforma LightPath.",
};

export default function RegisterPage() {
  return (
    <>
      <h1
        id="register-title"
        className="font-display text-[28px] font-extrabold leading-tight text-ink"
      >
        Crear cuenta
      </h1>
      <p className="mt-1.5 text-sm leading-6 text-primary">
        Completa tus datos institucionales para registrarte en LightPath.
      </p>
      <RegisterForm />
    </>
  );
}
