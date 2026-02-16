import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, Typography, Avatar, Button, Grid, Chip, CircularProgress,
} from '@mui/material';
import { ArrowBack, Email, Phone, LocationOn, Business } from '@mui/icons-material';
import { useUsersStore } from '../../store/usersStore';

const UserDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentUser, isLoading, fetchUserById } = useUsersStore();

  useEffect(() => {
    if (id) fetchUserById(Number(id));
  }, [id, fetchUserById]);

  if (isLoading || !currentUser) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  const u = currentUser;

  return (
    <Box>
      <Button startIcon={<ArrowBack />} onClick={() => navigate('/dashboard/users')} sx={{ mb: 3 }}>
        Back to Users
      </Button>

      <Card>
        <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3, alignItems: { sm: 'center' }, mb: 4 }}>
            <Avatar src={u.image} sx={{ width: 96, height: 96 }} />
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {u.firstName} {u.lastName}
              </Typography>
              <Typography sx={{ color: '#637381', fontSize: 14 }}>@{u.username}</Typography>
              <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                <Chip label={u.gender} size="small" sx={{ textTransform: 'capitalize' }} />
                <Chip label={`Age: ${u.age}`} size="small" variant="outlined" />
              </Box>
            </Box>
          </Box>

          <Grid container spacing={3}>
            {[
              { icon: <Email />, label: 'Email', value: u.email },
              { icon: <Phone />, label: 'Phone', value: u.phone },
              { icon: <LocationOn />, label: 'Address', value: u.address ? `${u.address.address}, ${u.address.city}, ${u.address.state}` : '—' },
              { icon: <Business />, label: 'Company', value: u.company ? `${u.company.name} — ${u.company.title}` : '—' },
            ].map((item) => (
              <Grid item xs={12} sm={6} key={item.label}>
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                  <Box sx={{ color: '#1565C0', mt: 0.2 }}>{item.icon}</Box>
                  <Box>
                    <Typography sx={{ fontSize: 12, color: '#9E9E9E', fontWeight: 500 }}>{item.label}</Typography>
                    <Typography sx={{ fontSize: 14, fontWeight: 500 }}>{item.value}</Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default UserDetail;
