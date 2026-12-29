import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  Container, Paper, Typography, Button, Box,
  Snackbar, Alert,
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions,
  TextField,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import LogoutIcon from '@mui/icons-material/Logout'
import {
  addPatient, deletePatient, dischargePatient,
  selectAllPatients, selectPatientsCount,
  setLoading, selectPatientsLoading,
} from '../store/slices/patientsSlice'
import { selectUser, logout } from '../store/slices/authSlice'
import LoadingScreen from '../components/LoadingScreen'
import BasicPatientsTable from '../components/BasicPatientsTable'
import CustomPatientsTable from '../components/CustomPatientsTable'
import ThemeToggle from '../components/ThemeToggle'

function SecondPage() {
  const patients = useSelector(selectAllPatients)
  const count = useSelector(selectPatientsCount)
  const user = useSelector(selectUser)
  const loading = useSelector(selectPatientsLoading)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [diagnosis, setDiagnosis] = useState('')
  const [ward, setWard] = useState('')
  const [errors, setErrors] = useState({})

  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' })

  const [openAdd, setOpenAdd] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)
  const [patientToDelete, setPatientToDelete] = useState(null)

  useEffect(() => {
    dispatch(setLoading(true))
    const timer = setTimeout(() => dispatch(setLoading(false)), 800)
    return () => clearTimeout(timer)
  }, [dispatch])

  if (loading) {
    return <LoadingScreen text="Загружаем список больных..." />
  }

  const validate = () => {
    const newErrors = {}

    if (!name.trim()) {
      newErrors.name = 'Введите ФИО'
    } else if (name.trim().length < 2) {
      newErrors.name = 'Слишком короткое имя'
    } else if (/\d/.test(name)) {
      newErrors.name = 'Имя не должно содержать цифр'
    }

    if (!diagnosis.trim()) {
      newErrors.diagnosis = 'Введите диагноз'
    } else if (diagnosis.trim().length < 3) {
      newErrors.diagnosis = 'Слишком короткий диагноз'
    } else if (/\d/.test(diagnosis)) {
      newErrors.diagnosis = 'Диагноз не должен содержать цифр'
    }

    if (!ward) {
      newErrors.ward = 'Введите палату'
    } else {
      const n = Number(ward)
      if (Number.isNaN(n)) {
        newErrors.ward = 'Должно быть число'
      } else if (!Number.isInteger(n)) {
        newErrors.ward = 'Только целое число'
      } else if (n < 1 || n > 500) {
        newErrors.ward = 'Палата от 1 до 500'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleOpenAdd = () => {
    setName('')
    setDiagnosis('')
    setWard('')
    setErrors({})
    setOpenAdd(true)
  }

  const handleCloseAdd = () => setOpenAdd(false)

  const handleAdd = () => {
    if (!validate()) return

    dispatch(addPatient({
      name: name.trim(),
      diagnosis: diagnosis.trim(),
      ward: Number(ward),
    }))

    setOpenAdd(false)
    setSnack({ open: true, message: 'Больной добавлен', severity: 'success' })
  }

  const handleOpenDelete = (patient) => {
    setPatientToDelete(patient)
    setOpenDelete(true)
  }

  const handleCloseDelete = () => {
    setOpenDelete(false)
    setPatientToDelete(null)
  }

  const handleConfirmDelete = () => {
    if (patientToDelete) {
      dispatch(deletePatient(patientToDelete.id))
      setSnack({
        open: true,
        message: `Больной «${patientToDelete.name}» удалён`,
        severity: 'warning',
      })
    }
    handleCloseDelete()
  }

  const handleDischarge = (id) => {
    dispatch(dischargePatient(id))
    setSnack({ open: true, message: 'Больной выписан', severity: 'info' })
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 3, mb: 5 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Typography variant="h4" component="h1">
          Список больных ({count})
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {user && (
            <Typography variant="body2" color="text.secondary">
              Врач: {user.username}
            </Typography>
          )}

          <ThemeToggle />

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenAdd}
          >
            Добавить больного
          </Button>

          <Button
            variant="outlined"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            Выйти
          </Button>
        </Box>
      </Box>

      <Paper elevation={1} sx={{ p: 2, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Список больных 1
        </Typography>
        <BasicPatientsTable
          patients={patients}
          onDischarge={handleDischarge}
          onDelete={handleOpenDelete}
        />
      </Paper>

      <Paper elevation={1} sx={{ p: 2, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Список больных 2
        </Typography>
        <CustomPatientsTable
          patients={patients}
          onDischarge={handleDischarge}
          onDelete={handleOpenDelete}
        />
      </Paper>

      <Box sx={{ mt: 3 }}>
        <Button variant="text" onClick={() => navigate('/')}>
          ← На главную
        </Button>
      </Box>

      <Dialog open={openAdd} onClose={handleCloseAdd} maxWidth="sm" fullWidth>
        <DialogTitle>Добавить больного</DialogTitle>

        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault()
            handleAdd()
          }}
        >
          <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
              <TextField
                label="ФИО"
                value={name}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/\d/g, '')
                  setName(cleaned)
                  if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                }}
                error={Boolean(errors.name)}
                helperText={errors.name}
                fullWidth
                autoFocus
              />

              <TextField
                label="Диагноз"
                value={diagnosis}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/\d/g, '')
                  setDiagnosis(cleaned)
                  if (errors.diagnosis) setErrors((p) => ({ ...p, diagnosis: undefined }))
                }}
                error={Boolean(errors.diagnosis)}
                helperText={errors.diagnosis}
                fullWidth
              />

              <TextField
                label="Палата"
                type="number"
                value={ward}
                onChange={(e) => {
                  setWard(e.target.value)
                  if (errors.ward) setErrors((p) => ({ ...p, ward: undefined }))
                }}
                error={Boolean(errors.ward)}
                helperText={errors.ward}
                fullWidth
              />
            </Box>
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button type="button" onClick={handleCloseAdd}>
              Отмена
            </Button>
            <Button type="submit" variant="contained">
              Добавить
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      <Dialog open={openDelete} onClose={handleCloseDelete} maxWidth="xs" fullWidth>
        <DialogTitle>Удалить больного?</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Вы уверены, что хотите удалить больного{' '}
            <strong>{patientToDelete?.name}</strong>? Это действие нельзя отменить.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleCloseDelete}>Отмена</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleConfirmDelete}
          >
            Удалить
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snack.open}
        autoHideDuration={2500}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          severity={snack.severity}
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Container>
  )
}

export default SecondPage