import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Avatar,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  AppBar,
  Toolbar,
  Badge,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  Container,
  Stack,
  TextField,
  InputAdornment,
  alpha
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  BookOnline as BookingIcon,
  Payment as PaymentIcon,
  Store as StoreIcon,
  Menu as MenuIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Notifications as NotificationsIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Star as StarIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Download as DownloadIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  MoreVert as MoreVertIcon,
  ArrowForward as ArrowForwardIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { useNavigate, useLocation } from 'react-router-dom';

// Import all dashboard components
import DashboardContent from './Dashboard/DashboardContent';
import BookingsGrid from './Dashboard/BookingsGrid';
import { PaymentsGrid } from './Dashboard/PaymentsGrid';
import Profile from './Dashboard/Profile';

const drawerWidth = 280;
const collapsedDrawerWidth = 80;

const DashboardPanel = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const [notificationAnchorEl, setNotificationAnchorEl] = useState(null);

  // Determine selected menu based on URL path
  const getSelectedMenuFromPath = () => {
    const path = location.pathname.split('/').pop(); // Get last part of URL
    switch(path) {
      case 'profile':
        return 'profile';
      case 'bookings':
        return 'bookings';
      case 'payments':
        return 'payments';
      case 'store':
        return 'store';
      default:
        return 'dashboard';
    }
  };

  const [selectedMenu, setSelectedMenu] = useState(getSelectedMenuFromPath());

  // Update selected menu when URL changes
  React.useEffect(() => {
    setSelectedMenu(getSelectedMenuFromPath());
  }, [location]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleProfileClick = (event) => {
    setProfileAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setProfileAnchorEl(null);
  };

  const handleNotificationClick = (event) => {
    setNotificationAnchorEl(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchorEl(null);
  };

  // Handle menu selection - navigate to proper route
  const handleMenuSelect = (menu) => {
    setSelectedMenu(menu);
    if (isMobile) {
      setMobileOpen(false);
    }
    
    // Navigate to proper route
    switch(menu) {
      case 'dashboard':
        navigate('/user-panel');
        break;
      case 'profile':
        navigate('/user-panel/profile');
        break;
      case 'bookings':
        navigate('/user-panel/bookings');
        break;
      case 'payments':
        navigate('/user-panel/payments');
        break;
      case 'store':
        navigate('/user-panel/store');
        break;
      default:
        navigate('/user-panel');
    }
  };

  const handleLogout = () => {
    navigate('/login');
  };

  // Payments data
  const paymentsData = [
    {
      id: 'INV001',
      bookingId: 'BK001',
      service: 'AC Repair',
      date: '15 Feb 2026',
      status: 'Paid',
      amount: '₹899',
      paymentMethod: 'Credit Card',
      transactionId: 'TXN123456789',
      customer: 'Rajesh Kumar',
      dueDate: '15 Feb 2026',
      items: 1
    },
    {
      id: 'INV002',
      bookingId: 'BK002',
      service: 'Plumbing',
      date: '16 Feb 2026',
      status: 'Pending',
      amount: '₹450',
      paymentMethod: 'Cash',
      transactionId: 'TXN123456790',
      customer: 'Amit Shah',
      dueDate: '18 Feb 2026',
      items: 2
    },
    {
      id: 'INV003',
      bookingId: 'BK003',
      service: 'Electrical',
      date: '17 Feb 2026',
      status: 'Paid',
      amount: '₹650',
      paymentMethod: 'UPI',
      transactionId: 'TXN123456791',
      customer: 'Priya Singh',
      dueDate: '17 Feb 2026',
      items: 1
    }
  ];

  // Stats data
  const statsData = [
    {
      title: 'Total Bookings',
      value: '156',
      change: '+12%',
      trend: 'up',
      // icon: <BookingIcon />,
      color: '#4361ee',
      bgColor: '#e2eaff'
    },
    {
      title: 'Revenue',
      value: '₹45,250',
      change: '+8.5%',
      trend: 'up',
      icon: <PaymentIcon />,
      color: '#f72585',
      bgColor: '#ffe0f0'
    },
    {
      title: 'Services Used',
      value: '89',
      change: '+23%',
      trend: 'up',
      icon: <CheckCircleIcon />,
      color: '#4cc9f0',
      bgColor: '#e0f7fa'
    },
    {
      title: 'Pending',
      value: '12',
      change: '-5%',
      trend: 'down',
      icon: <ScheduleIcon />,
      color: '#fb8500',
      bgColor: '#ffe6cc'
    }
  ];

  // Recent bookings data
  const bookingsData = [
    { id: 'BK001', service: 'AC Repair', date: '15 Feb 2026', status: 'Completed', amount: '₹899', payment: 'Paid' },
    { id: 'BK002', service: 'Plumbing', date: '16 Feb 2026', status: 'Pending', amount: '₹450', payment: 'Pending' },
    { id: 'BK003', service: 'Electrical', date: '17 Feb 2026', status: 'Confirmed', amount: '₹650', payment: 'Paid' },
    { id: 'BK004', service: 'Carpentry', date: '18 Feb 2026', status: 'In Progress', amount: '₹550', payment: 'Pending' },
    { id: 'BK005', service: 'Painting', date: '19 Feb 2026', status: 'Scheduled', amount: '₹2,500', payment: 'Unpaid' },
  ];

  // Upcoming bookings
  const upcomingBookings = [
    { time: '10:30 AM', service: 'AC Installation', provider: 'Rajesh Kumar', status: 'confirmed' },
    { time: '02:00 PM', service: 'Plumbing Repair', provider: 'Sunil Verma', status: 'pending' },
    { time: '04:30 PM', service: 'Electrical Check', provider: 'Amit Shah', status: 'confirmed' },
  ];

  // Store items
  const storeItems = [
    { name: 'AC Filter', price: '₹299', orders: 23, rating: 4.5 },
    { name: 'LED Bulb', price: '₹149', orders: 45, rating: 4.8 },
    { name: 'Pipe Fittings', price: '₹99', orders: 34, rating: 4.3 },
  ];

  // Sidebar menu items
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon />, path: '/user-panel' },
    { id: 'profile', label: 'My Profile', icon: <PersonIcon />, path: '/user-panel/profile' },
    { id: 'bookings', label: 'My Bookings', icon: <BookingIcon />, count: 12, path: '/user-panel/bookings' },
    { id: 'payments', label: 'Payments', icon: <PaymentIcon />, count: 3, path: '/user-panel/payments' },
    { id: 'store', label: 'Store', icon: <StoreIcon />, path: '/user-panel/store' },
  ];

  // Get status color
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return '#10b981';
      case 'pending': return '#f59e0b';
      case 'confirmed': return '#4361ee';
      case 'in progress': return '#8b5cf6';
      case 'scheduled': return '#4cc9f0';
      case 'paid': return '#10b981';
      case 'unpaid': return '#ef4444';
      default: return '#6b7280';
    }
  };

  // Render different components based on selected menu
  const renderContent = () => {
    switch (selectedMenu) {
      case 'profile':
        return <Profile />;
      
      case 'bookings':
        return (
          <BookingsGrid
            bookings={bookingsData}
            onViewDetails={(booking) => console.log('View:', booking)}
            onFilter={() => console.log('Filter')}
            onExport={() => console.log('Export')}
          />
        );
      
      case 'payments':
        return (
          <PaymentsGrid
            payments={paymentsData}
            onViewInvoice={(payment) => console.log('View Invoice:', payment)}
            onDownload={(payment) => console.log('Download:', payment)}
            onFilter={() => console.log('Filter')}
          />
        );
      
      case 'store':
        return (
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', mb: 3 }}>
              Store
            </Typography>
            <Grid container spacing={3}>
              {storeItems.map((item, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 4,
                      border: '1px solid #e2e8f0',
                      textAlign: 'center',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        borderColor: alpha('#4361ee', 0.3)
                      }
                    }}
                  >
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        bgcolor: index === 0 ? alpha('#4361ee', 0.1) : index === 1 ? alpha('#f72585', 0.1) : alpha('#4cc9f0', 0.1),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2.5rem',
                        mx: 'auto',
                        mb: 2
                      }}
                    >
                      {index === 0 && '🔧'}
                      {index === 1 && '💡'}
                      {index === 2 && '🔩'}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', mb: 1 }}>
                      {item.name}
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#4361ee', mb: 2 }}>
                      {item.price}
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Typography variant="body2" sx={{ color: '#64748b' }}>
                        {item.orders} sold
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <StarIcon sx={{ fontSize: 16, color: '#ffb703' }} />
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {item.rating}
                        </Typography>
                      </Box>
                    </Box>
                    <Button
                      fullWidth
                      variant="contained"
                      sx={{
                        borderRadius: 3,
                        textTransform: 'none',
                        bgcolor: '#4361ee',
                        '&:hover': { bgcolor: '#3651d4' }
                      }}
                    >
                      Buy Now
                    </Button>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        );
      
      default:
        return <DashboardContent 
                statsData={statsData} 
                bookingsData={bookingsData}
                upcomingBookings={upcomingBookings}
                storeItems={storeItems}
                isMobile={isMobile}
                getStatusColor={getStatusColor}
              />;
    }
  };

  // Sidebar content - Full version
  const fullDrawerContent = (
    <Box sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      bgcolor: '#0f172a',
      color: 'white'
    }}>
      {/* Logo and Toggle */}
      <Box sx={{
        p: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: 'white' }}>
          ServicePanel
        </Typography>
        {!isMobile && (
          <IconButton
            onClick={handleSidebarToggle}
            sx={{
              color: 'white',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
            }}
          >
            <ChevronLeftIcon />
          </IconButton>
        )}
        {isMobile && (
          <IconButton
            onClick={handleDrawerToggle}
            sx={{ color: 'white' }}
          >
            <CloseIcon />
          </IconButton>
        )}
      </Box>

      {/* User Profile */}
      <Box sx={{
        p: 3,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <Avatar
          sx={{
            width: 50,
            height: 50,
            border: '2px solid white',
            bgcolor: '#4361ee'
          }}
        >
          JA
        </Avatar>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'white' }}>
            John Anderson
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
            Premium Member
          </Typography>
          <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <StarIcon key={i} sx={{ fontSize: 14, color: '#ffb703' }} />
            ))}
          </Box>
        </Box>
      </Box>

      {/* Menu Items */}
      <List sx={{ flex: 1, pt: 2, px: 2 }}>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.id}
            selected={selectedMenu === item.id}
            onClick={() => handleMenuSelect(item.id)}
            sx={{
              borderRadius: 2,
              mb: 1,
              color: selectedMenu === item.id ? 'white' : 'rgba(255,255,255,0.7)',
              bgcolor: selectedMenu === item.id ? '#4361ee' : 'transparent',
              '&:hover': {
                bgcolor: selectedMenu === item.id ? '#4361ee' : 'rgba(255,255,255,0.1)',
                color: 'white',
                '& .MuiListItemIcon-root': {
                  color: 'white'
                }
              }
            }}
          >
            <ListItemIcon sx={{
              color: selectedMenu === item.id ? 'white' : 'rgba(255,255,255,0.7)',
              minWidth: 40
            }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{
                fontWeight: selectedMenu === item.id ? 600 : 400
              }}
            />
            {item.count && (
              <Chip
                label={item.count}
                size="small"
                sx={{
                  bgcolor: selectedMenu === item.id ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                  color: 'white',
                  height: 24,
                  fontSize: '0.75rem'
                }}
              />
            )}
          </ListItem>
        ))}
      </List>

      {/* Settings & Logout */}
      <List sx={{ px: 2, pb: 3 }}>
        <ListItem
          button
          sx={{
            borderRadius: 2,
            mb: 1,
            color: 'rgba(255,255,255,0.7)',
            '&:hover': {
              bgcolor: 'rgba(255,255,255,0.1)',
              color: 'white'
            }
          }}
        >
          <ListItemIcon sx={{ color: 'rgba(255,255,255,0.7)', minWidth: 40 }}>
            <SettingsIcon />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItem>
        <ListItem
          button
          sx={{
            borderRadius: 2,
            color: '#ff6b6b',
            '&:hover': {
              bgcolor: 'rgba(255,107,107,0.1)',
              color: '#ff6b6b'
            }
          }}
          onClick={handleLogout}
        >
          <ListItemIcon sx={{ color: '#ff6b6b', minWidth: 40 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </List>
    </Box>
  );

  // Sidebar content - Collapsed version
  const collapsedDrawerContent = (
    <Box sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      bgcolor: '#0f172a',
      color: 'white'
    }}>
      {/* Toggle Button */}
      <Box sx={{
        p: 2,
        display: 'flex',
        justifyContent: 'center',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <IconButton
          onClick={handleSidebarToggle}
          sx={{ color: 'white' }}
        >
          <ChevronRightIcon />
        </IconButton>
      </Box>

      {/* User Avatar - Simplified */}
      <Box sx={{
        p: 2,
        display: 'flex',
        justifyContent: 'center',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <Avatar
          sx={{
            width: 45,
            height: 45,
            bgcolor: '#4361ee'
          }}
        >
          JA
        </Avatar>
      </Box>

      {/* Menu Items - Icons Only */}
      <List sx={{ flex: 1, pt: 2, px: 1 }}>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.id}
            selected={selectedMenu === item.id}
            onClick={() => handleMenuSelect(item.id)}
            sx={{
              borderRadius: 2,
              mb: 1,
              justifyContent: 'center',
              color: selectedMenu === item.id ? 'white' : 'rgba(255,255,255,0.7)',
              bgcolor: selectedMenu === item.id ? '#4361ee' : 'transparent',
              '&:hover': {
                bgcolor: selectedMenu === item.id ? '#4361ee' : 'rgba(255,255,255,0.1)',
              }
            }}
          >
            <ListItemIcon sx={{
              color: selectedMenu === item.id ? 'white' : 'rgba(255,255,255,0.7)',
              minWidth: 40,
              justifyContent: 'center'
            }}>
              {item.icon}
            </ListItemIcon>
          </ListItem>
        ))}
      </List>

      {/* Settings & Logout - Icons Only */}
      <List sx={{ px: 1, pb: 3 }}>
        <ListItem
          button
          sx={{
            borderRadius: 2,
            mb: 1,
            justifyContent: 'center',
            color: 'rgba(255,255,255,0.7)',
            '&:hover': {
              bgcolor: 'rgba(255,255,255,0.1)',
            }
          }}
        >
          <ListItemIcon sx={{ color: 'rgba(255,255,255,0.7)', minWidth: 40, justifyContent: 'center' }}>
            <SettingsIcon />
          </ListItemIcon>
        </ListItem>
        <ListItem
          button
          sx={{
            borderRadius: 2,
            justifyContent: 'center',
            color: '#ff6b6b',
            '&:hover': {
              bgcolor: 'rgba(255,107,107,0.1)',
            }
          }}
          onClick={handleLogout}
        >
          <ListItemIcon sx={{ color: '#ff6b6b', minWidth: 40, justifyContent: 'center' }}>
            <LogoutIcon />
          </ListItemIcon>
        </ListItem>
      </List>
    </Box>
  );

  // Get current drawer width based on state
  const currentDrawerWidth = !isMobile && sidebarOpen ? drawerWidth : collapsedDrawerWidth;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f8fafc' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: 'white',
          color: '#1e293b',
          borderBottom: '1px solid #e2e8f0',
          width: {
            xs: '100%',
            md: `calc(100% - ${currentDrawerWidth}px)`
          },
          ml: {
            xs: 0,
            md: `${currentDrawerWidth}px`
          },
          transition: theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          zIndex: theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar>
          {/* Mobile Menu Button */}
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{
              mr: 2,
              display: { md: 'none' },
              color: '#64748b'
            }}
          >
            <MenuIcon />
          </IconButton>

          {/* Desktop Sidebar Toggle */}
          {!isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleSidebarToggle}
              sx={{
                mr: 2,
                display: { xs: 'none', md: 'flex' },
                color: '#64748b',
                bgcolor: alpha('#4361ee', 0.1),
                '&:hover': {
                  bgcolor: alpha('#4361ee', 0.2)
                }
              }}
            >
              {sidebarOpen ? <ChevronLeftIcon /> : <ChevronRightIcon />}
            </IconButton>
          )}

          <Typography variant="h6" noWrap component="div" sx={{
            fontWeight: 600,
            color: '#1e293b',
            display: { xs: 'none', sm: 'block' }
          }}>
            {menuItems.find(item => item.id === selectedMenu)?.label || 'Dashboard'}
          </Typography>

          <Box sx={{ flexGrow: 1 }} />

          {/* Search Bar */}
          <TextField
            size="small"
            placeholder="Search..."
            sx={{
              display: { xs: 'none', md: 'block' },
              mr: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                bgcolor: '#f8fafc',
                width: 250,
                '&:hover': {
                  bgcolor: '#f1f5f9'
                }
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#64748b', fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
          />

          {/* Notification Icon */}
          <IconButton
            onClick={handleNotificationClick}
            sx={{
              mr: 1,
              color: '#64748b'
            }}
          >
            <Badge badgeContent={5} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* Profile Icon */}
          <IconButton
            onClick={handleProfileClick}
            sx={{
              border: '2px solid',
              borderColor: alpha('#4361ee', 0.2),
              p: 0.5
            }}
          >
            <Avatar
              sx={{ width: 32, height: 32, bgcolor: '#4361ee' }}
            >
              JA
            </Avatar>
          </IconButton>

          {/* Profile Menu */}
          <Menu
            anchorEl={profileAnchorEl}
            open={Boolean(profileAnchorEl)}
            onClose={handleProfileClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            PaperProps={{
              elevation: 0,
              sx: {
                mt: 1,
                borderRadius: 2,
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                minWidth: 240
              }
            }}
          >
            <Box sx={{ px: 2, py: 1.5, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: '#4361ee' }}>JA</Avatar>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  John Anderson
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  john.anderson@email.com
                </Typography>
              </Box>
            </Box>
            <Divider />
            <MenuItem onClick={() => { handleMenuSelect('profile'); handleProfileClose(); }}>
              <ListItemIcon>
                <PersonIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>My Profile</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => { handleMenuSelect('dashboard'); handleProfileClose(); }}>
              <ListItemIcon>
                <DashboardIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Dashboard</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => { handleMenuSelect('bookings'); handleProfileClose(); }}>
              <ListItemIcon>
                <BookingIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>My Bookings</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => { handleMenuSelect('payments'); handleProfileClose(); }}>
              <ListItemIcon>
                <PaymentIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Payments</ListItemText>
            </MenuItem>
            <Divider />
            <MenuItem sx={{ color: '#ff6b6b' }} onClick={handleLogout}>
              <ListItemIcon sx={{ color: '#ff6b6b' }}>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Logout</ListItemText>
            </MenuItem>
          </Menu>

          {/* Notification Menu */}
          <Menu
            anchorEl={notificationAnchorEl}
            open={Boolean(notificationAnchorEl)}
            onClose={handleNotificationClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            PaperProps={{
              elevation: 0,
              sx: {
                mt: 1,
                borderRadius: 2,
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                width: 360
              }
            }}
          >
            <Box sx={{ p: 2, borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                Notifications
              </Typography>
              <Typography variant="caption" color="primary" sx={{ cursor: 'pointer' }}>
                Mark all as read
              </Typography>
            </Box>
            <MenuItem>
              <Box sx={{ display: 'flex', gap: 1.5, py: 1 }}>
                <Badge color="error" variant="dot">
                  <Avatar sx={{ width: 40, height: 40, bgcolor: alpha('#4361ee', 0.1) }}>
                    <BookingIcon sx={{ color: '#4361ee', fontSize: 20 }} />
                  </Avatar>
                </Badge>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    New Booking Confirmed
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    AC Repair service at 2:30 PM
                  </Typography>
                  <Typography variant="caption" color="textSecondary" display="block">
                    5 min ago
                  </Typography>
                </Box>
              </Box>
            </MenuItem>
            <MenuItem>
              <Box sx={{ display: 'flex', gap: 1.5, py: 1 }}>
                <Avatar sx={{ width: 40, height: 40, bgcolor: alpha('#f72585', 0.1) }}>
                  <PaymentIcon sx={{ color: '#f72585', fontSize: 20 }} />
                </Avatar>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Payment Received
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    ₹899 received for booking #BK001
                  </Typography>
                  <Typography variant="caption" color="textSecondary" display="block">
                    1 hour ago
                  </Typography>
                </Box>
              </Box>
            </MenuItem>
            <Box sx={{ p: 2, borderTop: '1px solid #e2e8f0' }}>
              <Button fullWidth variant="outlined" color="primary" size="small">
                View All Notifications
              </Button>
            </Box>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            border: 'none'
          },
        }}
      >
        {fullDrawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      {!isMobile && (
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: sidebarOpen ? drawerWidth : collapsedDrawerWidth,
              border: 'none',
              bgcolor: '#0f172a',
              overflowX: 'hidden',
              transition: theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
              boxShadow: '4px 0 10px rgba(0,0,0,0.05)'
            },
          }}
          open
        >
          {sidebarOpen ? fullDrawerContent : collapsedDrawerContent}
        </Drawer>
      )}

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          width: {
            xs: '100%',
            md: `calc(100% - ${currentDrawerWidth}px)`
          },
          ml: {
            xs: 0,
            md: `${currentDrawerWidth}px`
          },
          mt: '64px',
          transition: theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          bgcolor: '#f8fafc',
          minHeight: 'calc(100vh - 64px)'
        }}
      >
        <Box>
          {renderContent()}
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardPanel;