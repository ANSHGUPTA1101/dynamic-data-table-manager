import Papa from "papaparse";
import { saveAs } from "file-saver";

export function parseCsvFile(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors && results.errors.length) {
          reject(results.errors);
        } else {
          resolve(results.data);
        }
      },
      error: (err) => reject(err),
    });
  });
}

export function exportToCsv(filename = "export.csv", rows = [], columns = []) {
  const data = rows.map((r) => {
    const out = {};
    columns.forEach((col) => {
      out[col] = r[col] ?? "";
    });
    return out;
  });
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  saveAs(blob, filename);
}
