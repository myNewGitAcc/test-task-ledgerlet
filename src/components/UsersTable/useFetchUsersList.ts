import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { users } from '../../network/queryKeys.ts'
import type { User } from './User.ts'
import localData from './localData.json'

export type UserQueryParams = { _start: number; _limit: number }

async function getUsersList(queryParams: UserQueryParams) {
  try {
    const { _start, _limit } = queryParams
    return (localData as User[]).slice(_start, _start + _limit)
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
