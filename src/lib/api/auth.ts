import { apiServer } from "@/lib/axios";
import type { LoginResponse, User } from "@/types/auth";
import { AxiosError } from "axios";

/**
 * Llama al backend (que tiene LDAP configurado) para autenticar al usuario.
 * Esta función se ejecuta SOLO en el servidor (dentro de NextAuth authorize).
 */
export async function loginWithLdap(
  username: string,
  password: string
): Promise<User | null> {
  const loginUrl = "/v1/auth/office/login";

  try {
    console.log(`[AUTH_API] Intentando autenticar al usuario '${username}' contra ${apiServer.defaults.baseURL}${loginUrl}`);
    
    const { data } = await apiServer.post<any>(loginUrl, {
      username,
      password,
    });

    // --- CORRECCIÓN FINAL ---
    // Mapeamos la respuesta REAL del backend al tipo User que NextAuth espera.
    return {
      id: data.user.id,
      username: username, // <-- AÑADIDO: El 'username' es requerido por el tipo User.
      email: data.user.email,
      displayName: `${data.user.firstName} ${data.user.lastName}`, 
      roles: [data.user.role],
      accessToken: data.access_token,
    };
  } catch (error) {
    console.error("\n--- [DEBUG] Error detallado en loginWithLdap ---");
    const axiosError = error as AxiosError<{ message?: string; [key: string]: any }>;

    if (axiosError.isAxiosError) {
        console.error("Tipo de Error: Axios Error");
        if (axiosError.response) {
            console.error("URL de la Petición:", axiosError.config?.url);
            console.error("Status:", axiosError.response.status);
            console.error("Data:", JSON.stringify(axiosError.response.data, null, 2));
            console.error("Headers:", JSON.stringify(axiosError.response.headers, null, 2));
        } else if (axiosError.request) {
            console.error("La petición fue enviada pero no se recibió respuesta.");
            console.error("Request:", axiosError.request);
        } else {
            console.error("Error al configurar la petición:", axiosError.message);
        }
    } else {
        console.error("Tipo de Error: No es un error de Axios");
        console.error("Error:", error);
    }
    console.error("--- Fin del reporte de error ---\n");

    return null;
  }
}