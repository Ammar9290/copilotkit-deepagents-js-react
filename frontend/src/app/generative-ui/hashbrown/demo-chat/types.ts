// Not on the page — `hashbrown-renderer.tsx` imports `SalesStage` from here.
// Values are the ones its STAGE_COLORS map keys.
export type SalesStage =
  | "prospect"
  | "qualified"
  | "proposal"
  | "negotiation"
  | "closed-won"
  | "closed-lost";
