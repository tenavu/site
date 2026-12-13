import { mark } from "../lib/mark";

const STYLE =
  ".on-dark{display:none}@media(prefers-color-scheme:dark){.on-light{display:none}.on-dark{display:inline}}";

export const GET = () =>
  new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><style>${STYLE}</style>${mark(32)}</svg>\n`,
    { headers: { "Content-Type": "image/svg+xml" } },
  );
