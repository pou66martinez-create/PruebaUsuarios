import React from "react";
import { Box, Typography } from "@mui/material";
import SearchOffIcon from "@mui/icons-material/SearchOff";

type Props = {
  query: string;
  noRowsMessage?: string;
};

export default function EmptyState({ query, noRowsMessage = "No hay registros" }: Props) {
  return (
    <Box
      sx={{
        py: 8,
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: 0.95,
      }}
    >
      <Box
        sx={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          bgcolor: "grey.100",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2,
          boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
        }}
      >
        <SearchOffIcon sx={{ fontSize: 60, color: "grey.400" }} />
      </Box>

      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
        {query ? "Sin resultados" : noRowsMessage}
      </Typography>

      {query && (
        <Typography variant="body2" color="text.secondary">
          No encontramos coincidencias para:
          <Box component="span" sx={{ fontWeight: 600, color: "primary.main", ml: 0.5 }}>
            “{query}”
          </Box>
        </Typography>
      )}
    </Box>
  );
}
