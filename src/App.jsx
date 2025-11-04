import React from "react";
import { Container, CssBaseline, Typography, Box } from "@mui/material";
import DataTable from "./components/DataTable";

export default function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Typography variant="h5" component="h1">
            Dynamic Data Table Manager
          </Typography>
        </Box>

        <DataTable />
      </Container>
    </>
  );
}
