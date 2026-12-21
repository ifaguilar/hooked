import type { Config, Context } from "@netlify/edge-functions";

export default (_request: Request, { geo }: Context) =>
  new Response(geo.country?.code ?? "", {
    headers: { "Cache-Control": "no-store" },
  });

export const config: Config = {
  path: "/api/country",
};
