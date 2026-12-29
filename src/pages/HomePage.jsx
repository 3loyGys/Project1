import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import {
  Container, Paper, Typography, TextField, Button, Box, CircularProgress,
} from '@mui/material'
import LocalHospitalIcon from '@mui/icons-material/LocalHospital'
import { login } from '../store/slices/authSlice'
import ThemeToggle from '../components/ThemeToggle'

function HomePage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const validate = () => {
    const newErrors = {}

    if (!username.trim()) {
      newErrors.username = 'Введите логин'
    } else if (username.trim().length < 3) {
      newErrors.username = 'Логин должен быть не короче 3 символов'
    }

    if (!password) {
      newErrors.password = 'Введите пароль'
    } else if (password.length < 4) {
      newErrors.password = 'Пароль должен быть не короче 4 символов'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    setTimeout(() => {
      dispatch(login({ username: username.trim(), role: 'doctor' }))
      navigate('/users')
    }, 800)
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LocalHospitalIcon color="primary" fontSize="large" />
            <Typography variant="h4" component="h1">
              Учёт больных
            </Typography>
          </Box>

          <ThemeToggle />
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Войдите, чтобы продолжить работу
        </Typography>

        <Box component="form" onSubmit={handleLogin} noValidate>
          <TextField
            fullWidth
            label="Логин"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value)
              if (errors.username) {
                setErrors((prev) => ({ ...prev, username: undefined }))
              }
            }}
            error={Boolean(errors.username)}
            helperText={errors.username}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              if (errors.password) {
                setErrors((prev) => ({ ...prev, password: undefined }))
              }
            }}
            error={Boolean(errors.password)}
            helperText={errors.password}
            margin="normal"
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={isSubmitting}
            sx={{ mt: 3, height: 48 }}
          >
            {isSubmitting ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              'Войти'
            )}
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}

export default HomePage