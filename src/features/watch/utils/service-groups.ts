import type { ServiceGroup, ServiceItem } from "@/features/watch/types";
import type {
  CountryWatchServices,
  WatchService,
} from "@/lib/tmdb/types/model";

const MAX_SERVICES = 5;
const RESOLD_OR_CHEAPER =
  /\s+(?:(?:Amazon|Apple TV|Roku Premium) Channel|(?:(?:Standard|Basic) )?with Ads)\s*$/i;

function mainName(name: string): string {
  return name.replace(RESOLD_OR_CHEAPER, "").trim();
}

function toServices(sources: WatchService[]): ServiceItem[] {
  const byMainName = new Map<string, WatchService>();

  for (const service of sources) {
    const name = mainName(service.provider_name);

    if (!byMainName.has(name) || service.provider_name.trim() === name) {
      byMainName.set(name, service);
    }
  }

  return [...byMainName.values()].slice(0, MAX_SERVICES).map((service) => ({
    id: service.provider_id,
    name: service.provider_name.trim(),
    logoPath: service.logo_path,
  }));
}

function paidLabel({ rent, buy }: CountryWatchServices): string {
  if (rent && buy) {
    return "Rent or buy";
  }

  return rent ? "Rent" : "Buy";
}

export function toServiceGroups(
  services: CountryWatchServices = {},
): ServiceGroup[] {
  const { flatrate = [], free = [], ads = [], rent = [], buy = [] } = services;

  return [
    { label: "Stream", services: toServices(flatrate) },
    { label: "Free", services: toServices([...free, ...ads]) },
    { label: paidLabel(services), services: toServices([...rent, ...buy]) },
  ].filter((group) => group.services.length > 0);
}
