import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Button,
  Avatar,
  Typography,
  Menu,
  MenuItem,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  InputBase,
  alpha,
  styled,
  useMediaQuery,
  useTheme
} from '@mui/material';
import {
  Search as SearchIcon,
  LocationOn as LocationIcon,
  ShoppingCart as StoreIcon,
  Person as PersonIcon,
  Menu as MenuIcon
} from '@mui/icons-material';
import logo from '../../assets/logo.webp';
import { useNavigate } from 'react-router-dom';

const LocationInput = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: '#f8f9fa',
  borderRadius: '12px',
  border: '1px solid #e0e6ed',
  padding: theme.spacing(1, 1.5),
  width: '18rem',
  height: 28,
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  transition: 'all 0.3s ease',
  '&:focus-within': {
    borderColor: '#007bff',
    boxShadow: '0 0 0 3px rgba(0,123,255,0.1)'
  },
  [theme.breakpoints.down('xl')]: {
    width: '16rem'
  },
  [theme.breakpoints.down('lg')]: {
    width: '14rem'
  }
}));

const SearchInput = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: 'white',
  borderRadius: '12px',
  border: '1px solid #e0e6ed',
  padding: theme.spacing(1, 1.5),
  width: 350,
  height: 28,
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  transition: 'all 0.3s ease',
  marginLeft: 15,
  '&:focus-within': {
    borderColor: '#007bff',
    boxShadow: '0 0 0 3px rgba(0,123,255,0.1)'
  },
  [theme.breakpoints.down('xl')]: {
    width: 300
  },
  [theme.breakpoints.down('lg')]: {
    width: 250
  }
}));

const CustomInput = styled(InputBase)(({ theme }) => ({
  border: 'none',
  background: 'transparent',
  outline: 'none',
  flex: 1,
  padding: '2px 8px',
  fontSize: '14px',
  color: '#495057',
  '&::placeholder': {
    color: '#6c757d',
    fontSize: '14px'
  }
}));

const Header = ({ user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [location, setLocation] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileAnchorEl, setMobileAnchorEl] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('lg'));

  const handleUserMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMobileMenuClick = (event) => {
    setMobileAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileAnchorEl(null);
  };

  const handleSearchFocus = () => {
    setSearchOpen(true);
  };

  const handleSearchBlur = () => {
    setTimeout(() => setSearchOpen(false), 200);
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log('Location detected:', position.coords);
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const handleLogout = () => {
    console.log('Logout clicked');
    handleUserMenuClose();
    handleMobileMenuClose();
  };

  const handleNavigation = (path) => {
    navigate(path);
    handleUserMenuClose();
    handleMobileMenuClose();
  };

  const FreeListingIcon = () => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="20.314" 
      height="29.736" 
      viewBox="0 0 20.314 29.736"
      style={{ marginRight: '8px' }}
    >
      <defs>
        <style>
          {`.cls-1 { fill: #fff; opacity: 0; } .cls-2 { fill: #111; stroke: rgba(255,255,255,0); }`}
        </style>
      </defs>
      <g transform="translate(-945.188 -38)">
        <g transform="translate(935 38)">
          <g>
            <path className="cls-1" d="M0,0H20V29.736H0Z" transform="translate(10.188)"/>
          </g>
        </g>
        <path className="cls-2" d="M1805,5304.592v-11.023a.587.587,0,0,1,1.174,0V5304h10.166a.587.587,0,0,1,.035,1.174.136.136,0,0,1-.035,0h-10.753A.589.589,0,0,1,1805,5304.592Zm2.459-2.823a.575.575,0,0,1-.251-.371.556.556,0,0,1,.1-.43l2.29-3.219a.6.6,0,0,1,.433-.25.614.614,0,0,1,.473.157l1.992,1.849,2.972-4.1-1.461.1a.591.591,0,0,1-.642-.53.559.559,0,0,1,.142-.421.6.6,0,0,1,.41-.2l2.879-.21a.6.6,0,0,1,.437.138.562.562,0,0,1,.2.394l.217,2.769a.584.584,0,0,1-.543.623h-.007a.677.677,0,0,1-.451-.145.532.532,0,0,1-.19-.385l-.1-1.349-3.278,4.522a.616.616,0,0,1-.434.243.607.607,0,0,1-.473-.157l-1.986-1.845-1.892,2.654a.617.617,0,0,1-.489.251A.653.653,0,0,1,1807.46,5301.77Z" transform="translate(-852.654 -5246.141)"/>
      </g>
    </svg>
  );

  const StoreIconSVG = () => (
    <svg 
      baseProfile="tiny" 
      height="24" 
      width="24" 
      viewBox="0 0 24 24"
      style={{ marginRight: '4px' }}
    >
      <path d="M20.756 5.345A1.003 1.003 0 0 0 20 5H6.181l-.195-1.164A1 1 0 0 0 5 3H2.75a1 1 0 1 0 0 2h1.403l1.86 11.164c.008.045.031.082.045.124.016.053.029.103.054.151a.982.982 0 0 0 .12.179c.031.039.059.078.095.112a.96.96 0 0 0 .193.13c.038.021.071.049.112.065a.97.97 0 0 0 .367.075H18a1 1 0 1 0 0-2H7.847l-.166-1H19a1 1 0 0 0 .99-.858l1-7a1.002 1.002 0 0 0-.234-.797zM18.847 7l-.285 2H15V7h3.847zM14 7v2h-3V7h3zm0 3v2h-3v-2h3zm-4-3v2H7a.481.481 0 0 0-.148.03L6.514 7H10zm-2.986 3H10v2H7.347l-.333-2zM15 12v-2h3.418l-.285 2H15z"/>
      <circle cx="8.5" cy="19.5" r="1.5"/>
      <circle cx="17.5" cy="19.5" r="1.5"/>
    </svg>
  );

  return (
    <>
      {/* Desktop Header */}
      <AppBar 
        position="fixed" 
        color="default" 
        elevation={1}
        sx={{ 
          bgcolor: 'white',
          borderBottom: '1px solid #e0e0e0',
          zIndex: 1200,
          display: { xs: 'none', lg: 'block' }
        }}
      >
        <Toolbar sx={{ 
          justifyContent: 'space-between', 
          py: 1,
          px: { lg: 3, xl: 4 }
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {/* Logo */}
            <Box 
              component="a" 
              href="/" 
              sx={{ 
                width: '18%',
                minWidth: 150,
                mr: 4
              }}
            >
              <img 
                src={logo}
                alt="logo" 
                style={{ 
                  width: '100%', 
                  height: 'auto',
                  maxHeight: 50,
                  objectFit: 'contain'
                }}
              />
            </Box>

            {/* Location Input */}
            <Box sx={{ position: 'relative' }}>
              <LocationInput>
                <CustomInput
                  type="text"
                  placeholder="Enter your location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                <IconButton 
                  size="small"
                  onClick={detectLocation}
                  sx={{ 
                    color: '#6c757d',
                    p: 0.5,
                    minWidth: 'auto',
                    '&:hover': { 
                      backgroundColor: '#e9ecef', 
                      color: '#007bff' 
                    }
                  }}
                  title="Detect my location"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="18" 
                    height="18" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </IconButton>
              </LocationInput>
            </Box>

            {/* Service Search */}
            <Box sx={{ position: 'relative' }}>
              <SearchInput>
                <CustomInput
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={handleSearchFocus}
                  onBlur={handleSearchBlur}
                  sx={{ padding: '6px 8px' }}
                />
                <IconButton 
                  size="small"
                  sx={{ 
                    backgroundColor: '#ff6b35',
                    color: 'white',
                    width: 32,
                    height: 32,
                    ml: 1,
                    minWidth: 'auto',
                    '&:hover': { 
                      backgroundColor: '#e55a2b',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  <svg 
                    width="18" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle 
                      cx="11.7669" 
                      cy="11.7666" 
                      r="8.98856" 
                      stroke="currentColor" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                    <path 
                      d="M18.0186 18.4851L21.5426 22" 
                      stroke="currentColor" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </IconButton>
              </SearchInput>

              {/* Search Results Dropdown */}
              {searchOpen && searchResults.length > 0 && (
                <Paper
                  sx={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    mt: 1,
                    maxHeight: 300,
                    overflow: 'auto',
                    zIndex: 1300,
                    border: '1px solid #e0e6ed',
                    borderRadius: '12px',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                    py: 1,
                    backgroundColor: 'white'
                  }}
                >
                  <List sx={{ p: 0 }}>
                    {searchResults.map((result, index) => (
                      <ListItem 
                        key={index}
                        button
                        component="a"
                        href={result.url}
                        sx={{
                          py: 1,
                          px: 2,
                          '&:hover': { backgroundColor: '#f8f9fa' }
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          <img 
                            src={logo} 
                            alt="search"
                            style={{ width: 20, height: 20 }}
                          />
                        </ListItemIcon>
                        <Box>
                          <Typography sx={{ 
                            fontWeight: 600, 
                            fontSize: '14px',
                            color: '#212529'
                          }}>
                            {result.name}
                          </Typography>
                          <Typography sx={{ 
                            textTransform: 'capitalize',
                            fontSize: '12px',
                            color: '#6c757d',
                            mb: 0
                          }}>
                            {result.type}
                          </Typography>
                        </Box>
                      </ListItem>
                    ))}
                  </List>
                </Paper>
              )}
            </Box>
          </Box>

          {/* Right Section: User Menu - Always show all options */}
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center',
            gap: { lg: 2, xl: 3 }
          }}>
            {/* Store Link */}
            <Button
              component="a"
              href="https://store.callnowus.com/"
              sx={{
                color: 'inherit',
                textTransform: 'none',
                minWidth: 'auto',
                fontSize: '14px',
                fontWeight: 400,
                px: { lg: 1.5, xl: 2 },
                display: 'flex',
                alignItems: 'center',
                '&:hover': {
                  backgroundColor: 'transparent',
                  color: '#007bff'
                }
              }}
            >
              <StoreIconSVG />
              Store
            </Button>

            {/* Free Listing */}
            <Button
              component="a"
              href="/freelisting"
              sx={{
                color: 'inherit',
                textTransform: 'none',
                minWidth: 'auto',
                fontSize: '14px',
                fontWeight: 400,
                px: { lg: 1.5, xl: 2 },
                display: 'flex',
                alignItems: 'center',
                '&:hover': {
                  backgroundColor: 'transparent',
                  color: '#007bff'
                }
              }}
            >
              <FreeListingIcon />
              Free Listing
            </Button>
   <Button
              component="a"
              href="/register"
              sx={{
                color: 'inherit',
                textTransform: 'none',
                minWidth: 'auto',
                fontSize: '14px',
                fontWeight: 400,
                px: { lg: 1.5, xl: 2 },
                display: 'flex',
                alignItems: 'center',
                '&:hover': {
                  backgroundColor: 'transparent',
                  color: '#007bff'
                }
              }}
            >
              <FreeListingIcon />
              Register
            </Button>
            {/* Profile Icon with Click Menu - Always visible with all options */}
            <Box 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                cursor: 'pointer',
                px: 1,
                py: 0.5,
                borderRadius: 1,
                '&:hover': { 
                  backgroundColor: alpha('#000', 0.04) 
                }
              }}
              onClick={handleUserMenuClick}
            >
              <Avatar 
                src={'/images/user/user.png'}
                sx={{ 
                  width: 40, 
                  height: 40,
                  border: '1px solid #e0e0e0'
                }}
              />
              <Typography sx={{ 
                ml: 1.5, 
                fontSize: '14px',
                fontWeight: 500,
                color: '#212529'
              }}>
                John Doe
              </Typography>
            </Box>

            {/* Desktop Profile Menu - Always show all options */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleUserMenuClose}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  minWidth: 220,
                  boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                  border: '1px solid #e0e6ed',
                  borderRadius: '12px',
                  '& .MuiMenuItem-root': {
                    fontSize: '14px',
                    py: 1.5,
                    px: 2,
                    '&:hover': {
                      backgroundColor: alpha('#007bff', 0.04)
                    }
                  }
                }
              }}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <MenuItem onClick={() => handleNavigation('/panel/setting/profile_form')}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <PersonIcon sx={{ fontSize: 20, color: '#6c757d' }} />
                  <Typography>Manage Profile</Typography>
                </Box>
              </MenuItem>
              <MenuItem onClick={() => handleNavigation('/user-panel')}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6c757d" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                  </svg>
                  <Typography>Dashboard</Typography>
                </Box>
              </MenuItem>
              <MenuItem onClick={() => handleNavigation('/panel/booking')}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6c757d" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  <Typography>My Bookings</Typography>
                </Box>
              </MenuItem>
              <MenuItem 
                onClick={handleLogout}
                sx={{
                  '&:hover': {
                    // backgroundColor: alpha('#dc3545', 0.04) !important,
                    color: '#dc3545'
                  }
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                  </svg>
                  <Typography>Log out</Typography>
                </Box>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Header */}
      <AppBar 
        position="fixed" 
        color="default" 
        elevation={1}
        sx={{ 
          bgcolor: 'white',
          borderBottom: '1px solid #e0e0e0',
          zIndex: 1200,
          display: { xs: 'block', lg: 'none' },
          py: 1
        }}
      >
        <Toolbar sx={{ 
          justifyContent: 'space-between',
          px: 2
        }}>
          <Box component="a" href="/" sx={{ width: '20%', minWidth: 100 }}>
            <img 
              src={logo}
              alt="logo" 
              style={{ width: '80%', height: 'auto' }}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton 
              onClick={handleMobileMenuClick}
              sx={{ p: 0 }}
            >
              <Avatar 
                src={'/images/user/user.png'}
                sx={{ 
                  width: 40, 
                  height: 40,
                  boxShadow: '0px 0px 10px 5px #f1f1f1'
                }}
              />
            </IconButton>
            
            <IconButton 
              onClick={handleMobileMenuClick}
              sx={{ display: { xs: 'block', lg: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
          </Box>

          {/* Mobile Menu - Always show all options */}
          <Menu
            anchorEl={mobileAnchorEl}
            open={Boolean(mobileAnchorEl)}
            onClose={handleMobileMenuClose}
            PaperProps={{
              sx: {
                mt: 1.5,
                minWidth: 250,
                boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                border: '1px solid #e0e6ed',
                borderRadius: '12px',
                maxWidth: '90vw',
                '& .MuiMenuItem-root': {
                  fontSize: '14px',
                  py: 1.5,
                  px: 2
                }
              }
            }}
          >
            {/* User Info Header */}
            <Box sx={{ 
              px: 2, 
              py: 2, 
              borderBottom: '1px solid #e0e6ed',
              display: 'flex',
              alignItems: 'center',
              gap: 1.5
            }}>
              <Avatar 
                src={'/images/user/user.png'}
                sx={{ width: 48, height: 48 }}
              />
              <Box>
                <Typography sx={{ fontWeight: 600, fontSize: '15px' }}>
                  John Doe
                </Typography>
                <Typography sx={{ fontSize: '12px', color: '#6c757d' }}>
                  john.doe@example.com
                </Typography>
              </Box>
            </Box>

            <MenuItem onClick={() => handleNavigation('/panel/setting/profile_form')}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PersonIcon sx={{ fontSize: 20, color: '#6c757d' }} />
                <Typography>Manage Profile</Typography>
              </Box>
            </MenuItem>
            
            <MenuItem onClick={() => handleNavigation('/user-panel')}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6c757d" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                <Typography>Dashboard</Typography>
              </Box>
            </MenuItem>
            
            <MenuItem onClick={() => handleNavigation('/panel/booking')}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6c757d" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <Typography>My Bookings</Typography>
              </Box>
            </MenuItem>

            <Box sx={{ borderTop: '1px solid #e0e6ed', my: 1 }} />

            <MenuItem 
              component="a"
              href="https://store.callnowus.com/"
              onClick={handleMobileMenuClose}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <StoreIconSVG />
                <Typography>Store</Typography>
              </Box>
            </MenuItem>
            <MenuItem 
              component="a"
              href="https://store.callnowus.com/"
              onClick={handleMobileMenuClose}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <StoreIconSVG />
                <Typography>Register</Typography>
              </Box>
            </MenuItem>
            <MenuItem 
              component="a"
              href="/freelisting"
              onClick={handleMobileMenuClose}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <FreeListingIcon />
                <Typography>Free Listing</Typography>
              </Box>
            </MenuItem>
            

            <MenuItem 
              onClick={handleLogout}
              sx={{
                color: '#dc3545',
                '&:hover': {
                  // backgroundColor: alpha('#dc3545', 0.04) !important
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                <Typography>Log out</Typography>
              </Box>
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Mobile Search Bar */}
      <Box 
        sx={{ 
          display: { xs: 'block', lg: 'none' },
          py: 2,
          px: 3,
          position: 'sticky',
          top: 64,
          zIndex: 999,
          bgcolor: 'white'
        }}
      >
        <Box 
          sx={{
            p: 0.5,
            borderRadius: '8px',
            background: 'linear-gradient(270deg, #00c853, #64dd17, #00c853)',
            backgroundSize: '600% 600%',
            animation: 'mobile-border-shift 6s ease infinite',
            cursor: 'pointer',
            '@keyframes mobile-border-shift': {
              '0%': { backgroundPosition: '0% 50%' },
              '50%': { backgroundPosition: '100% 50%' },
              '100%': { backgroundPosition: '0% 50%' }
            }
          }}
          onClick={() => navigate('/search')}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: 'white',
              borderRadius: '6px',
              height: 38,
              px: 1.5,
              py: 1,
              transition: 'box-shadow 0.3s ease',
              '&:hover': {
                boxShadow: '0 0 5px rgba(0, 200, 83, 0.3)'
              }
            }}
          >
            <SearchIcon sx={{ fontSize: 16, color: '#555', mr: 1 }} />
            <Typography 
              sx={{ 
                fontSize: '14px', 
                color: '#4caf50',
                lineHeight: 1 
              }}
            >
              Search here
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Header;