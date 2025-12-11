import React from "react";
import { Paper, Box, CircularProgress, Typography } from "@mui/material";
import TablePagination from "@mui/material/TablePagination";
import Header from "./Header";
import EmptyState from "./EmptyState";
import { useFilteredData } from "../../hooks/useFilteredData";
import type { Column } from "./RowCard";
import RowCard from "./RowCard";

export type GenericTableProps<Row = any> = {
  columns: Column<Row>[];
  data: Row[];
  loading?: boolean;
  error?: string | null;
  page?: number;
  rowsPerPage?: number;
  totalCount?: number | undefined;
  onPageChange?: (newPage: number) => void;
  onRowsPerPageChange?: (newRowsPerPage: number) => void;
  rowsPerPageOptions?: number[];
  noRowsMessage?: string;
  title?: string;
  searchPlaceholder?: string;
  dense?: boolean;
  onRowClick?: (row: Row) => void;
};

export default function GenericTable<Row extends Record<string, any> = any>({
  columns,
  data,
  loading = false,
  error = null,
  page = 0,
  rowsPerPage = 10,
  totalCount = undefined,
  onPageChange = () => {},
  onRowsPerPageChange = () => {},
  rowsPerPageOptions = [10, 20, 30, 50],
  noRowsMessage = "No hay registros",
  title = "Registros",
  searchPlaceholder = "Buscar...",
  onRowClick,
}: GenericTableProps<Row>) {
  const { query, setQuery, filtered } = useFilteredData<Row>(data);

  const showingCount = filtered.length;

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        borderRadius: 3,
        p: { xs: 1.5, sm: 2.5 },
        bgcolor: "background.default",
      }}
    >
      <Header
        title={title}
        query={query}
        setQuery={setQuery}
        showingCount={showingCount}
        totalCount={totalCount}
        placeholder={searchPlaceholder}
      />

      {loading ? (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Box py={4}>
          <Typography color="error">Error: {String(error)}</Typography>
        </Box>
      ) : filtered.length === 0 ? (
        <EmptyState query={query} noRowsMessage={noRowsMessage} />
      ) : (
        <>
          <Box>
            {filtered.map((row, idx) => (
              <RowCard
                key={(row as any).id ?? idx}
                row={row}
                index={idx}
                columns={columns as any}
                page={page}
                rowsPerPage={rowsPerPage}
                query={query}
                onRowClick={onRowClick}
                highlightFn={(t, q) => {
                  if (t === undefined || t === null) return "-";
                  const s = String(t);
                  if (!q) return s;
                  const low = q.trim().toLowerCase();
                  const pos = s.toLowerCase().indexOf(low);
                  if (pos === -1) return s;
                  return (
                    <>
                      {s.slice(0, pos)}
                      <Box component="span" sx={{ bgcolor: "success.main", color: "success.contrastText", px: 0.5, borderRadius: 0.5, fontWeight: 600 }}>
                        {s.slice(pos, pos + low.length)}
                      </Box>
                      {s.slice(pos + low.length)}
                    </>
                  );
                }}
              />
            ))}
          </Box>

          <Box mt={1} display="flex" justifyContent="flex-end" alignItems="center">
            <TablePagination
              component="div"
              count={typeof totalCount === "number" ? totalCount : -1}
              page={page}
              onPageChange={(_e, newPage) => onPageChange(newPage)}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={(e) => onRowsPerPageChange(parseInt((e.target as HTMLInputElement).value, 10))}
              rowsPerPageOptions={rowsPerPageOptions}
              labelRowsPerPage="Filas"
              labelDisplayedRows={({ from, to, count }) => (typeof count === "number" ? `${from}-${to} de ${count}` : `${from}-${to}`)}
              sx={{
                "& .MuiTablePagination-actions": { ml: 1 },
                "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
                  display: { xs: "none", sm: "block" },
                },
              }}
            />
          </Box>
        </>
      )}
    </Paper>
  );
}
