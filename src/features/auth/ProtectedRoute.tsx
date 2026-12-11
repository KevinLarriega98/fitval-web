import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../../app/hooks";
import { Loading } from "../../components/ui/Loading";
import { useCurrentUser } from "./useCurrentUser";

type ProtectedRouteProps = {
  role?: "member" | "staff"; // sin role: basta con tener sesión
};

// Deja pasar a las rutas hijas solo si hay sesión (y, si se pide, con ese rol)
export function ProtectedRoute({ role }: ProtectedRouteProps) {
  const token = useAppSelector((state) => state.auth.token);
  const { user, isLoading } = useCurrentUser();

  if (!token) {
    return <Navigate to="/login" replace />;
  }
  if (isLoading) {
    return <Loading text="Comprobando la sesión..." />;
  }
  if (!user) {
    // Hay token, pero /me no lo acepta: como si no hubiera sesión
    return <Navigate to="/login" replace />;
  }
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}
