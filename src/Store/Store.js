import { configureStore } from '@reduxjs/toolkit'
import patientsReducer from './slices/patientsSlice'
import authReducer from './slices/authSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    patients: patientsReducer,
    auth: authReducer,
    ui: uiReducer,
  },
})