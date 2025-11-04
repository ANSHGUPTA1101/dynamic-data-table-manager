import { createSlice } from "@reduxjs/toolkit";

const defaultData = [
  { id: 1, name: "Ansh", email: "ansh@gmail.com", age: 22, role: "Developer" },
  { id: 2, name: "Riya", email: "riya@gmail.com", age: 25, role: "Designer" },
  { id: 3, name: "Karan", email: "karan@gmail.com", age: 28, role: "Manager" },
  { id: 4, name: "Sara", email: "sara@gmail.com", age: 24, role: "Intern" },
  { id: 5, name: "Vikram", email: "vikram@gmail.com", age: 30, role: "Lead" },
  { id: 6, name: "Nisha", email: "nisha@gmail.com", age: 26, role: "QA" },
  { id: 7, name: "Rohit", email: "rohit@gmail.com", age: 27, role: "DevOps" },
  { id: 8, name: "Meera", email: "meera@gmail.com", age: 23, role: "Support" },
  { id: 9, name: "Arjun", email: "arjun@gmail.com", age: 29, role: "Designer" },
  { id: 10, name: "Tina", email: "tina@gmail.com", age: 21, role: "Intern" },
];

const tableSlice = createSlice({
  name: "table",
  initialState: {
    rows: defaultData,
    nextId: 11,
  },
  reducers: {
    addRows(state, action) {
      action.payload.forEach((r) => {
        state.rows.push({ id: state.nextId++, ...r });
      });
    },
    updateRow(state, action) {
      const { id, changes } = action.payload;
      const idx = state.rows.findIndex((x) => x.id === id);
      if (idx !== -1) state.rows[idx] = { ...state.rows[idx], ...changes };
    },
    deleteRow(state, action) {
      const id = action.payload;
      state.rows = state.rows.filter((r) => r.id !== id);
    },
    replaceAllRows(state, action) {
      state.rows = action.payload.map((r, i) => ({ id: i + 1, ...r }));
      state.nextId = state.rows.length + 1;
    },
  },
});

export const { addRows, updateRow, deleteRow, replaceAllRows } =
  tableSlice.actions;
export default tableSlice.reducer;
