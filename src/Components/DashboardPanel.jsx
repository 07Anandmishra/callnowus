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
import BookingsGrid from './BookingsGrid';
import { PaymentsGrid } from './PaymentsGrid';
import Profile from './Profile';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 280;
const collapsedDrawerWidth = 80;

const DashboardPanel = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedMenu, setSelectedMenu] = useState('dashboard');
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const [notificationAnchorEl, setNotificationAnchorEl] = useState(null);


  
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Handle sidebar toggle for desktop
  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Handle profile menu
  const handleProfileClick = (event) => {
    setProfileAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setProfileAnchorEl(null);
  };

  // Handle notification menu
  const handleNotificationClick = (event) => {
    setNotificationAnchorEl(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchorEl(null);
  };

  // Handle menu selection
  const handleMenuSelect = (menu) => {
    setSelectedMenu(menu);
    if (isMobile) {
      setMobileOpen(false);
    }
    // Update URL based on menu selection (optional)
    navigate(`/panel/${menu}`);
  };

  const handleLogout = () => {
    // Add logout logic here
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
    // ... rest of your payments data
  ];

  // Stats data
  const statsData = [
    {
      title: 'Total Bookings',
      value: '156',
      change: '+12%',
      trend: 'up',
      icon: <BookingIcon />,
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
    { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { id: 'profile', label: 'My Profile', icon: <PersonIcon /> },
    { id: 'bookings', label: 'My Bookings', icon: <BookingIcon />, count: 12 },
    { id: 'payments', label: 'Payments', icon: <PaymentIcon />, count: 3 },
    { id: 'store', label: 'Store', icon: <StoreIcon /> },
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
      case 'dashboard':
        return <DashboardContent 
                statsData={statsData} 
                bookingsData={bookingsData}
                upcomingBookings={upcomingBookings}
                storeItems={storeItems}
                isMobile={isMobile}
                getStatusColor={getStatusColor}
              />;
      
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
        return <StoreContent storeItems={storeItems} />;
      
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
        p: 1,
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
      <List sx={{ flex: 1, pt: 1, px: 2 }}>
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

// Dashboard Content Component
const DashboardContent = ({ statsData, bookingsData, upcomingBookings, storeItems, isMobile, getStatusColor }) => (
  <>
    <Box sx={{
      mb: 2,
      display: 'flex',
      flexDirection: { xs: 'column', sm: 'row' },
      justifyContent: 'space-between',
      alignItems: { xs: 'flex-start', sm: 'center' },
      gap: 2
    }}>
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            color: '#0f172a',
            fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 0.5
          }}
        >
          Welcome back, John! 👋
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Here's what's happening with your business today.
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 1.5 }}>
        <Button
          variant="outlined"
          size="small"
          startIcon={<FilterIcon />}
          sx={{
            borderRadius: 2.5,
            textTransform: 'none',
            borderColor: '#e2e8f0',
            color: '#475569',
            bgcolor: 'white',
            px: 2,
            '&:hover': {
              borderColor: '#4361ee',
              bgcolor: alpha('#4361ee', 0.04),
              color: '#4361ee'
            }
          }}
        >
          Last 30 Days
        </Button>
        <Button
          variant="contained"
          size="small"
          startIcon={<DownloadIcon />}
          sx={{
            borderRadius: 2.5,
            textTransform: 'none',
            bgcolor: '#4361ee',
            px: 2,
            boxShadow: '0 4px 10px rgba(67,97,238,0.2)',
            '&:hover': {
              bgcolor: '#3651d4',
              boxShadow: '0 6px 15px rgba(67,97,238,0.3)'
            }
          }}
        >
          Download Report
        </Button>
      </Box>
    </Box>

    <Grid container spacing={3} sx={{ mb: 3 }}>
      {statsData.map((stat, index) => (
        <Grid size={{ xs: 12, md: 3 }} key={index}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3 },
              borderRadius: 4,
              background: `linear-gradient(145deg, ${alpha(stat.color, 0.05)} 0%, ${alpha(stat.color, 0.02)} 100%)`,
              backdropFilter: 'blur(10px)',
              border: '1px solid',
              borderColor: alpha(stat.color, 0.1),
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: `linear-gradient(90deg, ${stat.color}, ${alpha(stat.color, 0.5)})`,
              },
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: `0 20px 30px -10px ${alpha(stat.color, 0.2)}`,
                borderColor: alpha(stat.color, 0.3),
              }
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="body2"
                  sx={{
                    color: alpha('#1e293b', 0.7),
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    fontSize: '0.75rem',
                    mb: 1
                  }}
                >
                  {stat.title}
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    color: '#0f172a',
                    mb: 1,
                    fontSize: { xs: '1.75rem', sm: '2rem', md: '2.25rem' },
                    lineHeight: 1.2
                  }}
                >
                  {stat.value}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      bgcolor: stat.trend === 'up' ? alpha('#10b981', 0.1) : alpha('#ef4444', 0.1),
                      px: 1,
                      py: 0.5,
                      borderRadius: 2
                    }}
                  >
                    {stat.trend === 'up' ? (
                      <TrendingUpIcon sx={{ color: '#10b981', fontSize: 16 }} />
                    ) : (
                      <TrendingDownIcon sx={{ color: '#ef4444', fontSize: 16 }} />
                    )}
                    <Typography
                      variant="caption"
                      sx={{
                        color: stat.trend === 'up' ? '#10b981' : '#ef4444',
                        fontWeight: 700
                      }}
                    >
                      {stat.change}
                    </Typography>
                  </Box>
                  <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6), ml: 0.5 }}>
                    vs last month
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  bgcolor: alpha(stat.color, 0.12),
                  p: 1.5,
                  borderRadius: 3,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  ml: 2,
                  boxShadow: `0 8px 16px -8px ${alpha(stat.color, 0.2)}`,
                  border: '1px solid',
                  borderColor: alpha(stat.color, 0.1)
                }}
              >
                {React.cloneElement(stat.icon, {
                  sx: {
                    color: stat.color,
                    fontSize: { xs: 28, sm: 32, md: 36 }
                  }
                })}
              </Box>
            </Box>

            {/* Mini Chart Indicator */}
            <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Box
                  key={i}
                  sx={{
                    flex: 1,
                    height: 4,
                    borderRadius: 2,
                    bgcolor: i <= 3 ? stat.color : alpha(stat.color, 0.1),
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      height: 6,
                      bgcolor: stat.color
                    }
                  }}
                />
              ))}
            </Box>
          </Paper>
        </Grid>
      ))}
    </Grid>

    <Grid container spacing={3}>
      {/* Recent Bookings - Enhanced Table */}
      <Grid size={{ xs: 12, md: 8 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, sm: 3 },
            borderRadius: 4,
            bgcolor: 'white',
            border: '1px solid #e2e8f0',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
              borderColor: alpha('#4361ee', 0.2)
            }
          }}
        >
          <Box sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            mb: 3,
            gap: 2
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box
                sx={{
                  bgcolor: alpha('#4361ee', 0.1),
                  p: 1,
                  borderRadius: 2,
                  display: { xs: 'none', sm: 'flex' }
                }}
              >
                <BookingIcon sx={{ color: '#4361ee', fontSize: 24 }} />
              </Box>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a' }}>
                  Recent Bookings
                </Typography>
                <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6), display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#10b981', display: 'inline-block' }} />
                  You have {bookingsData.length} new bookings this week
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<FilterIcon />}
                sx={{
                  borderRadius: 3,
                  textTransform: 'none',
                  borderColor: '#e2e8f0',
                  color: '#475569',
                  bgcolor: 'white',
                  '&:hover': {
                    borderColor: '#4361ee',
                    bgcolor: alpha('#4361ee', 0.04),
                    color: '#4361ee'
                  }
                }}
              >
                Filter
              </Button>
              <Button
                variant="contained"
                size="small"
                startIcon={<DownloadIcon />}
                sx={{
                  borderRadius: 3,
                  textTransform: 'none',
                  bgcolor: '#4361ee',
                  boxShadow: '0 4px 10px rgba(67,97,238,0.2)',
                  '&:hover': {
                    bgcolor: '#3651d4',
                    boxShadow: '0 6px 15px rgba(67,97,238,0.3)'
                  }
                }}
              >
                Export
              </Button>
            </Box>
          </Box>

          <TableContainer sx={{
            flex: 1,
            overflowX: 'auto',
            '&::-webkit-scrollbar': {
              height: 6,
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#e2e8f0',
              borderRadius: 3,
            }
          }}>
            <Table size={isMobile ? 'small' : 'medium'}>
              <TableHead>
                <TableRow sx={{
                  bgcolor: alpha('#f8fafc', 0.8),
                  '& th': {
                    borderBottom: '2px solid',
                    borderColor: alpha('#4361ee', 0.1),
                    py: 2
                  }
                }}>
                  <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Booking ID</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Service</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Amount</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Payment</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {bookingsData.map((booking, index) => (
                  <TableRow
                    key={booking.id}
                    hover
                    sx={{
                      '&:last-child td, &:last-child th': { border: 0 },
                      '&:hover': {
                        bgcolor: alpha('#4361ee', 0.02),
                      },
                      transition: 'all 0.2s ease',
                      animation: `fadeIn 0.5s ease ${index * 0.1}s`,
                      '@keyframes fadeIn': {
                        '0%': { opacity: 0, transform: 'translateY(10px)' },
                        '100%': { opacity: 1, transform: 'translateY(0)' }
                      }
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" sx={{
                        fontWeight: 700,
                        color: '#4361ee',
                        fontFamily: 'monospace',
                        bgcolor: alpha('#4361ee', 0.04),
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 2,
                        display: 'inline-block'
                      }}>
                        {booking.id}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 500, color: '#1e293b' }}>
                        {booking.service}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: alpha('#1e293b', 0.7) }}>
                        {booking.date}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={booking.status}
                        size="small"
                        sx={{
                          bgcolor: alpha(getStatusColor(booking.status), 0.12),
                          color: getStatusColor(booking.status),
                          fontWeight: 700,
                          borderRadius: 2,
                          fontSize: '0.7rem',
                          height: 26,
                          border: '1px solid',
                          borderColor: alpha(getStatusColor(booking.status), 0.2),
                          '&:hover': {
                            bgcolor: alpha(getStatusColor(booking.status), 0.2),
                          }
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{
                        fontWeight: 700,
                        color: '#0f172a',
                        fontSize: '0.9rem'
                      }}>
                        {booking.amount}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            bgcolor: getStatusColor(booking.payment),
                            opacity: 0.8
                          }}
                        />
                        <Typography variant="caption" sx={{
                          color: getStatusColor(booking.payment),
                          fontWeight: 600
                        }}>
                          {booking.payment}
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mt: 3,
            pt: 2,
            borderTop: '1px solid',
            borderColor: alpha('#e2e8f0', 0.8)
          }}>
            <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6) }}>
              Showing 5 of 24 bookings
            </Typography>
            <Button
              endIcon={<ArrowForwardIcon />}
              sx={{
                textTransform: 'none',
                color: '#4361ee',
                fontWeight: 600,
                fontSize: '0.85rem',
                '&:hover': {
                  bgcolor: alpha('#4361ee', 0.04),
                  gap: 1
                }
              }}
            >
              View All Bookings
            </Button>
          </Box>
        </Paper>
      </Grid>

      <Grid item size={{ xs: 12, md: 4 }}>
        <Stack spacing={3}>
          {/* Today's Schedule - Modern Design */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 4,
              bgcolor: 'white',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
                borderColor: alpha('#4361ee', 0.2)
              }
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ bgcolor: alpha('#4361ee', 0.1), p: 1, borderRadius: 2 }}>
                  <ScheduleIcon sx={{ color: '#4361ee', fontSize: 22 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a' }}>
                  Today's Schedule
                </Typography>
              </Box>
              <Chip
                label="3 Tasks"
                size="small"
                sx={{
                  bgcolor: alpha('#4361ee', 0.1),
                  color: '#4361ee',
                  fontWeight: 700,
                  borderRadius: 1.5,
                  fontSize: '0.7rem',
                  height: 24
                }}
              />
            </Box>

            {upcomingBookings.map((booking, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  py: 2,
                  borderBottom: index < upcomingBookings.length - 1 ? '1px dashed' : 'none',
                  borderColor: alpha('#e2e8f0', 0.8),
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: alpha('#4361ee', 0.02),
                    transform: 'translateX(4px)',
                    borderRadius: 2,
                    px: 1,
                    mx: -1
                  }
                }}
              >
                <Box
                  sx={{
                    minWidth: { xs: 65, sm: 75 },
                    textAlign: 'center',
                    p: 1,
                    borderRadius: 2.5,
                    bgcolor: booking.status === 'confirmed'
                      ? alpha('#4361ee', 0.1)
                      : alpha('#f59e0b', 0.1),
                    border: '1px solid',
                    borderColor: booking.status === 'confirmed'
                      ? alpha('#4361ee', 0.2)
                      : alpha('#f59e0b', 0.2)
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 800,
                      color: booking.status === 'confirmed' ? '#4361ee' : '#f59e0b',
                      fontSize: '0.7rem'
                    }}
                  >
                    {booking.time}
                  </Typography>
                </Box>

                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 700,
                      color: '#0f172a',
                      fontSize: { xs: '0.8rem', sm: '0.9rem' },
                      mb: 0.3
                    }}
                  >
                    {booking.service}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Avatar
                      sx={{
                        width: 18,
                        height: 18,
                        bgcolor: alpha('#4361ee', 0.2),
                        fontSize: '0.6rem',
                        fontWeight: 700,
                        color: '#4361ee'
                      }}
                    >
                      {booking.provider.split(' ').map(n => n[0]).join('')}
                    </Avatar>
                    <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6), fontSize: { xs: '0.65rem', sm: '0.7rem' } }}>
                      {booking.provider}
                    </Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    bgcolor: booking.status === 'confirmed'
                      ? alpha('#4361ee', 0.1)
                      : alpha('#f59e0b', 0.1),
                    px: 1,
                    py: 0.5,
                    borderRadius: 1.5,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: booking.status === 'confirmed' ? '#4361ee' : '#f59e0b',
                      fontWeight: 700,
                      fontSize: '0.65rem',
                      textTransform: 'uppercase'
                    }}
                  >
                    {booking.status}
                  </Typography>
                </Box>
              </Box>
            ))}

            <Button
              fullWidth
              variant="outlined"
              size={isMobile ? 'small' : 'medium'}
              sx={{
                mt: 3,
                borderRadius: 3,
                textTransform: 'none',
                borderColor: '#e2e8f0',
                color: '#475569',
                bgcolor: 'white',
                py: 1,
                '&:hover': {
                  borderColor: '#4361ee',
                  bgcolor: alpha('#4361ee', 0.04),
                  color: '#4361ee'
                }
              }}
            >
              View Full Schedule
            </Button>
          </Paper>

          {/* Popular in Store - Modern Product Cards */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 4,
              bgcolor: 'white',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
                borderColor: alpha('#4361ee', 0.2)
              }
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ bgcolor: alpha('#f72585', 0.1), p: 1, borderRadius: 2 }}>
                  <StoreIcon sx={{ color: '#f72585', fontSize: 22 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a' }}>
                  Popular in Store
                </Typography>
              </Box>
              <IconButton
                size="small"
                sx={{
                  color: '#64748b',
                  bgcolor: alpha('#f1f5f9', 0.8),
                  '&:hover': {
                    bgcolor: alpha('#4361ee', 0.1),
                    color: '#4361ee'
                  }
                }}
              >
                <MoreVertIcon fontSize="small" />
              </IconButton>
            </Box>

            <Grid container spacing={2}>
              {storeItems.map((item, index) => (
                <Grid item xs={12} key={index}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      p: 1.5,
                      borderRadius: 3,
                      bgcolor: alpha('#f8fafc', 0.7),
                      border: '1px solid',
                      borderColor: alpha('#e2e8f0', 0.6),
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        bgcolor: 'white',
                        borderColor: alpha('#4361ee', 0.3),
                        transform: 'translateX(4px)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2.5,
                          bgcolor: index === 0 ? alpha('#4361ee', 0.1) : index === 1 ? alpha('#f72585', 0.1) : alpha('#4cc9f0', 0.1),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.5rem'
                        }}
                      >
                        {index === 0 && '🔧'}
                        {index === 1 && '💡'}
                        {index === 2 && '🔩'}
                      </Box>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: '#0f172a', fontSize: { xs: '0.85rem', sm: '0.9rem' } }}>
                          {item.name}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.3 }}>
                          <Typography variant="caption" sx={{
                            fontWeight: 800,
                            color: '#4361ee',
                            bgcolor: alpha('#4361ee', 0.1),
                            px: 0.8,
                            py: 0.3,
                            borderRadius: 1,
                            fontSize: { xs: '0.65rem', sm: '0.7rem' }
                          }}>
                            {item.price}
                          </Typography>
                          <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: { xs: '0.65rem', sm: '0.7rem' } }}>
                            {item.orders} sold
                          </Typography>
                        </Box>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                        <StarIcon sx={{ fontSize: 14, color: '#ffb703' }} />
                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#1e293b' }}>
                          {item.rating}
                        </Typography>
                      </Box>
                      <Button
                        size="small"
                        variant="text"
                        sx={{
                          minWidth: 'auto',
                          px: 1.5,
                          py: 0.5,
                          borderRadius: 2,
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          color: '#4361ee',
                          bgcolor: alpha('#4361ee', 0.08),
                          '&:hover': {
                            bgcolor: alpha('#4361ee', 0.15)
                          }
                        }}
                      >
                        Buy
                      </Button>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Button
              fullWidth
              variant="contained"
              size={isMobile ? 'small' : 'medium'}
              sx={{
                mt: 3,
                borderRadius: 3,
                textTransform: 'none',
                bgcolor: '#f72585',
                py: 1,
                boxShadow: '0 4px 10px rgba(247,37,133,0.2)',
                '&:hover': {
                  bgcolor: '#d61e6b',
                  boxShadow: '0 6px 15px rgba(247,37,133,0.3)'
                }
              }}
            >
              Visit Store →
            </Button>
          </Paper>

          {/* Quick Actions Card - FIXED COLOR ISSUE */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 4,
              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
              color: 'white',
              border: 'none',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                top: -20,
                right: -20,
                width: 120,
                height: 120,
                borderRadius: '50%',
                bgcolor: alpha('#4361ee', 0.2),
                filter: 'blur(30px)'
              }}
            />

            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, position: 'relative' }}>
              Quick Actions
            </Typography>

            <Grid container spacing={2} sx={{ position: 'relative' }}>
              <Grid item xs={6}>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    color: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    bgcolor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: 2.5,
                    py: 1,
                    '&:hover': {
                      borderColor: 'rgba(255, 255, 255, 0.4)',
                      bgcolor: 'rgba(255, 255, 255, 0.1)'
                    }
                  }}
                  startIcon={<BookingIcon />}
                >
                  Book Now
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    color: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    bgcolor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: 2.5,
                    py: 1,
                    '&:hover': {
                      borderColor: 'rgba(255, 255, 255, 0.4)',
                      bgcolor: 'rgba(255, 255, 255, 0.1)'
                    }
                  }}
                  startIcon={<PaymentIcon />}
                >
                  Pay Now
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    color: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    bgcolor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: 2.5,
                    py: 1,
                    '&:hover': {
                      borderColor: 'rgba(255, 255, 255, 0.4)',
                      bgcolor: 'rgba(255, 255, 255, 0.1)'
                    }
                  }}
                  startIcon={<ScheduleIcon />}
                >
                  Schedule
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    color: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    bgcolor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: 2.5,
                    py: 1,
                    '&:hover': {
                      borderColor: 'rgba(255, 255, 255, 0.4)',
                      bgcolor: 'rgba(255, 255, 255, 0.1)'
                    }
                  }}
                  startIcon={<SupportAgentIcon />}
                >
                  Support
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Stack>
      </Grid>
    </Grid>
  </>
);

// Store Content Component
const StoreContent = ({ storeItems }) => (
  <Paper
    elevation={0}
    sx={{
      p: { xs: 4, sm: 5 },
      borderRadius: 4,
      bgcolor: 'white',
      border: '1px solid #e2e8f0',
      textAlign: 'center',
      boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
    }}
  >
    <Box
      sx={{
        width: 80,
        height: 80,
        borderRadius: '50%',
        bgcolor: alpha('#4cc9f0', 0.1),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mx: 'auto',
        mb: 3
      }}
    >
      <StoreIcon sx={{ fontSize: 40, color: '#4cc9f0' }} />
    </Box>
    
    <Typography variant="h5" sx={{ fontWeight: 700, color: '#0f172a', mb: 1.5 }}>
      Store
    </Typography>
    
    <Typography variant="body1" sx={{ color: alpha('#1e293b', 0.6), mb: 3 }}>
      Browse our products and services
    </Typography>

    <Grid container spacing={2}>
      {storeItems.map((item, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>
            <Typography>{item.name}</Typography>
            <Typography>{item.price}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </Paper>
);

export default DashboardPanel;