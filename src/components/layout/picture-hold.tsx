import { useHydrated } from "@tanstack/react-router";
import { createContext, use, useState } from "react";
import type { Dispatch, ReactNode, SetStateAction } from "react";

const HeldContext = createContext(false);

const SetHeldContext = createContext<Dispatch<SetStateAction<boolean>>>(
  () => {},
);

type PictureHoldProps = {
  enabled: boolean;
  children: ReactNode;
};

export function PictureHold({ enabled, children }: PictureHoldProps) {
  const hydrated = useHydrated();
  const [held, setHeld] = useState(enabled && !hydrated);

  return (
    <SetHeldContext value={setHeld}>
      <HeldContext value={held}>{children}</HeldContext>
    </SetHeldContext>
  );
}

export function usePictureHold() {
  const setHeld = use(SetHeldContext);

  return { held: use(HeldContext), release: () => setHeld(false) };
}
