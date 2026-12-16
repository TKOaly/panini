import next from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const config = [
  ...next,
  prettier,
  { ignores: ["public/sw.js", "public/workbox-*.js", "public/worker-*.js"] },
];

export default config;
