import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Http } from '../../network/http.ts';
import { users } from '../../network/queryKeys.ts';
import type { User } from './User.ts';

export type UserQueryParams = { _start: number; _limit: number };

async function getUsersList(queryParams: UserQueryParams) {
  return await Http.get<User[]>('https://jsonplaceholder.typicode.com/users', {
    queryParams
  });
}

export const useFetchUsersList = (queryParams: UserQueryParams) => {
  return useQuery({
    queryKey: users(queryParams),
    queryFn: () => getUsersList(queryParams),
    placeholderData: keepPreviousData,
  });
};
