// Stable keys for loading skeletons: placeholders have no content to key by,
// and their positions never move.
export function placeholderKeys(count: number): string[] {
  return Array.from({ length: count }, (_, index) => `placeholder-${index}`);
}
