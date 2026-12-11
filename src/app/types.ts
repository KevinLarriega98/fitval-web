// Cómo llegan los datos de la API de FitVal (NestJS + PostgreSQL)

export type Plan = {
  id: number; // la API usa id numéricos (SERIAL de PostgreSQL)
  name: string;
  monthlyPrice: number;
  memberCount: number; // cuántos socios tienen el plan
};

export type GymClass = {
  id: number;
  activity: string;
  room: string;
  startsAt: string; // fecha en texto ISO: "2026-11-02T09:00:00.000Z"
  spots: number;
  trainerName: string; // la API lo saca de la tabla trainers
};

// Lo que se envía para crear una clase (lo que acepta CreateClassDto).
// Sin id (lo pone la base de datos) y sin trainerName: el monitor lo conoce la API por su trainerId
export type NewGymClass = {
  activity: string;
  room: string;
  startsAt: string;
  spots: number;
  trainerId: number;
};

export type User = {
  id: number;
  email: string;
  role: "member" | "staff";
};
