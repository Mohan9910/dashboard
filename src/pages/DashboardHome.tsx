import { useEffect } from 'react';
import { Box, Grid, Card, CardContent, Typography } from '@mui/material';
import { People, ShoppingCart, TrendingUp, AttachMoney } from '@mui/icons-material';
import { useUsersStore } from '../store/usersStore';
import { useProductsStore } from '../store/productsStore';

const stats = [
  { label: 'Total Users', icon: <People />, color: '#1565C0', key: 'users' },
  { label: 'Total Products', icon: <ShoppingCart />, color: '#2E7D32', key: 'products' },
  { label: 'Revenue', icon: <AttachMoney />, color: '#E65100', key: 'revenue' },
  { label: 'Growth', icon: <TrendingUp />, color: '#6A1B9A', key: 'growth' },
];

const DashboardHome = () => {
  const { total: usersTotal, fetchUsers } = useUsersStore();
  const { total: productsTotal, fetchProducts } = useProductsStore();

  useEffect(() => {
    fetchUsers(1, 0);
    fetchProducts(1, 0);
  }, [fetchUsers, fetchProducts]);

  const getStatValue = (key: string) => {
    switch (key) {
      case 'users': return usersTotal;
      case 'products': return productsTotal;
      case 'revenue': return '$48.2K';
      case 'growth': return '+12.5%';
      default: return 0;
    }
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
        Overview
      </Typography>
      <Grid container spacing={3}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.key}>
            <Card>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '12px',
                    bgcolor: `${stat.color}14`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: stat.color,
                  }}
                >
                  {stat.icon}
                </Box>
                <Box>
                  <Typography sx={{ color: '#637381', fontSize: 13, fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1A2027' }}>
                    {getStatValue(stat.key)}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default DashboardHome;
