import { useState, useMemo } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Box,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  InputAdornment,
  Avatar,
  Typography,
  Tooltip,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import DeleteIcon from '@mui/icons-material/Delete'
import PersonRemoveIcon from '@mui/icons-material/PersonRemove'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'

function CustomPatientsTable({ patients, onDischarge, onDelete }) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortField, setSortField] = useState('name')
  const [sortDir, setSortDir] = useState('asc')

  const visiblePatients = useMemo(() => {
    let list = [...patients]

    if (statusFilter !== 'all') {
      list = list.filter((p) => p.status === statusFilter)
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.diagnosis.toLowerCase().includes(q),
      )
    }

    list.sort((a, b) => {
      if (sortField === 'ward') {
        return sortDir === 'asc' ? a.ward - b.ward : b.ward - a.ward
      }
      return sortDir === 'asc'
        ? a.name.localeCompare(b.name, 'ru')
        : b.name.localeCompare(a.name, 'ru')
    })

    return list
  }, [patients, search, statusFilter, sortField, sortDir])

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const getInitials = (name) =>
    name
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0].toUpperCase())
      .slice(0, 2)
      .join('')

  const statusColor = (status) => (status === 'Выписан' ? 'success' : 'warning')

  const treatingCount = visiblePatients.filter((p) => p.status === 'Лечится').length
  const dischargedCount = visiblePatients.filter((p) => p.status === 'Выписан').length

  const SortIcon = ({ field }) => {
    if (sortField !== field) return null
    return sortDir === 'asc' ? (
      <ArrowUpwardIcon fontSize="small" sx={{ ml: 0.5, verticalAlign: 'middle' }} />
    ) : (
      <ArrowDownwardIcon fontSize="small" sx={{ ml: 0.5, verticalAlign: 'middle' }} />
    )
  }

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          mb: 2,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <TextField
          size="small"
          placeholder="Поиск по ФИО или диагнозу..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 260 }}
        />

        <ToggleButtonGroup
          size="small"
          exclusive
          value={statusFilter}
          onChange={(_, val) => val && setStatusFilter(val)}
        >
          <ToggleButton value="all">Все</ToggleButton>
          <ToggleButton value="Лечится">Лечится</ToggleButton>
          <ToggleButton value="Выписан">Выписан</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <TableContainer
        component={Paper}
        elevation={4}
        sx={{ maxHeight: 440, borderRadius: 2, overflowX: 'auto' }}
      >
        <Table stickyHeader>
          <TableHead>
            <TableRow
              sx={{
                '& th': {
                  background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: 0.4,
                  borderBottom: 'none',
                },
              }}
            >
              <TableCell sx={{ width: 48 }}>№</TableCell>
              <TableCell
                onClick={() => handleSort('name')}
                sx={{ cursor: 'pointer', userSelect: 'none' }}
              >
                ФИО <SortIcon field="name" />
              </TableCell>
              <TableCell>Диагноз</TableCell>
              <TableCell
                onClick={() => handleSort('ward')}
                sx={{ cursor: 'pointer', userSelect: 'none' }}
              >
                Палата <SortIcon field="ward" />
              </TableCell>
              <TableCell>Статус</TableCell>
              <TableCell align="right">Действия</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {visiblePatients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 5, color: 'text.secondary' }}>
                  {patients.length === 0
                    ? 'Больных пока нет'
                    : 'По вашему запросу ничего не найдено'}
                </TableCell>
              </TableRow>
            ) : (
              visiblePatients.map((p, idx) => {
                const isDischarged = p.status === 'Выписан'
                return (
                  <TableRow
                    key={p.id}
                    hover
                    sx={{
                      '&:nth-of-type(odd)': { backgroundColor: 'action.hover' },
                      borderLeft: `4px solid ${isDischarged ? '#2e7d32' : '#ed6c02'}`,
                      transition: 'background-color 0.2s',
                      '&:hover': {
                        backgroundColor: 'rgba(25, 118, 210, 0.08) !important',
                      },
                    }}
                  >
                    <TableCell sx={{ color: 'text.secondary', fontSize: 13 }}>
                      {idx + 1}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar
                          sx={{
                            width: 34,
                            height: 34,
                            fontSize: 13,
                            bgcolor: isDischarged ? 'success.main' : 'primary.main',
                          }}
                        >
                          {getInitials(p.name)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {p.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            ID: {p.id}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{p.diagnosis}</TableCell>
                    <TableCell>
                      <Chip
                        label={`Палата ${p.ward}`}
                        size="small"
                        variant="outlined"
                        color="primary"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={p.status}
                        size="small"
                        color={statusColor(p.status)}
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      {!isDischarged && (
                        <Tooltip title="Выписать">
                          <IconButton
                            color="warning"
                            size="small"
                            onClick={() => onDischarge(p.id)}
                          >
                            <PersonRemoveIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                      <Tooltip title="Удалить">
                        <IconButton
                          color="error"
                          size="small"
                          onClick={() => onDelete(p)}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Box
        sx={{
          mt: 1.5,
          px: 2,
          py: 1,
          display: 'flex',
          gap: 3,
          justifyContent: 'flex-end',
          bgcolor: 'action.hover',
          borderRadius: 1,
          flexWrap: 'wrap',
        }}
      >
        <Typography variant="body2">
          Показано: <strong>{visiblePatients.length}</strong>
        </Typography>
        <Typography variant="body2" color="warning.dark">
          Лечится: <strong>{treatingCount}</strong>
        </Typography>
        <Typography variant="body2" color="success.dark">
          Выписано: <strong>{dischargedCount}</strong>
        </Typography>
      </Box>
    </Box>
  )
}

export default CustomPatientsTable