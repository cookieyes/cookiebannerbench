import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

// TanStack Start's own Vercel setup: the nitro/vite plugin, which picks the
// Vercel preset when it builds on Vercel.
export default defineConfig({ plugins: [tanstackStart(), nitro(), viteReact()] });
