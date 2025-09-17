import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Http } from '../../network/http.ts'
import { users } from '../../network/queryKeys.ts'
import type { User } from './User.ts'

export type UserQueryParams = { _start: number; _limit: number }

async function getUsersList(queryParams: UserQueryParams) {
  try {
    return await Http.get<User[]>(
      'https://jsonplaceholder.typicode.com/users',
      {
        queryParams
      }
    )
  } catch (err) {
    const message = 'Failed to fetch users:' + err
    console.error(message)
    throw new Error(message) // propagate error to React Query
  }
}

export const useFetchUsersList = (queryParams: UserQueryParams) => {
  return useQuery({
    queryKey: users(queryParams),
    queryFn: () => getUsersList(queryParams),
    placeholderData: keepPreviousData,
    retry: 1
  })
}
