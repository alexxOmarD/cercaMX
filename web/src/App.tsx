// Shell y enrutado por prefijo. Cada feature vive en web/src/features/<f>/ y solo su tarea la edita.
// CER-003 (design lock) es dueña de este archivo a partir de ahora.
import { lazy, Suspense, useEffect, useState } from "react";

const Comercio = lazy(() => import("./features/comercio")); // /comercio        · CER-005
const Compra = lazy(() => import("./features/compra")); //     /c/:slug         · CER-006
const Familia = lazy(() => import("./features/familia")); //   /f/:token        · CER-007
const Landing = lazy(() => import("./features/landing")); //   /                · CER-008

export function useRuta(): string {
  const [ruta, setRuta] = useState(location.pathname);
  useEffect(() => {
    const on = () => setRuta(location.pathname);
    addEventListener("popstate", on);
    return () => removeEventListener("popstate", on);
  }, []);
  return ruta;
}

export function navegar(to: string) {
  history.pushState(null, "", to);
  dispatchEvent(new PopStateEvent("popstate"));
}

export default function App() {
  const ruta = useRuta();
  const [, seccion, param] = ruta.split("/");
  let vista;
  if (seccion === "comercio") vista = <Comercio />;
  else if (seccion === "c" && param) vista = <Compra slug={param} />;
  else if (seccion === "f" && param) vista = <Familia token={param} />;
  else vista = <Landing />;
  return <Suspense fallback={<p aria-busy="true">Cargando…</p>}>{vista}</Suspense>;
}
