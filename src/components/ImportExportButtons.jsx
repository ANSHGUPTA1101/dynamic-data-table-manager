import React, { useRef } from "react";
import { Button, Stack } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DownloadIcon from "@mui/icons-material/Download";
import { parseCsvFile, exportToCsv } from "../utils/csvUtils";
import { useDispatch, useSelector } from "react-redux";
import { addRows, replaceAllRows } from "../redux/tableSlice";
import { setAllVisibility } from "../redux/columnSlice";

export default function ImportExportButtons({ rowsToExport }) {
  const fileRef = useRef();
  const dispatch = useDispatch();
  const columnsState = useSelector((s) => s.columns);

  const onFileChange = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const data = await parseCsvFile(f);
      const normalized = data.map((d) => {
        const out = {};
        Object.keys(d).forEach((k) => {
          out[k.trim()] = d[k];
        });
        return out;
      });

      const csvKeys = Object.keys(normalized[0] || {});
      const newCols = {};
      csvKeys.forEach((k) => {
        if (!columnsState[k]) newCols[k] = true;
      });
      if (Object.keys(newCols).length) {
        const map = {};
        Object.keys(newCols).forEach((k) => (map[k] = true));
        dispatch(setAllVisibility(map));
      }

      dispatch(addRows(normalized));
      alert("CSV imported successfully: " + normalized.length + " rows");
    } catch (err) {
      console.error(err);
      alert("Failed to parse CSV. Make sure it is a valid CSV with headers.");
    } finally {
      e.target.value = "";
    }
  };

  const handleExport = () => {
    const ordered = Object.entries(columnsState)
      .sort((a, b) => (a[1].order || 0) - (b[1].order || 0))
      .filter(([k, v]) => v.visible)
      .map(([k]) => k);
    exportToCsv("table-export.csv", rowsToExport, ordered);
  };

  return (
    <Stack direction="row" spacing={1}>
      <input
        type="file"
        accept=".csv,text/csv"
        style={{ display: "none" }}
        ref={fileRef}
        onChange={onFileChange}
      />
      <Button
        variant="outlined"
        startIcon={<UploadFileIcon />}
        onClick={() => fileRef.current.click()}
      >
        Import CSV
      </Button>

      <Button
        variant="contained"
        startIcon={<DownloadIcon />}
        onClick={handleExport}
      >
        Export CSV
      </Button>
    </Stack>
  );
}
