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
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import PersonRemoveIcon from '@mui/icons-material/PersonRemove'

function BasicPatientsTable({ patients, onDischarge, onDelete }) {
  const statusColor = (status) => (status === 'Выписан' ? 'success' : 'warning')

  return (
    <TableContainer component={Paper} elevation={2}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><strong>ID</strong></TableCell>
            <TableCell><strong>ФИО</strong></TableCell>
            <TableCell><strong>Диагноз</strong></TableCell>
            <TableCell><strong>Палата</strong></TableCell>
            <TableCell><strong>Статус</strong></TableCell>
            <TableCell align="right"><strong>Действия</strong></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {patients.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                Больных пока нет
              </TableCell>
            </TableRow>
          ) : (
            patients.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.id}</TableCell>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.diagnosis}</TableCell>
                <TableCell>{p.ward}</TableCell>
                <TableCell>
                  <Chip label={p.status} color={statusColor(p.status)} size="small" />
                </TableCell>
                <TableCell align="right">
                  {p.status !== 'Выписан' && (
                    <IconButton
                      color="warning"
                      onClick={() => onDischarge(p.id)}
                      title="Выписать"
                    >
                      <PersonRemoveIcon />
                    </IconButton>
                  )}
                  <IconButton
                    color="error"
                    onClick={() => onDelete(p)}
                    title="Удалить"
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default BasicPatientsTable