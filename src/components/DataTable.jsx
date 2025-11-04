import React, { useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  TablePagination,
  Stack,
  Button,
  Box,
} from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ManageColumnsModal from "./ManageColumnsModal";
import ImportExportButtons from "./ImportExportButtons";
import { useSelector, useDispatch } from "react-redux";
import { deleteRow } from "../redux/tableSlice";

export default function DataTable() {
  const rows = useSelector((s) => s.table.rows);
  const columnsState = useSelector((s) => s.columns);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState({ key: null, dir: "asc" });
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(10);
  const [manageOpen, setManageOpen] = useState(false);

  const visibleColumns = useMemo(() => {
    return Object.entries(columnsState)
      .sort((a, b) => (a[1].order || 0) - (b[1].order || 0))
      .filter(([k, v]) => v.visible)
      .map(([k, v]) => ({ key: k, label: v.label || k }));
  }, [columnsState]);

  const filtered = useMemo(() => {
    if (!search.trim()) return rows;
    const q = search.toLowerCase();
    return rows.filter((r) =>
      Object.keys(r).some((k) => {
        const val = (r[k] ?? "").toString().toLowerCase();
        return val.includes(q);
      })
    );
  }, [rows, search]);

  const sorted = useMemo(() => {
    if (!sortBy.key) return filtered;
    const key = sortBy.key;
    const dir = sortBy.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const va = (a[key] ?? "").toString();
      const vb = (b[key] ?? "").toString();

      if (!isNaN(Number(va)) && !isNaN(Number(vb))) {
        return (Number(va) - Number(vb)) * dir;
      }
      return va.localeCompare(vb) * dir;
    });
  }, [filtered, sortBy]);

  const paged = useMemo(() => {
    const start = page * rowsPerPage;
    return sorted.slice(start, start + rowsPerPage);
  }, [sorted, page, rowsPerPage]);

  const totalRows = sorted.length;

  const toggleSort = (key) => {
    if (sortBy.key === key) {
      setSortBy({ key, dir: sortBy.dir === "asc" ? "desc" : "asc" });
    } else {
      setSortBy({ key, dir: "asc" });
    }
  };

  const onDelete = (id) => {
    if (confirm("Delete this row?")) dispatch(deleteRow(id));
  };

  return (
    <Paper sx={{ p: 2 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <TextField
          size="small"
          placeholder="Global search..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
        />

        <Stack direction="row" spacing={1}>
          <Button variant="outlined" onClick={() => setManageOpen(true)}>
            Manage Columns
          </Button>
          <ImportExportButtons rowsToExport={sorted} />
        </Stack>
      </Stack>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {visibleColumns.map((col) => (
                <TableCell
                  key={col.key}
                  sx={{ fontWeight: "600", cursor: "pointer" }}
                >
                  <Box display="flex" alignItems="center">
                    <span onClick={() => toggleSort(col.key)}>{col.label}</span>
                    {sortBy.key === col.key &&
                      (sortBy.dir === "asc" ? (
                        <ArrowUpwardIcon fontSize="small" />
                      ) : (
                        <ArrowDownwardIcon fontSize="small" />
                      ))}
                  </Box>
                </TableCell>
              ))}
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paged.map((row) => (
              <TableRow key={row.id}>
                {visibleColumns.map((col) => (
                  <TableCell key={col.key}>{row[col.key] ?? ""}</TableCell>
                ))}
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <IconButton
                      size="small"
                      onClick={() => onDelete(row.id)}
                      title="Delete"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path d="M3 6h18" strokeWidth="2" />
                        <path
                          d="M8 6v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V6"
                          strokeWidth="2"
                        />
                        <path d="M10 11v6" strokeWidth="2" />
                        <path d="M14 11v6" strokeWidth="2" />
                      </svg>
                    </IconButton>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}

            {paged.length === 0 && (
              <TableRow>
                <TableCell colSpan={visibleColumns.length + 1} align="center">
                  No rows
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={totalRows}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[rowsPerPage]}
      />

      <ManageColumnsModal
        open={manageOpen}
        onClose={() => setManageOpen(false)}
      />
    </Paper>
  );
}
