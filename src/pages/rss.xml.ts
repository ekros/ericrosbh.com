// Ruta del diseño anterior neutralizada (tema Grimorio); borrar cuando se limpie el repo.
// Duplica el RSS Grimorio ([...lang]/rss.xml.ts) en idioma fijo,
// porque esta ruta coincide con la suya.
import type { APIRoute } from "astro";
import { GET as grimorioGET } from "./[...lang]/rss.xml";

export const GET: APIRoute = (context) =>
  grimorioGET({ site: context.site, params: { lang: undefined } } as never);
