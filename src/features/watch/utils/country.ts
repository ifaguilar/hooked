export const COUNTRY_CODE = /^[A-Z]{2}$/;
export const DEFAULT_COUNTRY = "US";

const COUNTRIES_WITH_ARTICLE = new Set([
  "AE",
  "BS",
  "CF",
  "DO",
  "GB",
  "GM",
  "MV",
  "NL",
  "PH",
  "US",
]);

const COUNTRY_NAMES = new Intl.DisplayNames("en", { type: "region" });

export function countryPhrase(code: string): string {
  const name = COUNTRY_NAMES.of(code) ?? code;

  return COUNTRIES_WITH_ARTICLE.has(code) ? `the ${name}` : name;
}
