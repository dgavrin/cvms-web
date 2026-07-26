export interface RunForItemsResult {
  success: number;
  failed: number;
}

export async function runForItems<T>(
  items: T[],
  action: (item: T) => Promise<unknown>,
): Promise<RunForItemsResult> {
  let success = 0;
  let failed = 0;
  for (const item of items) {
    try {
      await action(item);
      success += 1;
    } catch {
      failed += 1;
    }
  }

  return { success, failed };
}
