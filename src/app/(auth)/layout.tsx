import type { ReactNode } from "react";
import { AuthSplitShell } from "@/components/auth/auth-split-shell";

export default function AuthLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <AuthSplitShell>{children}</AuthSplitShell>;
}
