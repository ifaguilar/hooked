import type { MediaType } from "@/lib/tmdb/types/model";

export type ServicesParams = {
  type: MediaType;
  id: number;
  country: string;
};

export type ServiceItem = {
  id: number;
  name: string;
  logoPath: string;
};

export type ServiceGroup = {
  label: string;
  services: ServiceItem[];
};
