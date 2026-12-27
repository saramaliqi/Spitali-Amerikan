import { createReadStream, existsSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Folderi kryesor i projektit, ku janë faqet HTML, css/, js/ dhe images/.
const siteFolder = fileURLToPath(new URL("..", import.meta.url));

// js/data.js nuk ka export, sepse faqet HTML e ngarkojnë me <script>.
// Këtu ia shtojmë export-in vetëm për React. Skedari në disk nuk ndryshon.
function exportSiteData() {
  return {
    name: "export-site-data",
    transform(code, id) {
      if (id.endsWith("/js/data.js")) {
        return { code: code + "\nexport { departments, doctors };\n", map: null };
      }
    }
  };
}

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png"
};

// Gjatë "npm run dev", faqet ekzistuese hapen nga e njëjta adresë si React.
// Kështu linqet, fotot dhe localStorage punojnë pa kopjuar asnjë skedar.
function serveExistingSite() {
  const sitePath = /^\/([\w-]+\.html|(css|js|images|data)\/[\w\-/]+\.\w+)$/;

  return {
    name: "serve-existing-site",
    configureServer(server) {
      server.middlewares.use(function (request, response, next) {
        const path = request.url.split("?")[0];
        const file = join(siteFolder, path);
        const type = contentTypes[extname(path)];

        if (!sitePath.test(path) || !type || !existsSync(file)) {
          next();
          return;
        }

        response.setHeader("Content-Type", type);
        createReadStream(file).pipe(response);
      });
    }
  };
}

export default defineConfig({
  // Shtigje relative, që dist/ të hapet edhe nga një nënfolder.
  base: "./",
  plugins: [react(), exportSiteData(), serveExistingSite()],
  server: {
    open: true,
    // Lejon importin e css/style.css dhe js/data.js, që janë jashtë react-app/.
    fs: { allow: [siteFolder] }
  }
});
