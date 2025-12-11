import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Typography,
  Avatar,
  Stack,
  Divider,
  IconButton,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import type { User } from "../hooks/useUsers";
import type { JSX } from "@emotion/react/jsx-runtime";

export default function UserDetail(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let mounted = true;
    const fetchUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: User = await res.json();
        if (!mounted) return;
        setUser(data);
      } catch (err: any) {
        if (!mounted) return;
        setError(err.message ?? "Error");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };
    fetchUser();
    return () => {
      mounted = false;
    };
  }, [id]);

  return (
    <Box sx={{ p: 3, display: "flex", justifyContent: "center" }}>
      <Box sx={{ width: { xs: "100%", sm: 520 } }}>
        <IconButton
          aria-label="back"
          size="small"
          onClick={() => navigate(-1)}
          sx={{ mb: 1 }}
        >
          <ArrowBackIcon />
        </IconButton>

        <Card
          elevation={8}
          sx={{
            borderRadius: 3,
            overflow: "visible",
            position: "relative",
          }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            {loading ? (
              <Box display="flex" justifyContent="center" py={6}>
                <CircularProgress />
              </Box>
            ) : error ? (
              <Typography color="error">Error: {error}</Typography>
            ) : !user ? (
              <Typography>No se encontró el usuario</Typography>
            ) : (
              <Box sx={{ textAlign: "center" }}>
                <Box
                  sx={{
                    width: 110,
                    height: 110,
                    borderRadius: "50%",
                    mx: "auto",
                    mb: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background:
                      "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(16,185,129,0.08))",
                    boxShadow: "0 10px 30px rgba(16,24,40,0.06)",
                  }}
                >
                  <Avatar
                    sx={{
                      width: 86,
                      height: 86,
                      bgcolor: "primary.main",
                      fontWeight: 700,
                      color: "primary.contrastText",
                      backgroundImage:
                        "linear-gradient(135deg, rgba(99,102,241,0.95), rgba(16,185,129,0.95))",
                    }}
                    src={user?.avatar ?? ""}
                    alt={user.name ?? "User"}
                  >
                    {user.name?.[0]?.toUpperCase() ?? "U"}
                  </Avatar>
                </Box>

                <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
                  {user.name}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  @{user.username}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Stack spacing={1} sx={{ mb: 2 }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    justifyContent="center"
                  >
                    <EmailOutlinedIcon fontSize="small" color="action" />
                    <Typography variant="body2">{user.email}</Typography>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    justifyContent="center"
                  >
                    <PhoneOutlinedIcon fontSize="small" color="action" />
                    <Typography variant="body2">{user.phone}</Typography>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    justifyContent="center"
                  >
                    <LocationOnOutlinedIcon fontSize="small" color="action" />
                    <Typography variant="body2">
                      {user.address?.street}, {user.address?.city}
                    </Typography>
                  </Stack>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block", mt: 3 }}
                >
                  Company: <strong>{user.company?.name ?? "-"}</strong>
                </Typography>
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
