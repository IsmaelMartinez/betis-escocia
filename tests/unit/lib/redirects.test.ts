import { describe, it, expect } from "vitest";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const nextConfig = require("../../../next.config.js");

describe("redirects for pages merged in the redesign", () => {
  it("sends old addresses to their new home, permanently", async () => {
    const redirects = await nextConfig.redirects();
    expect(redirects).toEqual([
      { source: "/nosotros", destination: "/la-pena", permanent: true },
      { source: "/unete", destination: "/la-pena#unete", permanent: true },
      {
        source: "/jugadores-historicos",
        destination: "/historia#leyendas",
        permanent: true,
      },
      { source: "/joaquin", destination: "/historia#joaquin", permanent: true },
      { source: "/votacion", destination: "/", permanent: true },
      { source: "/votacion/:path*", destination: "/", permanent: true },
    ]);
  });
});
