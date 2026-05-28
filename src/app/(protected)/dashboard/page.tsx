import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { LogOut, User, Shield, Mail } from "lucide-react";
import LogoutButton from "@/components/auth/LogoutButton";

export const metadata = {
  title: "Dashboard | Backoffice",
};

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const { user } = session;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Navbar ── */}
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-semibold text-gray-900">Backoffice</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Hola, <strong>{user.displayName ?? user.username}</strong>
            </span>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* ── Contenido ── */}
      <main className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="mb-8 text-2xl font-bold text-gray-900">Dashboard</h1>

        {/* Tarjeta de información del usuario */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">
            Información de sesión
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoRow
              icon={<User className="h-4 w-4 text-blue-500" />}
              label="Usuario"
              value={user.username}
            />
            <InfoRow
              icon={<Mail className="h-4 w-4 text-blue-500" />}
              label="Correo"
              value={user.email ?? "—"}
            />
            <InfoRow
              icon={<User className="h-4 w-4 text-blue-500" />}
              label="Nombre"
              value={user.displayName ?? "—"}
            />
            <InfoRow
              icon={<Shield className="h-4 w-4 text-blue-500" />}
              label="Roles"
              value={user.roles?.join(", ") ?? "—"}
            />
          </div>
        </div>

        {/* Placeholder de módulos */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {["Módulo A", "Módulo B", "Módulo C"].map((mod) => (
            <div
              key={mod}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                <LogOut className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800">{mod}</h3>
              <p className="mt-1 text-sm text-gray-500">
                Descripción del módulo. Próximamente disponible.
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

// ── Componente auxiliar ────────────────────────────────────────────────────
function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-gray-50 px-4 py-3">
      {icon}
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm font-medium text-gray-800">{value}</p>
      </div>
    </div>
  );
}
