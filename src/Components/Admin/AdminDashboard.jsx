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
  useTheme,
  alpha,
  Collapse,
  useMediaQuery,
  SwipeableDrawer,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  Fab,
  Zoom
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Category as CategoryIcon,
  SubdirectoryArrowRight as SubCategoryIcon,
  Build as ServiceIcon,
  CreditCard as PlanIcon,
  BookOnline as BookingIcon,
  Gavel as BidsIcon,
  People as ProviderIcon,
  Handyman as HandymanIcon,
  Person as UsersIcon,
  Payment as PaymentIcon,
  AttachMoney as EarningIcon,
  Description as DocumentIcon,
  LocalOffer as CouponIcon,
  Slideshow as SliderIcon,
  Pages as PagesIcon,
  ChevronLeft as ChevronLeftIcon,
  Add as AddIcon,
  List as ListIcon,
  ExpandLess,
  ExpandMore,
  Close as CloseIcon,
  Home as HomeIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';
import logo from '../../assets/logo.webp';

// Import all page components
import DashboardContent from './DashboardContent';
import AddCategory from './Category/AddCategory';
import CategoryList from './Category/CategoryList';
import PlanList from './Plan/PlanList';
import BidList from './Bid/Bidlist';
// import AddSubCategory from './SubCategory/AddSubCategory';
// import SubCategoryList from './SubCategory/SubCategoryList';
// import AddService from './Service/AddService';
// import ServiceList from './Service/ServiceList';
// import PlanList from './Plan/PlanList';
// import BookingList from './Booking/BookingList';
// import BidsList from './Bids/BidsList';
// import AddProvider from './Provider/AddProvider';
// import ProviderList from './Provider/ProviderList';
// import HandymanList from './Handyman/HandymanList';
// import UsersList from './Users/UsersList';
// import PaymentList from './Payment/PaymentList';
// import EarningList from './Earning/EarningList';
// import DocumentList from './Document/DocumentList';
// import CouponList from './Coupon/CouponList';
// import SliderList from './Slider/SliderList';
// import PagesList from './Pages/PagesList';

const drawerWidth = 260;

const AdminDashboard = () => {
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [bottomNavValue, setBottomNavValue] = useState(0);
  
  // State for submenu open/close
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [subCategoryOpen, setSubCategoryOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [providerOpen, setProviderOpen] = useState(false);
  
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
    if (isMobile) {
      setMobileOpen(false);
    }
    handleMenuClose();
  };

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, page: 'dashboard' },
    { 
      text: 'Category', 
      icon: <CategoryIcon />, 
      submenu: true,
      open: categoryOpen,
      setOpen: setCategoryOpen,
      items: [
        { text: 'Add Category', icon: <AddIcon />, page: 'add-category' },
        { text: 'Category List', icon: <ListIcon />, page: 'category-list' },
      ]
    },
    { 
      text: 'Sub Category', 
      icon: <SubCategoryIcon />, 
      submenu: true,
      open: subCategoryOpen,
      setOpen: setSubCategoryOpen,
      items: [
        { text: 'Add Sub Category', icon: <AddIcon />, page: 'add-sub-category' },
        { text: 'Sub Category List', icon: <ListIcon />, page: 'sub-category-list' },
      ]
    },
    { 
      text: 'Service', 
      icon: <ServiceIcon />, 
      submenu: true,
      open: serviceOpen,
      setOpen: setServiceOpen,
      items: [
        { text: 'Add Service', icon: <AddIcon />, page: 'add-service' },
        { text: 'Service List', icon: <ListIcon />, page: 'service-list' },
      ]
    },
    { text: 'Plan', icon: <PlanIcon />, page: 'plan' },
    { text: 'Booking', icon: <BookingIcon />, page: 'booking' },
    { text: 'Bids', icon: <BidsIcon />, page: 'bids' },
    { 
      text: 'Provider', 
      icon: <ProviderIcon />, 
      submenu: true,
      open: providerOpen,
      setOpen: setProviderOpen,
      items: [
        { text: 'Add Provider', icon: <AddIcon />, page: 'add-provider' },
        { text: 'Provider List', icon: <ListIcon />, page: 'provider-list' },
      ]
    },
    { text: 'Handyman', icon: <HandymanIcon />, page: 'handyman' },
    { text: 'Users', icon: <UsersIcon />, page: 'users' },
    { text: 'Payment', icon: <PaymentIcon />, page: 'payment' },
    { text: 'Earning', icon: <EarningIcon />, page: 'earning' },
    { text: 'Document', icon: <DocumentIcon />, page: 'document' },
    { text: 'Coupon', icon: <CouponIcon />, page: 'coupon' },
    { text: 'Slider', icon: <SliderIcon />, page: 'slider' },
    { text: 'Pages', icon: <PagesIcon />, page: 'pages' },
  ];

  const renderContent = () => {
    switch(activePage) {
      case 'dashboard':
        return <DashboardContent />;
      case 'add-category':
        return <AddCategory />;
      case 'category-list':
        return <CategoryList />;
        case 'plan':
        return <PlanList />;
        case 'bids':
          return <BidList/>; 
      default:
        return <DashboardContent />;
    }
  };

  // Sidebar content
  const drawerContent = (
    <Box sx={{ py: 0.5, height: '100%', overflowY: 'auto' }}>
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
          <Box key={item.text}>
            <ListItem
              button
              onClick={() => {
                if (item.submenu) {
                  item.setOpen(!item.open);
                } else {
                  handleNavigation(item.page);
                }
              }}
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
              {item.submenu && (
                <Box sx={{ ml: 'auto' }}>
                  {item.open ? <ExpandLess sx={{ fontSize: '18px' }} /> : <ExpandMore sx={{ fontSize: '18px' }} />}
                </Box>
              )}
            </ListItem>
            
            {/* Submenu Items */}
            {item.submenu && (
              <Collapse in={item.open} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {item.items.map((subItem) => (
                    <ListItem
                      button
                      key={subItem.text}
                      onClick={() => handleNavigation(subItem.page)}
                      sx={{
                        pl: 4.5,
                        pr: 1.5,
                        py: 0.4,
                        mb: 0.1,
                        borderRadius: '6px',
                        mx: 0.5,
                        minHeight: 34,
                        backgroundColor: activePage === subItem.page ? alpha('#1a73e8', 0.08) : 'transparent',
                        '&:hover': {
                          backgroundColor: alpha('#1a73e8', 0.08),
                        },
                      }}
                    >
                      <ListItemIcon sx={{ 
                        minWidth: 28,
                        color: activePage === subItem.page ? '#1a73e8' : '#5f6368',
                        '& svg': { fontSize: '16px' }
                      }}>
                        {subItem.icon}
                      </ListItemIcon>
                      <ListItemText 
                        primary={subItem.text}
                        sx={{
                          '& .MuiTypography-root': { 
                            fontSize: '12px',
                            fontWeight: activePage === subItem.page ? 600 : 400,
                            color: activePage === subItem.page ? '#1a73e8' : '#5f6368'
                          }
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Collapse>
            )}
          </Box>
        ))}
      </List>
    </Box>
  );

  // Bottom Navigation for Mobile
  const bottomNavItems = [
    { label: 'Dashboard', icon: <DashboardIcon />, page: 'dashboard' },
    { label: 'Category', icon: <CategoryIcon />, page: 'category-list' },
    { label: 'Service', icon: <ServiceIcon />, page: 'service-list' },
    { label: 'Booking', icon: <BookingIcon />, page: 'booking' },
    // { label: 'Profile', icon: <PersonIcon />, page: 'profile' },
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
              Admin Panel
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
              {user?.email || 'admin@example.com'}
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
                  <PagesIcon fontSize="small" />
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
        {renderContent()}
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

export default AdminDashboard;