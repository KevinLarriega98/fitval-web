import { useGetMeQuery } from "../../app/api";
import { useAppSelector } from "../../app/hooks";

// El usuario de la sesión: con token, se lo pide a /me; sin token, no hay usuario
export function useCurrentUser() {
  const token = useAppSelector((state) => state.auth.token);
  const { data, isLoading } = useGetMeQuery(token ?? "", { skip: !token });

  return {
    user: token ? data : undefined,
    isLoading: Boolean(token) && isLoading,
  };
}
