"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, User } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useLogin } from "@/hooks/useLogin";
import type { LoginCredentials } from "@/types/auth";

export default function LoginForm() {
  const { loading, error, handleLogin } = useLogin();

  const [credentials, setCredentials] = useState<LoginCredentials>({
    username: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<LoginCredentials>>({});

  // ── Validación del formulario ──────────────────────────────────────────────
  const validate = (): boolean => {
    const errors: Partial<LoginCredentials> = {};

    if (!credentials.username.trim()) {
      errors.username = "El usuario es requerido";
    }

    if (!credentials.password) {
      errors.password = "La contraseña es requerida";
    } else if (credentials.password.length < 4) {
      errors.password = "La contraseña debe tener al menos 4 caracteres";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ── Manejo del submit ──────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    await handleLogin(credentials);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
    // Limpiar error del campo al escribir
    if (fieldErrors[name as keyof LoginCredentials]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

      {/* ── Error global de autenticación ── */}
      {error && (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span className="mt-0.5 text-base">⚠️</span>
          <p>{error}</p>
        </div>
      )}

      {/* ── Campo: Usuario ── */}
      <Input
        label="Usuario"
        id="username"
        name="username"
        type="text"
        placeholder="Ingresa tu usuario LDAP"
        autoComplete="username"
        autoFocus
        value={credentials.username}
        onChange={handleChange}
        error={fieldErrors.username}
        disabled={loading}
        leftIcon={<User className="h-4 w-4" />}
      />

      {/* ── Campo: Contraseña ── */}
      <Input
        label="Contraseña"
        id="password"
        name="password"
        type={showPassword ? "text" : "password"}
        placeholder="Ingresa tu contraseña"
        autoComplete="current-password"
        value={credentials.password}
        onChange={handleChange}
        error={fieldErrors.password}
        disabled={loading}
        leftIcon={<Lock className="h-4 w-4" />}
        rightIcon={
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
            tabIndex={-1}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        }
      />

      {/* ── Botón de submit ── */}
      <Button
        type="submit"
        fullWidth
        size="lg"
        loading={loading}
        className="mt-2"
      >
        {loading ? "Autenticando..." : "Iniciar sesión"}
      </Button>
    </form>
  );
}
