import { configureStore } from '@reduxjs/toolkit'
import tableReducer from './tableSlice'
import columnReducer from './columnSlice'

export const store = configureStore({
  reducer: {
    table: tableReducer,
    columns: columnReducer,
  },
})
