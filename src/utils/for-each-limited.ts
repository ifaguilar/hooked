export async function forEachLimited<T>(
  items: readonly T[],
  limit: number,
  task: (item: T) => Promise<void>,
): Promise<void> {
  const queue = items.values();

  async function work() {
    for (const item of queue) {
      // oxlint-disable-next-line eslint/no-await-in-loop
      await task(item);
    }
  }

  await Promise.all(Array.from({ length: limit }, work));
}
