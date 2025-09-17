import { useMemo, useState } from 'react';
import type { User } from './User.ts';

type Props = {
  data: User[];
  start: number;
  limit: number;
  prevPage: VoidFunction;
  nextPage: VoidFunction;
  updateLimit: (value: number) => void;
};

type SearchFields = {
  name: string;
  username: string;
  email: string;
  address: string;
  phone: string;
  website: string;
  company: string;
};

function addressView(address: User['address']) {
  return `${address.city}, ${address.street}, ${address.suite}, ${address.zipcode}`;
}

function capitalize(val: string) {
  return val.charAt(0).toUpperCase() + val.slice(1);
}

const filters: ((user: User, search: SearchFields) => boolean)[] = [
  (u, s) => u.name.toLowerCase().includes(s.name.toLowerCase()),
  (u, s) => u.username.toLowerCase().includes(s.username.toLowerCase()),
  (u, s) => u.email.toLowerCase().includes(s.email.toLowerCase()),
  (u, s) =>
    addressView(u.address).toLowerCase().includes(s.address.toLowerCase()),
  (u, s) => u.phone.toLowerCase().includes(s.phone.toLowerCase()),
  (u, s) => u.website.toLowerCase().includes(s.website.toLowerCase()),
  (u, s) => u.company.name.toLowerCase().includes(s.company.toLowerCase())
];

export const TableComponent = ({
  data,
  start,
  limit,
  prevPage,
  nextPage,
  updateLimit
}: Props) => {
  const [search, setSearch] = useState<SearchFields>({
    name: '',
    username: '',
    email: '',
    address: '',
    phone: '',
    website: '',
    company: ''
  });

  // Filtering fetched data
  const filteredData = useMemo(() => {
    return data.filter(user => filters.every(filter => filter(user, search)));
  }, [data, search]);

  // Pagination
  const currentPage = Math.floor(start / limit) + 1;
  const TOTAL_USERS_HARDCODED_VALUE = 10; // jsonplaceholder doesn't send total number of users
  const totalPages = Math.ceil(TOTAL_USERS_HARDCODED_VALUE / limit);

  return (
    <div className="overflow-x-auto flex flex-col gap-4">
      {/* Rows requested per page */}
      <div>
        <label className="mr-2 text-sm">Show per page:</label>
        <select
          value={limit}
          onChange={e => updateLimit(Number(e.target.value))}
          className="p-1 text-sm border rounded">
          <option
            value={5}
            className="bg-gray-500 hover:bg-gray-500">
            5
          </option>
          <option
            value={10}
            className="bg-gray-500 hover:bg-gray-500">
            10
          </option>
        </select>
      </div>
      {/* Pagination controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          className="px-3 py-1 text-sm bg-gray-200 rounded disabled:opacity-50">
          Previous
        </button>
        <span className="text-sm">
          Page {currentPage} of {totalPages || 1}
        </span>
        <button
          onClick={nextPage}
          disabled={currentPage >= totalPages}
          className="px-3 py-1 text-sm bg-gray-200 rounded disabled:opacity-50">
          Next
        </button>
      </div>
      <table className="min-w-full text-sm text-left border border-gray-200">
        <thead className="bg-gray-500">
          <tr>
            {Object.keys(search).map(searchKey => (
              <th
                key={searchKey}
                className="p-2 border">
                {capitalize(searchKey)}
              </th>
            ))}
          </tr>
          <tr>
            {Object.keys(search).map(key => (
              <th
                key={key}
                className="p-2 border">
                <input
                  type="text"
                  value={search[key as keyof typeof search]}
                  onChange={e =>
                    setSearch({ ...search, [key]: e.target.value })
                  }
                  placeholder={`Search ${capitalize(key)}`}
                  className="w-full p-1 text-xs border rounded"
                />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map(user => (
              <tr
                key={user.id}
                className="hover:bg-gray-500">
                <td className="p-2 border">{user.name}</td>
                <td className="p-2 border">{user.username}</td>
                <td className="p-2 border">{user.email}</td>
                <td className="p-2 border">{addressView(user.address)}</td>
                <td className="p-2 border">{user.phone}</td>
                <td className="p-2 border">{user.website}</td>
                <td className="p-2 border">{user.company.name}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={7}
                className="p-4 text-center text-gray-500">
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
