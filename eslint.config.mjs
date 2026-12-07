import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/*
 * Layered architecture (see the build plan):
 *   app → widgets → features → entities → shared
 * Imports only point downward. Slices (one folder in entities/, features/,
 * widgets/) are entered through their index.ts — or server.ts for
 * server-only data reading — never through a deeper file.
 */
const LAYERS = ["app", "widgets", "features", "entities", "shared"];

const upward = (layer) => {
  const above = LAYERS.slice(0, LAYERS.indexOf(layer));
  return above.map((from) => ({
    target: `./src/${layer}`,
    from: `./src/${from}`,
    message: `"${layer}" sits below "${from}" and must not import from it.`,
  }));
};

const deepImports = {
  group: [
    "@/entities/*/*",
    "!@/entities/*/server",
    "@/features/*/*",
    "@/widgets/*/*",
  ],
  message:
    "Import a slice through its front door (index.ts, or server.ts for data), not a file inside it.",
};

const sideways = (layer) => ({
  group: [`@/${layer}/*`],
  message: `A ${layer.replace(/s$/, "")} must not import another ${layer.replace(/s$/, "")}; compose them one layer up.`,
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "import/no-restricted-paths": [
        "error",
        {
          zones: ["widgets", "features", "entities", "shared"].flatMap(upward),
        },
      ],
      "no-restricted-imports": ["error", { patterns: [deepImports] }],
    },
  },
  // Slices on the same layer never import each other (they use relative
  // imports inside themselves).
  ...["widgets", "features", "entities"].map((layer) => ({
    files: [`src/${layer}/**/*.{ts,tsx}`],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [deepImports, sideways(layer)] },
      ],
    },
  })),
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
