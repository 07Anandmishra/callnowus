import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton
} from '@mui/material';
import {
  BookOnline as BookingIcon,
  Build as ServiceIcon,
  People as ProviderIcon,
  AttachMoney as EarningIcon,
  Search as SearchIcon
} from '@mui/icons-material';

const DashboardContent = () => {
  const stats = [
    { title: 'Total Booking', value: '9', icon: <BookingIcon />, color: '#1a73e8', bgColor: '#e8f0fe' },
    { title: 'Total Service', value: '6', icon: <ServiceIcon />, color: '#34a853', bgColor: '#e6f4ea' },
    { title: 'Total Provider', value: '19', icon: <ProviderIcon />, color: '#fbbc04', bgColor: '#fef7e0' },
    { title: 'Total Revenue', value: '₮998.00', icon: <EarningIcon />, color: '#ea4335', bgColor: '#fce8e6' },
  ];

  const monthlyRevenue = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    data: [0.2, 0.4, 0.6, 0.8, 1.0, 0.9, 0.7, 0.5, 0.3, 0.6, 0.8, 1.0]
  };

  const topServices = [
    { name: 'AC Repair', bookings: 45, revenue: '₮2,500' },
    { name: 'Plumbing', bookings: 32, revenue: '₮1,800' },
    { name: 'Electrical', bookings: 28, revenue: '₮1,500' },
    { name: 'Cleaning', bookings: 24, revenue: '₮1,200' },
  ];

  const newProviders = [
    { name: 'John Smith', service: 'AC Repair', status: 'pending', date: '2024-01-15' },
    { name: 'Sarah Johnson', service: 'Plumbing', status: 'approved', date: '2024-01-14' },
    { name: 'Mike Brown', service: 'Electrical', status: 'pending', date: '2024-01-13' },
    { name: 'Emily Davis', service: 'Cleaning', status: 'approved', date: '2024-01-12' },
  ];

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 0.5, fontSize: '1.75rem' }}>
          Welcome back, Admin!
        </Typography>
        <Typography variant="body2" sx={{ color: '#666' }}>
          Here's what's happening with your business today.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ borderRadius: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                  <Box
                    sx={{
                      backgroundColor: stat.bgColor,
                      borderRadius: '8px',
                      p: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {React.cloneElement(stat.icon, { sx: { color: stat.color, fontSize: '20px' } })}
                  </Box>
                  <Button size="small" sx={{ textTransform: 'none', color: '#1a73e8', fontSize: '0.75rem', p: 0 }}>
                    View All
                  </Button>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5, fontSize: '1.5rem' }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ color: '#666', fontSize: '0.75rem' }}>
                  {stat.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Monthly Revenue Chart */}
      <Grid container spacing={2.5}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2.5, borderRadius: '10px' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem' }}>
                Monthly Revenue
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button size="small" variant="outlined" sx={{ fontSize: '0.7rem', py: 0.3 }}>Year</Button>
                <Button size="small" variant="contained" sx={{ fontSize: '0.7rem', py: 0.3 }}>Month</Button>
                <Button size="small" variant="outlined" sx={{ fontSize: '0.7rem', py: 0.3 }}>Week</Button>
              </Box>
            </Box>
            
            <Box sx={{ height: 250 }}>
              <Box sx={{ display: 'flex', height: '100%', flexDirection: 'column' }}>
                {[1.0, 0.8, 0.6, 0.4, 0.2, 0.0].map((val) => (
                  <Box key={val} sx={{ display: 'flex', mb: 1, gap: 1 }}>
                    <Box sx={{ width: 32 }}>
                      <Typography variant="caption" sx={{ fontSize: '0.7rem' }}>{val}</Typography>
                    </Box>
                    <Box sx={{ flex: 1, borderBottom: '1px solid #e8e8e8' }} />
                  </Box>
                ))}
                
                <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 1 }}>
                  {monthlyRevenue.labels.map((label, index) => (
                    <Typography key={index} variant="caption" sx={{ fontSize: '0.65rem' }}>
                      {label}
                    </Typography>
                  ))}
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 1.5, gap: 0.5 }}>
                  {monthlyRevenue.data.map((value, index) => (
                    <Box key={index} sx={{ textAlign: 'center', flex: 1 }}>
                      <Box
                        sx={{
                          height: `${value * 150}px`,
                          backgroundColor: '#1a73e8',
                          borderRadius: '3px',
                          transition: 'height 0.3s ease',
                          cursor: 'pointer',
                          '&:hover': {
                            backgroundColor: '#0d62d9',
                          }
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Top Services */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2.5, borderRadius: '10px' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem' }}>
                Top Services
              </Typography>
              <IconButton size="small">
                <SearchIcon sx={{ fontSize: '18px' }} />
              </IconButton>
            </Box>
            
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Service</TableCell>
                    <TableCell align="right" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Bookings</TableCell>
                    <TableCell align="right" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Revenue</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topServices.map((service, index) => (
                    <TableRow key={index}>
                      <TableCell sx={{ fontSize: '0.75rem', fontWeight: 500 }}>{service.name}</TableCell>
                      <TableCell align="right" sx={{ fontSize: '0.75rem' }}>{service.bookings}</TableCell>
                      <TableCell align="right" sx={{ fontSize: '0.75rem' }}>{service.revenue}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* New Providers Section */}
      <Paper sx={{ mt: 2.5, p: 2.5, borderRadius: '10px' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem' }}>
            New Provider
          </Typography>
          <Button size="small" sx={{ textTransform: 'none', color: '#1a73e8', fontSize: '0.75rem' }}>
            See All
          </Button>
        </Box>
        
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Provider Name</TableCell>
                <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Service</TableCell>
                <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Status</TableCell>
                <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {newProviders.map((provider, index) => (
                <TableRow key={index}>
                  <TableCell sx={{ fontSize: '0.75rem', fontWeight: 500 }}>{provider.name}</TableCell>
                  <TableCell sx={{ fontSize: '0.75rem' }}>{provider.service}</TableCell>
                  <TableCell>
                    <Chip
                      label={provider.status}
                      size="small"
                      sx={{
                        backgroundColor: provider.status === 'approved' ? '#e6f4ea' : '#fef7e0',
                        color: provider.status === 'approved' ? '#34a853' : '#fbbc04',
                        fontWeight: 500,
                        textTransform: 'capitalize',
                        fontSize: '0.7rem',
                        height: '22px'
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.75rem' }}>{provider.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </>
  );
};

export default DashboardContent;