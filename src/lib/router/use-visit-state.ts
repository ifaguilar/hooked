import { useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { locationKey } from "@/lib/router/growing-picture";

export function useVisitState<T>(
  visits: Map<string, T>,
  initial: T,
): [T, (value: T) => void] {
  const router = useRouter();
  const [key] = useState(() => locationKey(router.state.location));
  const [value, setValue] = useState(() => visits.get(key) ?? initial);

  function update(next: T) {
    visits.set(key, next);
    setValue(next);
  }

  return [value, update];
}
