import React from "react";
import { Box, TextField, InputAdornment, IconButton, Typography} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

type Props = {
  title?: string;
  query: string;
  setQuery: (q: string) => void;
  showingCount: number;
  totalCount?: number;
  placeholder?: string;
  maxWidth?: number | string;
};

export default function Header({
  title = "Registros",
  query,
  setQuery,
  showingCount,
  totalCount,
  placeholder = "Buscar...",
  maxWidth = 420,
}: Props) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 2,
        gap: 2,
        flexDirection: { xs: "column", sm: "row" },
      }}
    >
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {showingCount} items {typeof totalCount === "number" ? `· de ${totalCount}` : ""}
        </Typography>
      </Box>

      <Box sx={{ width: { xs: "100%", sm: maxWidth } }}>
        <TextField
          fullWidth
          size="medium"
          value={query}
          placeholder={placeholder}
          onChange={(e) => setQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
            endAdornment: query ? (
              <InputAdornment position="end">
                <IconButton size="small" onClick={() => setQuery("")} aria-label="clear search">
                  <ClearIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : undefined,
          }}
          sx={{
            bgcolor: "common.white",
            borderRadius: 2,
            boxShadow: "0 2px 6px rgba(15,23,42,0.04)",
          }}
        />
      </Box>
    </Box>
  );
}
