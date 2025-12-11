import { useMemo, useState } from "react";
export function useFilteredData(
  data: any[] = [],
  fields: string[] = ["name", "username", "email"]
) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query) return data;
    const q = query.trim().toLowerCase();

    return data.filter((row) => {
      for (const f of fields) {
        const v = row?.[f];
        if (typeof v === "string" && v.toLowerCase().includes(q)) return true;
      }
      return JSON.stringify(row).toLowerCase().includes(q);
    });
  }, [data, query, fields]);

  return { query, setQuery, filtered };
}
