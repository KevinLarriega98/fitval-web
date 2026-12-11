import { describe, expect, it } from "vitest";
import authReducer, { loggedIn, loggedOut } from "./authSlice";

// Nuestro slice guarda SOLO el token (Parte 3): el usuario se pide a /me, no va en el slice
describe("authSlice", () => {
  it("al entrar, guarda el token", () => {
    // estado de partida (nadie dentro) + la acción loggedIn
    const state = authReducer({ token: null }, loggedIn("abc"));

    expect(state.token).toBe("abc");
  });

  it("al salir, borra el token", () => {
    const state = authReducer({ token: "abc" }, loggedOut());

    expect(state.token).toBeNull();
  });
});
