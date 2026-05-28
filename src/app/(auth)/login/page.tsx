import { Suspense } from "react";
import { ShieldCheck } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Iniciar sesión | Backoffice",
  description: "Accede al sistema con tus credenciales corporativas",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-4">

      {/* ── Tarjeta de login ── */}
      <div className="w-full max-w-md">

        {/* Encabezado */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-500/30">
            <ShieldCheck className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Bienvenido</h1>
          <p className="mt-1 text-sm text-slate-400">
            Ingresa con tus credenciales corporativas
          </p>
        </div>

        {/* Formulario */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-sm">
          <Suspense
            fallback={
              <div className="h-48 animate-pulse rounded-lg bg-white/5" />
            }
          >
            <LoginForm />
          </Suspense>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-500">
          Autenticación segura mediante directorio corporativo (LDAP)
        </p>
      </div>
    </main>
  );
}
