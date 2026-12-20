export async function forEachLimited<T>(
  items: readonly T[],
  limit: number,
  task: (item: T) => Promise<void>,
): Promise<void> {
  const queue = items.values();

  async function work(): Promise<void> {
    const next = queue.next();

    if (next.done) {
      return;
    }

    await task(next.value);
    await work();
  }

  await Promise.all(Array.from({ length: limit }, work));
}
