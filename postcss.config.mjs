import { createRequire } from "node:module";
import { resolve } from "node:path";

const require = createRequire(resolve(process.cwd(), "package.json"));

const config = {
  plugins: {
    [require.resolve("@tailwindcss/postcss")]: {},
  },
};

export default config;
