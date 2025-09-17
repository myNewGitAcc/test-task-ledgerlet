import type { UserQueryParams } from '../components/UsersTable/useFetchUsersList.ts';

export const users = (queryParams: UserQueryParams) =>
  [
    'users',
    `_start=${queryParams._start}`,
    `_limit=${queryParams._limit}`
  ] as const;
