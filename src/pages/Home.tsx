import React, { useState } from "react";
import { Container } from "@mui/material";
import { useNavigate } from "react-router-dom";
import GenericTable from "../shared/components/GenericTable";
import useUsers, { type User } from "../hooks/useUsers";
import type { JSX } from "@emotion/react/jsx-runtime";
import type { Column } from "../shared/components/RowCard";

export const Home = (): JSX.Element => {
  const navigate = useNavigate();
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);

  const { data, totalCount, loading, error } = useUsers(page, rowsPerPage);

  const columns: Column<User>[] = [
    { field: "id", label: "ID" },
    { field: "name", label: "Nombre" },
    { field: "username", label: "Usuario" },
    { field: "email", label: "Email" },
    { field: "phone", label: "Teléfono" },
    {
      label: "Empresa",
      render: (row: User) => row.company?.name ?? "-",
    },
  ];

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <GenericTable<User>
        columns={columns}
        data={data}
        loading={loading}
        error={error ? String(error) : null}
        page={page}
        rowsPerPage={rowsPerPage}
        totalCount={totalCount}
        onPageChange={(newPage: number) => setPage(newPage)}
        onRowsPerPageChange={(newLimit: number) => {
          setRowsPerPage(newLimit);
          setPage(0);
        }}
        rowsPerPageOptions={[5, 10]}
        title="Usuarios"
        searchPlaceholder="Buscar (nombre, usuario, email)"
        onRowClick={(row) => {
          navigate(`/users/${row.id}`);
        }}
      />
    </Container>
  );
};

export default Home;
