// Login con la API: POST /auth/login con { email, password }.
// Si es correcto, responde { accessToken } (un JWT). Solo devuelve el token:
// quién es el usuario se pide después a GET /auth/me
export async function login(email: string, password: string): Promise<string> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  // 401: correo o contraseña mal. 400: el correo no tiene formato de correo (LoginDto)
  if (response.status === 401 || response.status === 400) {
    throw new Error("Correo o contraseña incorrectos.");
  }
  // 429: la API solo deja 5 intentos por minuto (@Throttle)
  if (response.status === 429) {
    throw new Error("Demasiados intentos. Espera un minuto y vuelve a probar.");
  }
  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }

  const { accessToken }: { accessToken: string } = await response.json();
  return accessToken;
}
