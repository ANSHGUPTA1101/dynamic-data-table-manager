import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControlLabel,
  Checkbox,
  TextField,
  Stack,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setVisibility, addColumn } from "../redux/columnSlice";

export default function ManageColumnsModal({ open, onClose }) {
  const columns = useSelector((s) => s.columns);
  const dispatch = useDispatch();
  const [newColName, setNewColName] = useState("");

  const onToggle = (key) => {
    const cur = !!columns[key]?.visible;
    dispatch(setVisibility({ key, visible: !cur }));
  };

  const onAdd = () => {
    const key = newColName.trim();
    if (!key) return alert("Enter column key (no spaces ideally)");

    const norm = key.replace(/\s+/g, "_").toLowerCase();
    dispatch(addColumn({ key: norm, label: key }));
    setNewColName("");
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        <Stack spacing={1} mt={1}>
          {Object.keys(columns)
            .sort((a, b) => (columns[a].order || 0) - (columns[b].order || 0))
            .map((key) => (
              <FormControlLabel
                key={key}
                control={
                  <Checkbox
                    checked={!!columns[key].visible}
                    onChange={() => onToggle(key)}
                  />
                }
                label={columns[key].label || key}
              />
            ))}
        </Stack>

        <Stack direction="row" spacing={1} mt={2} alignItems="center">
          <TextField
            size="small"
            value={newColName}
            onChange={(e) => setNewColName(e.target.value)}
            placeholder="Add column (e.g. Department)"
            fullWidth
          />
          <Button variant="contained" onClick={onAdd}>
            Add
          </Button>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
