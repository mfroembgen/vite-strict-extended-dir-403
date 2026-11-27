import { defineConfig } from "vite";
export default defineConfig({ server: { fs: { strict: process.env.STRICT === "extended" ? "extended" : true } } });
