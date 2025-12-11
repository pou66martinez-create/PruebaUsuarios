import React from "react";
import { Box, Avatar, Stack, Typography, Divider, IconButton } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

export type Column<Row = any> = {
  field?: string;
  label: string;
  render?: (row: Row) => React.ReactNode;
  align?: "left" | "right" | "center";
  width?: string | number;
};

type Props<Row> = {
  row: Row;
  index: number;
  columns: Column<Row>[];
  page: number;
  rowsPerPage: number;
  query: string;
  onRowClick?: (row: Row) => void;
  highlightFn: (t: string | number | undefined, q: string) => React.ReactNode;
};

export default function RowCard<Row extends Record<string, any> = any>({
  row,
  index,
  columns,
  page,
  rowsPerPage,
  query,
  onRowClick,
  highlightFn,
}: Props<Row>) {
  const primary = (
    <Stack direction="row" spacing={2} alignItems="center" sx={{ minWidth: 240 }}>
      <Typography variant="subtitle2" color="text.secondary" sx={{ width: 28 }}>
        {index + 1 + page * rowsPerPage}
      </Typography>

      <Avatar src={(row as any).avatar ?? ""} alt={(row as any).name ?? String((row as any).id ?? "")} sx={{ width: 40, height: 40 }} />

      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          {highlightFn((row as any).name ?? "-", query)}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {highlightFn((row as any).email ?? "-", query)}
        </Typography>
      </Box>
    </Stack>
  );

  const secondary = columns
    .filter((c) => c.field !== "name" && c.field !== "email")
    .map((c) => {
      const raw = typeof c.render === "function" ? c.render(row) : (row as any)[c.field ?? ""] ?? "-";
      const primitive = typeof raw === "string" || typeof raw === "number";
      return (
        <Box key={c.field ?? c.label} sx={{ minWidth: 120, mr: 2 }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
            {c.label}
          </Typography>
          {primitive ? <Typography variant="body2">{highlightFn(String(raw), query)}</Typography> : <Box>{raw as React.ReactNode}</Box>}
        </Box>
      );
    });

  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        borderRadius: 2,
        boxShadow: "0 6px 18px rgba(15, 23, 42, 0.06)",
        p: { xs: 1.25, sm: 1.5 },
        mb: 1.25,
        display: "flex",
        alignItems: "center",
        cursor: onRowClick ? "pointer" : "default",
      }}
      onClick={() => onRowClick?.(row)}
      role={onRowClick ? "button" : undefined}
      tabIndex={onRowClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (!onRowClick) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onRowClick(row);
        }
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", width: "100%", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {primary}
          <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />
          <Box sx={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>{secondary}</Box>
        </Box>

        <Box>
          <IconButton
            size="small"
            aria-label="detalles"
            onClick={(e) => {
              e.stopPropagation();
              onRowClick?.(row);
            }}
          >
            <MoreVertIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
