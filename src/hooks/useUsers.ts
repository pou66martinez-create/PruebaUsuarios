import { useEffect, useState } from "react";

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone?: string;
  company?: {
    name: string;
  };
  [key: string]: any;
}

export default function useUsers(page: number = 0, limit: number = 10) {
  const [data, setData] = useState<User[]>([]);
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function fetchUsers() {
      try {
        setLoading(true);
        setError(null);

        const pageOne = page + 1;
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users?_page=${pageOne}&_limit=${limit}`
        );

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const items: User[] = await res.json();
        if (!mounted) return;

        setData(items);

        const header = res.headers.get("x-total-count");
        setTotalCount(header ? parseInt(header, 10) : undefined);
      } catch (err: any) {
        if (!mounted) return;
        setError(err.message ?? "Error");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    }

    fetchUsers();

    return () => {
      mounted = false;
    };
  }, [page, limit]);

  return { data, totalCount, loading, error };
}
