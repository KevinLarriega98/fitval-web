import { Outlet } from "react-router";
import { Header } from "./Header";

// La cabecera, siempre; debajo, la página de la ruta actual
export function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
}
