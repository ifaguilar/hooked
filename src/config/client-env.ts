function requireUrl(name: string, value: string | undefined): string {
  if (!value || !URL.canParse(value)) {
    throw new Error(`Missing or invalid environment variable: ${name}`);
  }

  return value;
}

// Each variable is named in full so Vite inlines it at build time.
export const clientEnv = {
  VITE_TMDB_IMAGE_BASE_URL: requireUrl(
    "VITE_TMDB_IMAGE_BASE_URL",
    import.meta.env.VITE_TMDB_IMAGE_BASE_URL,
  ),
  VITE_PORTFOLIO_URL: requireUrl(
    "VITE_PORTFOLIO_URL",
    import.meta.env.VITE_PORTFOLIO_URL,
  ),
};
