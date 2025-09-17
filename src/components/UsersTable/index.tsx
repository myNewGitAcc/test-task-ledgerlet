import { useSearchParams } from "react-router-dom";
import { Loader } from "../Loader.tsx";
import { TableComponent } from "./TableComponent.tsx";
import { useFetchUsersList } from "./useFetchUsersList.ts";

export const UsersTable = () => {
  const [params, setParams] = useSearchParams();

  const start = parseInt(params.get("_start") || "0", 10);
  const limit = parseInt(params.get("_limit") || "10", 10);

  const {
    data = [],
    isLoading,
    isError,
  } = useFetchUsersList({
    _start: start,
    _limit: limit,
  });

  const prevPage = () => {
    const newStart = start - limit;
    setParams({
      _start: String(newStart >= 0 ? newStart : 0),
      _limit: String(limit),
    });
  };

  const nextPage = () => {
    setParams({ _start: String(start + limit), _limit: String(limit) });
  };

  const updateLimit = (newLimit: number) => {
    setParams({ _start: "0", _limit: String(newLimit) });
  };

  if (isLoading) return <Loader />;

  if (isError)
    return (
      <div className="text-red-600 p-4">
        Something went wrong. Try again later
      </div>
    );

  return (
    <TableComponent
      data={data}
      start={start}
      limit={limit}
      prevPage={prevPage}
      nextPage={nextPage}
      updateLimit={updateLimit}
    />
  );
};
