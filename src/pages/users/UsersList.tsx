import { useEffect, useState, useCallback, memo } from 'react';
import {
  Box, TextField, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, TablePagination, Typography,
  CircularProgress, Alert, Avatar, Chip,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useUsersStore } from '../../store/usersStore';
import { useDebouncedSearch } from '../../hooks/useDebouncedSearch';
import { User } from '../../types';

const UserRow = memo(({ user, onClick }: { user: User; onClick: () => void }) => (
  <TableRow hover sx={{ cursor: 'pointer' }} onClick={onClick}>
    <TableCell>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar src={user.image} sx={{ width: 32, height: 32 }} />
        <Box>
          <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{user.firstName} {user.lastName}</Typography>
          <Typography sx={{ fontSize: 12, color: '#637381' }}>@{user.username}</Typography>
        </Box>
      </Box>
    </TableCell>
    <TableCell sx={{ fontSize: 13 }}>{user.email}</TableCell>
    <TableCell>
      <Chip label={user.gender} size="small" sx={{ fontSize: 12, textTransform: 'capitalize' }} />
    </TableCell>
    <TableCell sx={{ fontSize: 13 }}>{user.phone}</TableCell>
    <TableCell sx={{ fontSize: 13 }}>{user.company?.name || '—'}</TableCell>
  </TableRow>
));
UserRow.displayName = 'UserRow';

const UsersList = () => {
  const { users, total, isLoading, error, fetchUsers } = useUsersStore();
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(10);
  const navigate = useNavigate();

  const handleSearchCallback = useCallback(
    (q: string) => {
      setPage(0);
      fetchUsers(rowsPerPage, 0, q);
    },
    [fetchUsers, rowsPerPage]
  );

  const { searchTerm, handleSearch } = useDebouncedSearch(handleSearchCallback);

  useEffect(() => {
    fetchUsers(rowsPerPage, page * rowsPerPage, searchTerm);
  }, [page, rowsPerPage, fetchUsers, searchTerm]);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>Users</Typography>
        <TextField
          placeholder="Search users..."
          size="small"
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          sx={{ minWidth: 260 }}
        />
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Company</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                    <CircularProgress size={32} />
                  </TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6, color: '#9E9E9E' }}>
                    No users found
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <UserRow key={user.id} user={user} onClick={() => navigate(`/dashboard/users/${user.id}`)} />
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={total}
          page={page}
          onPageChange={(_, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[10]}
        />
      </Paper>
    </Box>
  );
};

export default UsersList;
