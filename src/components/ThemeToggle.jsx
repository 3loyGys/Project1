import { useDispatch, useSelector } from 'react-redux'
import { IconButton, Tooltip } from '@mui/material'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import { toggleTheme, selectThemeMode } from '../store/slices/uiSlice'

function ThemeToggle() {
  const mode = useSelector(selectThemeMode)
  const dispatch = useDispatch()

  return (
    <Tooltip title={mode === 'dark' ? 'Светлая тема' : 'Тёмная тема'}>
      <IconButton color="primary" onClick={() => dispatch(toggleTheme())}>
        {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
      </IconButton>
    </Tooltip>
  )
}

export default ThemeToggle