import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";
import type { GymClass, NewGymClass, User } from "./types";

export const api = createApi({
  reducerPath: "api", // dónde se guarda la caché en el store
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL, // http://localhost:3000/api/v1 o la de Render
    // Si hay sesión, cada petición lleva el token: Authorization: Bearer <token>
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Class"],
  endpoints: (builder) => ({
    // GET /classes o GET /classes?activity=yoga (la API busca un trozo, sin importar mayúsculas)
    // <lo que devuelve, lo que recibe>: devuelve un array de clases, recibe el texto a buscar
    getClasses: builder.query<GymClass[], string>({
      query: (activity) =>
        activity ? `/classes?activity=${encodeURIComponent(activity)}` : "/classes",
      providesTags: ["Class"],
    }),

    // GET /classes/2: devuelve UNA clase y recibe el id como string (así llega de useParams).
    // Si no es un número ("abc"), la API responde 400; si no existe, 404
    getClass: builder.query<GymClass, string>({
      query: (id) => `/classes/${encodeURIComponent(id)}`,
      providesTags: ["Class"],
    }),

    // POST /classes (solo staff)
    createClass: builder.mutation<GymClass, NewGymClass>({
      query: (newClass) => ({ url: "/classes", method: "POST", body: newClass }),
      invalidatesTags: ["Class"], // el horario está viejo: RTK Query lo vuelve a pedir
    }),

    // DELETE /classes/:id (solo staff): devuelve la clase borrada. 409 si tiene reservas
    deleteClass: builder.mutation<GymClass, number>({
      query: (id) => ({ url: `/classes/${id}`, method: "DELETE" }),
      invalidatesTags: ["Class"],
    }),

    // ¿Quién soy? GET /auth/me con la cabecera Authorization (la pone prepareHeaders).
    // Recibe el token solo como clave de la caché: con otro token, vuelve a preguntar
    getMe: builder.query<User, string>({
      query: () => "/auth/me",
    }),

    // POST /auth/register con { email, password }. El rol lo decide la API (member):
    // si mandamos role, RegisterDto lo rechaza con un 400. 409 si el correo ya existe
    register: builder.mutation<User, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),
  }),
});

export const {
  useGetClassesQuery,
  useGetClassQuery,
  useCreateClassMutation,
  useDeleteClassMutation,
  useGetMeQuery,
  useLazyGetMeQuery,
  useRegisterMutation,
} = api;
