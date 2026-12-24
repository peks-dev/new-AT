import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  integrations: [preact()],
  vite: {
    build: {
      // Sin esto, Vite 8 reescribe los @media como (width<=600px), que
      // Safari anterior a 16.4 ignora, y el diseño móvil se rompe ahí.
      cssTarget: ["chrome87", "edge88", "firefox78", "safari14"],
    },
  },
});
