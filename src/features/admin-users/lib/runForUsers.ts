import { User } from '@entities/user';

export interface RunForUsersResult {
  success: number;
  failed: number;
}

export async function runForUsers(
  users: User[],
  action: (user: User) => Promise<unknown>,
): Promise<RunForUsersResult> {
  let success = 0;
  let failed = 0;
  for (const item of users) {
    try {
      await action(item);
      success += 1;
    } catch {
      failed += 1;
    }
  }

  return { success, failed };
}
