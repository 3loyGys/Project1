import { createSlice } from '@reduxjs/toolkit'

const savedMode = localStorage.getItem('themeMode')
const initialState = {
  themeMode: savedMode === 'dark' ? 'dark' : 'light',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light'
      localStorage.setItem('themeMode', state.themeMode)
    },
    setTheme(state, action) {
      state.themeMode = action.payload
      localStorage.setItem('themeMode', state.themeMode)
    },
  },
})

export const { toggleTheme, setTheme } = uiSlice.actions
export const selectThemeMode = state => state.ui.themeMode
export default uiSlice.reducer