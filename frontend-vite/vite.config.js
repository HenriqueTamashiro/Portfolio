import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr";
import viteImagemin from "vite-plugin-imagemin";

/*
 * Injeta <link rel="preload"> no index.html do build para o que a primeira
 * tela precisa: as 2 fontes e o kanji do Hero (o LCP), na versão do modo atual. Sem isso, o navegador
 * só descobre esses arquivos depois de baixar e executar o JS e o CSS.
 *
 * Os nomes têm hash (kanji-tamashiro-400-AbC123.webp), por isso são lidos
 * do bundle final em vez de escritos à mão. No `vite dev` não há bundle:
 * o plugin não faz nada.
 */
function preloadCritical() {
  return {
    name: "preload-critical",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const files = Object.keys(ctx.bundle ?? {});
        const find = (re) => files.find((f) => re.test(f));

        const tags = [];
        for (const font of [/marcellus-latin-.*\.woff2$/, /montserrat-latin-.*\.woff2$/]) {
          const file = find(font);
          if (file) {
            tags.push({
              tag: "link",
              // crossorigin é obrigatório em preload de fonte (senão baixa 2x)
              attrs: { rel: "preload", as: "font", type: "font/woff2", href: `/${file}`, crossorigin: "" },
              injectTo: "head",
            });
          }
        }

        /*
         * Kanji (LCP): há uma versão clara e uma escura. Um <link> estático
         * com media="(prefers-color-scheme: dark)" erraria quem trocou o modo
         * no botão (a escolha salva no localStorage vence o sistema). Por isso
         * um script inline, com a MESMA regra do script anti-flash do
         * index.html, cria o preload só da versão que a página vai usar.
         * Mesmo srcset/sizes do <img> do Hero: o navegador escolhe o mesmo arquivo.
         */
        const light = {
          sm: find(/kanji-tamashiro-400-(?!dark)[^/]*\.webp$/),
          lg: find(/kanji-tamashiro-(?!400|dark)[^/]*\.webp$/),
        };
        const dark = {
          sm: find(/kanji-tamashiro-400-dark-[^/]*\.webp$/),
          lg: find(/kanji-tamashiro-dark-[^/]*\.webp$/),
        };
        if (light.sm && light.lg && dark.sm && dark.lg) {
          const srcset = (k) => `/${k.sm} 400w, /${k.lg} 520w`;
          tags.push({
            tag: "script",
            children: `(function () {
  var mode;
  try { mode = localStorage.getItem("color-mode"); } catch (e) {}
  if (mode !== "light" && mode !== "dark") {
    mode = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  var l = document.createElement("link");
  l.rel = "preload";
  l.as = "image";
  l.setAttribute("imagesrcset", mode === "dark" ? ${JSON.stringify(srcset(dark))} : ${JSON.stringify(srcset(light))});
  l.setAttribute("imagesizes", "(max-width: 720px) 200px, 260px");
  l.setAttribute("fetchpriority", "high");
  document.head.appendChild(l);
})();`,
            injectTo: "head",
          });
        }
        return tags;
      },
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  server: {
    allowedHosts: true,
  },
  plugins: [
    react(),
    tailwindcss(),
    svgr(),
    preloadCritical(),
    viteImagemin({
      webp: {
        quality: 75,
      },
      pngquant: {
        quality: [0.6, 0.8],
        speed: 4,
      },
      mozjpeg: {
        quality: 75,
      },
    }),
  ],
});
