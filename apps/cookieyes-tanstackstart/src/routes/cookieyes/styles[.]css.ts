import { GET } from "@cookieyes/tanstackstart/styles-route";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cookieyes/styles.css")({
  server: { handlers: { GET: ({ request }) => GET(request) } },
});
