import { MS_PER_SECOND } from "@/config/constants";
import { COUNTRY_CODE, DEFAULT_COUNTRY } from "@/features/watch/utils/country";

const COUNTRY_PATH = "/api/country";
const TIMEOUT_SECONDS = 2;

export async function fetchCountry(): Promise<string> {
  try {
    const response = await fetch(COUNTRY_PATH, {
      signal: AbortSignal.timeout(TIMEOUT_SECONDS * MS_PER_SECOND),
    });

    const country = await response.text();

    return response.ok && COUNTRY_CODE.test(country)
      ? country
      : DEFAULT_COUNTRY;
  } catch {
    return DEFAULT_COUNTRY;
  }
}
