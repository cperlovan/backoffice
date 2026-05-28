import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { loginWithLdap } from "@/lib/api/auth";
import type { User } from "@/types/auth";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "LDAP",
      credentials: {
        username: { label: "Usuario", type: "text" },
        password: { label: "Contraseña", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        try {
          const user = await loginWithLdap(
            credentials.username as string,
            credentials.password as string
          );
          return user ?? null;
        } catch (error) {
          console.error("[AUTH] Error al autenticar con LDAP:", error);
          return null;
        }
      },
    }),
  ],

  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60, // 8 horas
  },

  callbacks: {
    async jwt({ token, user }) {
      // Al hacer login, guardamos los datos del usuario en el token
      if (user) {
        const u = user as User;
        token.id = u.id;
        token.username = u.username;
        token.displayName = u.displayName;
        token.email = u.email;
        token.roles = u.roles;
        token.accessToken = u.accessToken;
      }
      return token;
    },

    async session({ session, token }) {
      // Exponemos los datos del token en la sesión del cliente
      if (token) {
        session.user.id = token.id as string;
        session.user.username = token.username as string;
        session.user.displayName = token.displayName as string;
        session.user.email = token.email as string;
        session.user.roles = token.roles as string[];
        session.user.accessToken = token.accessToken as string;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },
});
