import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

async function fetchTodos(page) {
  const baseUrl = import.meta.env.VITE_JSON_PLACEHOLDER;
  const res = await fetch(
    `${baseUrl}/todos?_page=${page}&_limit=5`
  );
  if (!res.ok) throw new Error("Status: " + res.status);
  return res.json();
}

export default function Todos() {
  const [page, setPage] = useState(1);

  const { data, isPending, isFetching, error } = useQuery({
    queryKey: ["todos", page],
    queryFn: () => fetchTodos(page),
  });

  if (isPending) return <p>Yüklənir...</p>;
  if (error) return <p>Xəta: {error.message}</p>;

  return (
    <div className="">
      <ul>
        {data.map((t) => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>

      <button className="button" onClick={() => setPage((p) => p - 1)} disabled={page === 1}>
        Əvvəlki
      </button>
      <span> {page} </span>
      <button className="button" onClick={() => setPage((p) => p + 1)}>Növbəti</button>

      {isFetching && <small> yenilənir...</small>}
    </div>
  );
}