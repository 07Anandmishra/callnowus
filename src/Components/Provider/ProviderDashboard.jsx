import React, { useState } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Grid,
  Card,
  CardContent,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  useTheme,
  alpha,
  Tabs,
  Tab,
  Stack,
  useMediaQuery,
  SwipeableDrawer,
  BottomNavigation,
  BottomNavigationAction,
  Fab,
  Zoom
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Build as ServiceIcon,
  BookOnline as BookingIcon,
  Gavel as BidsIcon,
  People as HandymanIcon,
  Payment as PaymentIcon,
  Store as StoreIcon,
  ChevronLeft as ChevronLeftIcon,
  Search as SearchIcon,
  TrendingUp as TrendingUpIcon,
  ShoppingCart as ShoppingCartIcon,
  Receipt as ReceiptIcon,
  PhotoLibrary as GalleryIcon,
  CalendarToday as CalendarIcon,
  AttachMoney as MoneyIcon,
  Close as CloseIcon,
  Home as HomeIcon,
  Person as PersonIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';
import logo from '../../assets/logo.webp';

const drawerWidth = 260;

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, page: 'dashboard' },
  { text: 'Service', icon: <ServiceIcon />, page: 'service' },
  { text: 'Booking', icon: <BookingIcon />, page: 'booking' },
  { text: 'Bids', icon: <BidsIcon />, page: 'bids' },
  { text: 'Handyman', icon: <HandymanIcon />, page: 'handyman' },
  { text: 'Payment', icon: <PaymentIcon />, page: 'payment' },
  { text: 'Store', icon: <StoreIcon />, page: 'store' },
];

const ProviderDashboard = () => {
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [bottomNavValue, setBottomNavValue] = useState(0);
  const [activePage, setActivePage] = useState('dashboard');
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  
  // Responsive breakpoints
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const handleDrawerToggle = () => {
    if (isMobile) {
      setMobileOpen(!mobileOpen);
    } else {
      setOpen(!open);
    }
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    await logout();
    handleMenuClose();
    navigate('/login');
  };

  const handleNavigation = (page) => {
    setActivePage(page);
    const path = `/provider-panel/${page === 'dashboard' ? '' : page}`;
    navigate(path);
    if (isMobile) {
      setMobileOpen(false);
    }
    handleMenuClose();
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Stats Data
  const stats = [
    { title: 'Total Booking', value: '24', icon: <BookingIcon />, color: '#1a73e8', bgColor: '#e8f0fe' },
    { title: 'Total Service', value: '8', icon: <ServiceIcon />, color: '#34a853', bgColor: '#e6f4ea' },
    { title: 'Total Handyman', value: '5', icon: <HandymanIcon />, color: '#fbbc04', bgColor: '#fef7e0' },
    { title: 'Total Revenue', value: '₮2,450.00', icon: <MoneyIcon />, color: '#ea4335', bgColor: '#fce8e6' },
  ];

  // Provider Gallery Data
  const galleryImages = [
    { id: 1, image: 'https://via.placeholder.com/150', title: 'AC Repair Service' },
    { id: 2, image: 'https://via.placeholder.com/150', title: 'Plumbing Work' },
    { id: 3, image: 'https://via.placeholder.com/150', title: 'Electrical Service' },
    { id: 4, image: 'https://via.placeholder.com/150', title: 'Cleaning Service' },
  ];

  // Monthly Revenue Data
  const monthlyRevenue = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    data: [0.2, 0.4, 0.6, 0.8, 1.0, 0.9, 0.7, 0.5, 0.3, 0.6, 0.8, 1.0]
  };

  // Top Services Data
  const topServices = [
    { name: 'AC Repair', bookings: 45, revenue: '₮2,500', rating: 4.8 },
    { name: 'Plumbing', bookings: 32, revenue: '₮1,800', rating: 4.6 },
    { name: 'Electrical', bookings: 28, revenue: '₮1,500', rating: 4.7 },
    { name: 'Cleaning', bookings: 24, revenue: '₮1,200', rating: 4.5 },
  ];

  // Upcoming Bookings Data
  const upcomingBookings = [
    { 
      id: 1, 
      customer: 'John Smith', 
      service: 'AC Repair', 
      date: '2024-01-20', 
      time: '10:00 AM',
      status: 'confirmed',
      amount: '₮150'
    },
    { 
      id: 2, 
      customer: 'Sarah Johnson', 
      service: 'Plumbing', 
      date: '2024-01-20', 
      time: '2:00 PM',
      status: 'pending',
      amount: '₮200'
    },
    { 
      id: 3, 
      customer: 'Mike Brown', 
      service: 'Electrical', 
      date: '2024-01-21', 
      time: '11:00 AM',
      status: 'confirmed',
      amount: '₮180'
    },
    { 
      id: 4, 
      customer: 'Emily Davis', 
      service: 'Cleaning', 
      date: '2024-01-21', 
      time: '3:00 PM',
      status: 'pending',
      amount: '₮120'
    },
  ];

  // Get provider name
  const getProviderName = () => {
    if (user) {
      return user.display_name || user.first_name || user.username || 'Provider';
    }
    return 'Provider';
  };

  // Sidebar content
  const drawerContent = (
    <Box sx={{ py: 1, height: '100%', overflowY: 'auto' }}>
      {/* Mobile Close Button */}
      {isMobile && (
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: 2, pt: 1, pb: 1 }}>
          <IconButton onClick={() => setMobileOpen(false)} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      )}
      
      <List sx={{ px: 1 }}>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => handleNavigation(item.page)}
            sx={{
              mb: 0.2,
              borderRadius: '6px',
              justifyContent: 'initial',
              px: 1.5,
              py: 0.6,
              minHeight: 38,
              backgroundColor: activePage === item.page ? alpha('#1a73e8', 0.08) : 'transparent',
              '&:hover': {
                backgroundColor: alpha('#1a73e8', 0.08),
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 32,
                mr: 1.5,
                justifyContent: 'center',
                color: activePage === item.page ? '#1a73e8' : '#5f6368',
                '& svg': { fontSize: '20px' }
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText 
              primary={item.text} 
              sx={{ 
                '& .MuiTypography-root': { 
                  fontSize: '13px', 
                  fontWeight: activePage === item.page ? 600 : 500,
                  color: activePage === item.page ? '#1a73e8' : '#1a1a1a'
                }
              }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  // Bottom Navigation for Mobile
  const bottomNavItems = [
    { label: 'Home', icon: <HomeIcon />, page: 'dashboard' },
    { label: 'Service', icon: <ServiceIcon />, page: 'service' },
    { label: 'Booking', icon: <BookingIcon />, page: 'booking' },
    { label: 'Profile', icon: <PersonIcon />, page: 'profile' },
  ];

  return (
    <Box sx={{ display: 'flex', pb: isMobile ? '56px' : 0 }}>
      {/* Header */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: theme.zIndex.drawer + 1,
          backgroundColor: 'white',
          color: '#1a1a1a',
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)'
        }}
      >
        <Toolbar sx={{ 
          justifyContent: 'space-between', 
          minHeight: { xs: '56px', sm: '64px' },
          px: { xs: 1.5, sm: 2, md: 3 }
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
            <IconButton onClick={handleDrawerToggle} size="small">
              <MenuIcon />
            </IconButton>
            <Box 
              component="img" 
              src={logo} 
              alt="logo" 
              sx={{ 
                height: { xs: 30, sm: 35, md: 40 },
                display: { xs: 'none', sm: 'block' }
              }} 
            />
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 600, 
                fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }
              }}
            >
              Provider Panel
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#666', 
                fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.875rem' },
                display: { xs: 'none', sm: 'block' }
              }}
            >
              {user?.email || 'provider@example.com'}
            </Typography>
            <IconButton onClick={handleMenuClick} size="small">
              <Avatar 
                src={user?.profile_image || '/images/user/user.png'}
                sx={{ width: { xs: 32, sm: 35, md: 40 }, height: { xs: 32, sm: 35, md: 40 } }}
              />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              PaperProps={{
                sx: {
                  mt: 1,
                  minWidth: 180,
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }
              }}
            >
              <MenuItem onClick={() => handleNavigation('profile')} sx={{ py: 1 }}>
                <ListItemIcon>
                  <DashboardIcon fontSize="small" />
                </ListItemIcon>
                <Typography fontSize="0.875rem">Profile</Typography>
              </MenuItem>
              <MenuItem onClick={() => handleNavigation('settings')} sx={{ py: 1 }}>
                <ListItemIcon>
                  <StoreIcon fontSize="small" />
                </ListItemIcon>
                <Typography fontSize="0.875rem">Settings</Typography>
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleLogout} sx={{ color: '#dc3545', py: 1 }}>
                <ListItemIcon>
                  <ChevronLeftIcon fontSize="small" sx={{ color: '#dc3545' }} />
                </ListItemIcon>
                <Typography fontSize="0.875rem">Logout</Typography>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar - Desktop */}
      {isDesktop && (
        <Drawer
          variant="permanent"
          sx={{
            width: open ? drawerWidth : 72,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: open ? drawerWidth : 72,
              boxSizing: 'border-box',
              mt: { xs: '56px', sm: '64px' },
              borderRight: '1px solid #e8e8e8',
              transition: theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
              overflowX: 'hidden',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}

      {/* Sidebar - Mobile & Tablet (Swipeable) */}
      {!isDesktop && (
        <SwipeableDrawer
          variant="temporary"
          open={mobileOpen}
          onOpen={() => setMobileOpen(true)}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { 
              width: Math.min(drawerWidth, window.innerWidth - 50),
              boxSizing: 'border-box',
              mt: { xs: '56px', sm: '64px' }
            },
          }}
        >
          {drawerContent}
        </SwipeableDrawer>
      )}

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 1.5, sm: 2, md: 2.5 },
          mt: { xs: '56px', sm: '64px' },
          backgroundColor: '#f8f9fa',
          minHeight: '100vh',
          width: { xs: '100%', md: `calc(100% - ${open ? drawerWidth : 72}px)` },
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        }}
      >
        {/* Welcome Section */}
        <Box sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 600, 
              color: '#1a1a1a', 
              mb: 1,
              fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
            }}
          >
            Welcome back, {getProviderName()}!
          </Typography>
          <Typography variant="body1" sx={{ color: '#666', fontSize: { xs: '0.875rem', sm: '1rem' } }}>
            Manage your services, bookings, and handymen from here.
          </Typography>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }} sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
          {stats.map((stat, index) => (
            <Grid item xs={6} sm={6} md={3} key={index}>
              <Card sx={{ borderRadius: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
                <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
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
                      {React.cloneElement(stat.icon, { sx: { color: stat.color, fontSize: { xs: '18px', sm: '20px' } } })}
                    </Box>
                    <Button 
                      size="small" 
                      onClick={() => handleNavigation(stat.title.toLowerCase().replace(' ', '-'))}
                      sx={{ textTransform: 'none', color: '#1a73e8', fontSize: { xs: '0.7rem', sm: '0.75rem' }, p: 0 }}
                    >
                      View All
                    </Button>
                  </Box>
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      fontWeight: 700, 
                      mb: 0.5,
                      fontSize: { xs: '1.25rem', sm: '1.5rem', md: '2rem' }
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.7rem', sm: '0.75rem' } }}>
                    {stat.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Tabs Section */}
        <Paper sx={{ borderRadius: '10px', mb: { xs: 2, sm: 3 } }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            variant={isMobile ? "scrollable" : "standard"}
            scrollButtons={isMobile ? "auto" : false}
            sx={{
              borderBottom: '1px solid #e0e0e0',
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 500,
                fontSize: { xs: '12px', sm: '14px' },
                py: { xs: 1, sm: 2 },
                minHeight: { xs: '40px', sm: '48px' }
              }
            }}
          >
            <Tab label="Provider Gallery List" icon={<GalleryIcon />} iconPosition="start" />
            <Tab label="Monthly Revenue" icon={<TrendingUpIcon />} iconPosition="start" />
          </Tabs>

          {/* Gallery Tab */}
          {tabValue === 0 && (
            <Box sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
              <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }}>
                {galleryImages.map((image) => (
                  <Grid item xs={12} sm={6} md={3} key={image.id}>
                    <Card sx={{ borderRadius: '10px', overflow: 'hidden' }}>
                      <Box
                        component="img"
                        src={image.image}
                        alt={image.title}
                        sx={{
                          width: '100%',
                          height: { xs: 120, sm: 150 },
                          objectFit: 'cover'
                        }}
                      />
                      <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
                        <Typography variant="body2" sx={{ fontWeight: 500, fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                          {image.title}
                        </Typography>
                        <Button
                          size="small"
                          sx={{ mt: 1, textTransform: 'none', color: '#1a73e8', fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                        >
                          View Details
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Monthly Revenue Tab */}
          {tabValue === 1 && (
            <Box sx={{ p: { xs: 1.5, sm: 2, md: 3 } }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                  Monthly Revenue Overview
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button size="small" variant="outlined" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, py: 0.5 }}>Year</Button>
                  <Button size="small" variant="contained" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, py: 0.5 }}>Month</Button>
                  <Button size="small" variant="outlined" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, py: 0.5 }}>Week</Button>
                </Box>
              </Box>
              
              {/* Chart Container */}
              <Box sx={{ height: { xs: 250, sm: 300 }, position: 'relative', overflowX: 'auto' }}>
                <Box sx={{ display: 'flex', height: '100%', flexDirection: 'column', minWidth: { xs: 600, sm: 'auto' } }}>
                  {/* Y-Axis Labels */}
                  {[2.0, 1.6, 1.2, 0.8, 0.4, 0.0].map((val) => (
                    <Box key={val} sx={{ display: 'flex', mb: 1, gap: 1 }}>
                      <Box sx={{ width: 32 }}>
                        <Typography variant="caption" sx={{ fontSize: { xs: '0.6rem', sm: '0.7rem' } }}>{val}</Typography>
                      </Box>
                      <Box sx={{ flex: 1, borderBottom: '1px solid #e0e0e0' }} />
                    </Box>
                  ))}
                  
                  {/* Bar Chart */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 2, gap: 0.5 }}>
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
                  
                  {/* X-Axis Labels */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 1 }}>
                    {monthlyRevenue.labels.map((label, index) => (
                      <Typography key={index} variant="caption" sx={{ fontSize: { xs: '0.6rem', sm: '0.7rem' } }}>
                        {label}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              </Box>
            </Box>
          )}
        </Paper>

        {/* Top Services and Upcoming Booking */}
        <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }}>
          {/* Top Services */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: { xs: 1.5, sm: 2, md: 3 }, borderRadius: '10px' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                  Top Services
                </Typography>
                <Button 
                  size="small" 
                  onClick={() => handleNavigation('service')}
                  sx={{ textTransform: 'none', color: '#1a73e8', fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                >
                  See All
                </Button>
              </Box>
              
              <TableContainer sx={{ overflowX: 'auto' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                      <TableCell sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, fontWeight: 600 }}>Service</TableCell>
                      <TableCell align="center" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, fontWeight: 600 }}>Bookings</TableCell>
                      <TableCell align="right" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, fontWeight: 600 }}>Revenue</TableCell>
                      <TableCell align="center" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, fontWeight: 600 }}>Rating</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {topServices.map((service, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 500, fontSize: { xs: '0.7rem', sm: '0.75rem' } }}>
                            {service.name}
                          </Typography>
                        </TableCell>
                        <TableCell align="center" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}>{service.bookings}</TableCell>
                        <TableCell align="right" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}>{service.revenue}</TableCell>
                        <TableCell align="center">
                          <Chip
                            label={`★ ${service.rating}`}
                            size="small"
                            sx={{
                              backgroundColor: '#fff3e0',
                              color: '#fbbc04',
                              fontWeight: 500,
                              fontSize: { xs: '0.6rem', sm: '0.7rem' },
                              height: { xs: '20px', sm: '24px' }
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>

          {/* Upcoming Booking */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: { xs: 1.5, sm: 2, md: 3 }, borderRadius: '10px' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                  Upcoming Booking
                </Typography>
                <Button 
                  size="small" 
                  onClick={() => handleNavigation('booking')}
                  sx={{ textTransform: 'none', color: '#1a73e8', fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                >
                  See All
                </Button>
              </Box>
              
              <TableContainer sx={{ overflowX: 'auto' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                      <TableCell sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, fontWeight: 600 }}>Customer</TableCell>
                      <TableCell sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, fontWeight: 600 }}>Service</TableCell>
                      <TableCell sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, fontWeight: 600 }}>Date/Time</TableCell>
                      <TableCell sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, fontWeight: 600 }}>Status</TableCell>
                      <TableCell sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' }, fontWeight: 600 }}>Amount</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {upcomingBookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 500, fontSize: { xs: '0.7rem', sm: '0.75rem' } }}>
                            {booking.customer}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}>{booking.service}</TableCell>
                        <TableCell>
                          <Box>
                            <Typography variant="caption" display="block" sx={{ fontSize: { xs: '0.6rem', sm: '0.7rem' } }}>
                              {booking.date}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: '0.6rem', sm: '0.7rem' } }}>
                              {booking.time}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={booking.status}
                            size="small"
                            sx={{
                              backgroundColor: booking.status === 'confirmed' ? '#e6f4ea' : '#fef7e0',
                              color: booking.status === 'confirmed' ? '#34a853' : '#fbbc04',
                              textTransform: 'capitalize',
                              fontWeight: 500,
                              fontSize: { xs: '0.6rem', sm: '0.7rem' },
                              height: { xs: '20px', sm: '24px' }
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight={500} sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}>
                            {booking.amount}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
        </Grid>

        {/* Additional Stats Section */}
        <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ borderRadius: '10px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
              <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
                <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>Earnings Overview</Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' } }}>₮2,450</Typography>
                <Typography variant="body2" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}>This month's earnings</Typography>
                <Button 
                  variant="contained" 
                  size="small"
                  sx={{ mt: 2, backgroundColor: 'white', color: '#667eea', '&:hover': { backgroundColor: '#f5f5f5' }, fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ borderRadius: '10px', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
              <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
                <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>Customer Satisfaction</Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' } }}>4.8/5</Typography>
                <Typography variant="body2" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}>Based on 156 reviews</Typography>
                <Button 
                  variant="contained" 
                  size="small"
                  sx={{ mt: 2, backgroundColor: 'white', color: '#f5576c', '&:hover': { backgroundColor: '#f5f5f5' }, fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                >
                  View Reviews
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ borderRadius: '10px', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
              <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
                <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>Active Handymen</Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' } }}>5/8</Typography>
                <Typography variant="body2" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem' } }}>Currently available</Typography>
                <Button 
                  variant="contained" 
                  size="small"
                  sx={{ mt: 2, backgroundColor: 'white', color: '#00f2fe', '&:hover': { backgroundColor: '#f5f5f5' }, fontSize: { xs: '0.7rem', sm: '0.75rem' } }}
                >
                  Manage Team
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Bottom Navigation for Mobile */}
      {isMobile && (
        <Zoom in={true}>
          <Paper
            sx={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: theme.zIndex.drawer + 2,
              backgroundColor: 'white',
              boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
              display: { xs: 'block', md: 'none' }
            }}
            elevation={3}
          >
            <BottomNavigation
              value={bottomNavValue}
              onChange={(event, newValue) => {
                setBottomNavValue(newValue);
                handleNavigation(bottomNavItems[newValue].page);
              }}
              sx={{ height: 56 }}
            >
              {bottomNavItems.map((item, index) => (
                <BottomNavigationAction
                  key={index}
                  label={item.label}
                  icon={item.icon}
                  sx={{
                    '&.Mui-selected': {
                      color: '#1a73e8'
                    },
                    '& .MuiBottomNavigationAction-label': {
                      fontSize: '0.65rem',
                      '&.Mui-selected': {
                        fontSize: '0.7rem'
                      }
                    }
                  }}
                />
              ))}
            </BottomNavigation>
          </Paper>
        </Zoom>
      )}

      {/* Floating Action Button for Mobile Menu Toggle */}
      {isMobile && !mobileOpen && (
        <Zoom in={true}>
          <Fab
            size="small"
            color="primary"
            aria-label="menu"
            onClick={handleDrawerToggle}
            sx={{
              position: 'fixed',
              bottom: 70,
              right: 16,
              zIndex: theme.zIndex.drawer + 2,
              display: { xs: 'flex', md: 'none' },
              backgroundColor: '#1a73e8',
              '&:hover': {
                backgroundColor: '#0d62d9',
              }
            }}
          >
            <MenuIcon />
          </Fab>
        </Zoom>
      )}
    </Box>
  );
};

export default ProviderDashboard;