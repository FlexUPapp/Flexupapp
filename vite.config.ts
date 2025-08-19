// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Se você estiver no CodeSandbox e houver erro de HMR pedindo um host, troque
 * o valor de CSB_HOST pelo subdomínio que aparece na mensagem de erro
 * (ex.: "abcd-5174.csb.app"). Se não houver erro, pode deixar como está.
 */
const CSB_HOST = process.env.CSB_HOST || ""; // ex.: "rznnjh-5174.csb.app"

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // acessível externamente
    port: 5174,
    strictPort: true, // não pula para outra porta
    // Habilite estas linhas *somente* se o HMR reclamar do host:
    hmr: CSB_HOST
      ? {
          host: CSB_HOST, // HMR via subdomínio
          protocol: "https",
        }
      : undefined,
    // Alguns ambientes pedem allowedHosts:
    allowedHosts: [".csb.app", CSB_HOST].filter(Boolean),
  },
  preview: {
    host: true,
    port: 5174,
    strictPort: true,
    allowedHosts: [".csb.app", CSB_HOST].filter(Boolean),
  },
});
