import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import katex from "katex";
import { componentTagger } from "lovable-tagger";
import { displayTex, tex } from "./src/data/tex";

// The Gray Paper equations are rendered once here, so KaTeX's JavaScript never reaches the browser
const prerenderTex = (): Plugin => ({
  name: "prerender-tex",
  resolveId: (id) => (id === "virtual:tex-html" ? "\0virtual:tex-html" : undefined),
  load(id) {
    if (id !== "\0virtual:tex-html") return;
    const render = (source: string, displayMode: boolean) =>
      katex.renderToString(source, { displayMode, fleqn: true, throwOnError: true, output: "htmlAndMathml" });
    const inline = Object.fromEntries(Object.values(tex).map((t) => [t, render(t, false)]));
    const display = Object.fromEntries(displayTex.map((t) => [t, render(t, true)]));
    return `export const inline = ${JSON.stringify(inline)};\nexport const display = ${JSON.stringify(display)};`;
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    prerenderTex(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
