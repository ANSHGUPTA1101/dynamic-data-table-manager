import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "dtm_column_visibility_v1";

const defaultColumns = {
  name: { label: "Name", visible: true, order: 0 },
  email: { label: "Email", visible: true, order: 1 },
  age: { label: "Age", visible: true, order: 2 },
  role: { label: "Role", visible: true, order: 3 },
};

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultColumns;
    const parsed = JSON.parse(raw);

    return { ...defaultColumns, ...parsed };
  } catch (e) {
    return defaultColumns;
  }
}

function saveToStorage(obj) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
  } catch (e) {}
}

const columnSlice = createSlice({
  name: "columns",
  initialState: loadFromStorage(),
  reducers: {
    setVisibility(state, action) {
      const { key, visible } = action.payload;
      if (!state[key])
        state[key] = { label: key, visible, order: Object.keys(state).length };
      else state[key].visible = visible;
      saveToStorage(state);
    },
    addColumn(state, action) {
      const { key, label } = action.payload;
      if (!state[key]) {
        state[key] = {
          label: label || key,
          visible: true,
          order: Object.keys(state).length,
        };
        saveToStorage(state);
      }
    },
    removeColumn(state, action) {
      const key = action.payload;
      delete state[key];
      saveToStorage(state);
    },
    setAllVisibility(state, action) {
      const map = action.payload;
      Object.keys(map).forEach((k) => {
        if (!state[k])
          state[k] = {
            label: k,
            visible: map[k],
            order: Object.keys(state).length,
          };
        else state[k].visible = map[k];
      });
      saveToStorage(state);
    },
  },
});

export const { setVisibility, addColumn, removeColumn, setAllVisibility } =
  columnSlice.actions;
export default columnSlice.reducer;
