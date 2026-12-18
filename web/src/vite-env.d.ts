/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL base da API (ex.: http://localhost:3333). */
  readonly VITE_API_URL?: string;
  /** "false" esconde os avisos de projeto de demonstração. */
  readonly VITE_DEMO_MODE?: string;
  /** Se definido, a tela de login exibe esta senha de demonstração. */
  readonly VITE_DEMO_PASSWORD_HINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
