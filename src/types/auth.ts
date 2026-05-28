import type { DefaultSession } from "next-auth";

// ─── Usuario que devuelve el backend LDAP ───────────────────────────────────
export interface User {
  id: string;
  username: string;
  displayName: string;
  email: string;
  roles: string[];
  accessToken: string;
}

// ─── Respuesta del endpoint de login del backend ────────────────────────────
export interface LoginResponse {
  user: User;
  token: string;
  message?: string;
}

// ─── Credenciales del formulario ────────────────────────────────────────────
export interface LoginCredentials {
  username: string;
  password: string;
}

// ─── Extensión de los tipos de NextAuth ─────────────────────────────────────
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      username: string;
      displayName: string;
      email: string;
      roles: string[];
      accessToken: string;
    } & DefaultSession["user"];
  }
}
