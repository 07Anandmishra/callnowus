import React, { useState, useEffect, useRef } from 'react';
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
  useTheme,
  Divider,
  CircularProgress,
  Popper,
  ClickAwayListener,
  Grow,
  Fade
} from '@mui/material';
import {
  Search as SearchIcon,
  Person as PersonIcon,
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Business as BusinessIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
  ShoppingBag as ShoppingBagIcon,
  Bookmark as BookmarkIcon,
  LocationOn as LocationOnIcon,
  MyLocation as MyLocationIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import logo from '../../assets/logo.webp';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';
import axiosInstance from '../../utils/axiosConfig';


// Styled components remain same as your original...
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
  cursor: 'pointer',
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

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [location, setLocation] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileAnchorEl, setMobileAnchorEl] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [locationAnchorEl, setLocationAnchorEl] = useState(null);
  const [locationList, setLocationList] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [locationSearchTerm, setLocationSearchTerm] = useState('');
  const locationInputRef = useRef(null);
  
  const navigate = useNavigate();
  const theme = useTheme();

  // Fetch location list on component mount
  useEffect(() => {
    fetchLocationList();
    // Get saved location from localStorage
    const savedLocation = localStorage.getItem('userLocation');
    if (savedLocation) {
      setLocation(savedLocation);
    } else {
      // Auto-detect location on first load
      detectLocation();
    }
  }, []);

  // Fetch location list from API
  const fetchLocationList = async (search = '') => {
    try {
      setLocationLoading(true);
      const response = await axiosInstance.get('/location-list', {
        params: { page: 1 }
      });
      
      if (response.data && response.data.data) {
        // Filter locations based on search term
        let locations = response.data.data;
        if (search) {
          locations = locations.filter(loc => 
            loc.city.toLowerCase().includes(search.toLowerCase())
          );
        }
        setLocationList(locations);
      }
    } catch (error) {
      console.error('Error fetching location list:', error);
    } finally {
      setLocationLoading(false);
    }
  };

  // Detect user's current location using browser geolocation
  const detectLocation = () => {
    if (!navigator.geolocation) {
      console.error('Geolocation is not supported by this browser');
      return;
    }

    setDetectingLocation(true);
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        await getAddressFromCoordinates(latitude, longitude);
        setDetectingLocation(false);
      },
      (error) => {
        console.error('Error getting location:', error);
        setDetectingLocation(false);
        // Fallback to IP-based location or default
        setLocation('Enter your location');
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  // Reverse geocoding: Get address from coordinates
  const getAddressFromCoordinates = async (lat, lng) => {
    try {
      const response = await axiosInstance.get(`/getaddress/${lat}/${lng}`);
      
      if (response.data) {
        // Extract city/locality from response
        let locationName = '';
        
        // Handle different response formats
        if (typeof response.data === 'string') {
          locationName = response.data;
        } else if (response.data.city) {
          locationName = response.data.city;
        } else if (response.data.locality) {
          locationName = response.data.locality;
        } else if (response.data.address) {
          locationName = response.data.address;
        } else {
          locationName = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
        }
        
        setLocation(locationName);
        localStorage.setItem('userLocation', locationName);
        localStorage.setItem('userLat', lat);
        localStorage.setItem('userLng', lng);
        
        // Close location popper if open
        handleLocationPopperClose();
      }
    } catch (error) {
      console.error('Error getting address from coordinates:', error);
      setLocation('Location detected');
    }
  };

  // Handle location input click
  const handleLocationClick = (event) => {
    setLocationAnchorEl(event.currentTarget);
    fetchLocationList();
  };

  const handleLocationPopperClose = () => {
    setLocationAnchorEl(null);
    setLocationSearchTerm('');
  };

  // Handle location selection from list
  const handleLocationSelect = (city) => {
    setLocation(city);
    localStorage.setItem('userLocation', city);
    handleLocationPopperClose();
  };

  // Handle manual location input
  const handleLocationInputChange = (e) => {
    const value = e.target.value;
    setLocation(value);
    setLocationSearchTerm(value);
    if (value.length > 1) {
      fetchLocationList(value);
    }
  };

  const getUserType = () => {
    if (user) {
      return user.user_type || (user.user_role && user.user_role[0]) || 'user';
    }
    return 'user';
  };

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

  const handleLogout = async () => {
    await logout();
    handleUserMenuClose();
    handleMobileMenuClose();
    navigate('/');
  };

  const handleNavigation = (path) => {
    navigate(path);
    handleUserMenuClose();
    handleMobileMenuClose();
  };

  const getDisplayName = () => {
    if (user) {
      return user.display_name || user.first_name || user.username || 'User';
    }
    return 'User';
  };

  const getProfileImage = () => {
    if (user) {
      return user.profile_image || user.avatar || '/images/user/user.png';
    }
    return '/images/user/user.png';
  };

  const getDashboardPath = () => {
    const userType = getUserType();
    switch(userType) {
      case 'admin':
        return '/admin-panel';
      case 'provider':
        return '/provider-panel';
      default:
        return '/user-panel';
    }
  };

  const getProfilePath = () => {
    const userType = getUserType();
    switch(userType) {
      case 'admin':
        return '/admin-panel/profile';
      case 'provider':
        return '/provider-panel/profile';
      default:
        return '/user-panel/profile';
    }
  };

  const getBookingsPath = () => {
    const userType = getUserType();
    switch(userType) {
      case 'admin':
        return '/admin-panel/bookings';
      case 'provider':
        return '/provider-panel/bookings';
      default:
        return '/user-panel/bookings';
    }
  };

  const getMenuItems = () => {
    const userType = getUserType();
    
    const commonItems = [
      {
        icon: <PersonIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Manage Profile',
        path: getProfilePath()
      }
    ];

    const userItems = [
      {
        icon: <DashboardIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Dashboard',
        path: '/user-panel'
      },
      {
        icon: <BookmarkIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'My Bookings',
        path: '/user-panel/bookings'
      }
    ];

    const providerItems = [
      {
        icon: <DashboardIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Dashboard',
        path: '/provider-panel'
      },
      {
        icon: <ShoppingBagIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Services',
        path: '/provider-panel/services'
      },
      {
        icon: <BookmarkIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Bookings',
        path: '/provider-panel/bookings'
      },
      {
        icon: <PeopleIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Customers',
        path: '/provider-panel/customers'
      },
      {
        icon: <BusinessIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Business Info',
        path: '/provider-panel/business'
      }
    ];

    const adminItems = [
      {
        icon: <DashboardIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Dashboard',
        path: '/admin-panel'
      },
      {
        icon: <PeopleIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Users',
        path: '/admin-panel/users'
      },
      {
        icon: <BusinessIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Providers',
        path: '/admin-panel/providers'
      },
      {
        icon: <BookmarkIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Bookings',
        path: '/admin-panel/bookings'
      },
      {
        icon: <SettingsIcon sx={{ fontSize: 20, color: '#6c757d' }} />,
        label: 'Settings',
        path: '/admin-panel/settings'
      }
    ];

    switch(userType) {
      case 'admin':
        return [...commonItems, ...adminItems];
      case 'provider':
        return [...commonItems, ...providerItems];
      default:
        return [...commonItems, ...userItems];
    }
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

  const menuItems = getMenuItems();
  const userType = getUserType();
  const locationPopperOpen = Boolean(locationAnchorEl);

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

            {/* Location Input with Popper */}
            <Box sx={{ position: 'relative' }}>
              <LocationInput onClick={handleLocationClick} ref={locationInputRef}>
                <LocationOnIcon sx={{ color: '#ff6b35', fontSize: 18, mr: 0.5 }} />
                <CustomInput
                  type="text"
                  placeholder="Enter your location"
                  value={location}
                  onChange={handleLocationInputChange}
                  onClick={(e) => e.stopPropagation()}
                  sx={{ cursor: 'text' }}
                />
                {detectingLocation ? (
                  <CircularProgress size={16} sx={{ ml: 1 }} />
                ) : (
                  <IconButton 
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      detectLocation();
                    }}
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
                    <MyLocationIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                )}
              </LocationInput>

              {/* Location Popper */}
              <Popper
                open={locationPopperOpen}
                anchorEl={locationAnchorEl}
                placement="bottom-start"
                transition
                sx={{ zIndex: 1300, width: locationAnchorEl?.clientWidth }}
              >
                {({ TransitionProps }) => (
                  <ClickAwayListener onClickAway={handleLocationPopperClose}>
                    <Grow {...TransitionProps} timeout={200}>
                      <Paper
                        sx={{
                          mt: 1,
                          maxHeight: 300,
                          overflow: 'auto',
                          borderRadius: '12px',
                          boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                          border: '1px solid #e0e6ed'
                        }}
                      >
                        <Box sx={{ p: 2, borderBottom: '1px solid #e0e6ed' }}>
                          <Typography variant="subtitle2" fontWeight={600}>
                            Select your location
                          </Typography>
                        </Box>
                        
                        {locationLoading ? (
                          <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                            <CircularProgress size={24} />
                          </Box>
                        ) : locationList.length > 0 ? (
                          <List sx={{ p: 0 }}>
                            {locationList.map((loc, index) => (
                              <ListItem
                                key={index}
                                button
                                onClick={() => handleLocationSelect(loc.city)}
                                sx={{
                                  '&:hover': { backgroundColor: '#f8f9fa' }
                                }}
                              >
                                <ListItemIcon sx={{ minWidth: 40 }}>
                                  <LocationOnIcon sx={{ color: '#ff6b35', fontSize: 18 }} />
                                </ListItemIcon>
                                <ListItemText 
                                  primary={loc.city}
                                  secondary={`${loc.total} service${loc.total !== 1 ? 's' : ''} available`}
                                  primaryTypographyProps={{ fontSize: '14px', fontWeight: 500 }}
                                  secondaryTypographyProps={{ fontSize: '12px' }}
                                />
                              </ListItem>
                            ))}
                          </List>
                        ) : (
                          <Box sx={{ p: 3, textAlign: 'center' }}>
                            <Typography variant="body2" color="text.secondary">
                              No locations found
                            </Typography>
                          </Box>
                        )}
                      </Paper>
                    </Grow>
                  </ClickAwayListener>
                )}
              </Popper>
            </Box>

            {/* Service Search */}
            <Box sx={{ position: 'relative' }}>
              <SearchInput>
                <CustomInput
                  type="text"
                  placeholder="Search for services..."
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
                  <SearchIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </SearchInput>
            </Box>
          </Box>

          {/* Right Section: User Menu - Keep your existing code */}
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center',
            gap: { lg: 2, xl: 3 }
          }}>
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

            {!isAuthenticated && (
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
            )}

            {/* Profile Section - Keep your existing code */}
            {isAuthenticated ? (
              <>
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
                    src={getProfileImage()}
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
                    {getDisplayName()}
                  </Typography>
                  <Typography sx={{ 
                    ml: 1, 
                    fontSize: '12px',
                    color: '#1a73e8',
                    fontWeight: 500,
                    textTransform: 'capitalize'
                  }}>
                    ({userType})
                  </Typography>
                </Box>

                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleUserMenuClose}
                  PaperProps={{
                    sx: {
                      mt: 1.5,
                      minWidth: 260,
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
                  {menuItems.map((item, index) => (
                    <MenuItem 
                      key={index}
                      onClick={() => handleNavigation(item.path)}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        {item.icon}
                        <Typography>{item.label}</Typography>
                      </Box>
                    </MenuItem>
                  ))}
                  
                  <Divider sx={{ my: 1 }} />
                  
                  <MenuItem 
                    onClick={handleLogout}
                    sx={{
                      color: '#dc3545',
                      '&:hover': {
                        backgroundColor: alpha('#dc3545', 0.04)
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
              </>
            ) : (
              <Button
                onClick={handleLogin}
                variant="contained"
                sx={{
                  backgroundColor: '#1a73e8',
                  color: 'white',
                  borderRadius: '8px',
                  textTransform: 'none',
                  fontSize: '14px',
                  fontWeight: 500,
                  px: 2,
                  '&:hover': {
                    backgroundColor: '#0d62d9',
                  }
                }}
              >
                Login
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Header - Keep your existing code */}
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
            {isAuthenticated ? (
              <IconButton 
                onClick={handleMobileMenuClick}
                sx={{ p: 0 }}
              >
                <Avatar 
                  src={getProfileImage()}
                  sx={{ 
                    width: 40, 
                    height: 40,
                    boxShadow: '0px 0px 10px 5px #f1f1f1'
                  }}
                />
              </IconButton>
            ) : (
              <Button
                onClick={handleLogin}
                variant="contained"
                size="small"
                sx={{
                  backgroundColor: '#1a73e8',
                  color: 'white',
                  borderRadius: '8px',
                  textTransform: 'none',
                  fontSize: '12px',
                  fontWeight: 500,
                  '&:hover': {
                    backgroundColor: '#0d62d9',
                  }
                }}
              >
                Login
              </Button>
            )}
            
            <IconButton 
              onClick={handleMobileMenuClick}
              sx={{ display: { xs: 'block', lg: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
          </Box>

          <Menu
            anchorEl={mobileAnchorEl}
            open={Boolean(mobileAnchorEl)}
            onClose={handleMobileMenuClose}
            PaperProps={{
              sx: {
                mt: 1.5,
                minWidth: 280,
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
            {isAuthenticated && (
              <Box sx={{ 
                px: 2, 
                py: 2, 
                borderBottom: '1px solid #e0e6ed',
                display: 'flex',
                alignItems: 'center',
                gap: 1.5
              }}>
                <Avatar 
                  src={getProfileImage()}
                  sx={{ width: 48, height: 48 }}
                />
                <Box>
                  <Typography sx={{ fontWeight: 600, fontSize: '15px' }}>
                    {getDisplayName()}
                  </Typography>
                  <Typography sx={{ fontSize: '12px', color: '#6c757d' }}>
                    {user?.email || ''}
                  </Typography>
                  <Typography sx={{ 
                    fontSize: '11px', 
                    color: '#1a73e8',
                    fontWeight: 500,
                    textTransform: 'capitalize',
                    mt: 0.5
                  }}>
                    Role: {userType}
                  </Typography>
                </Box>
              </Box>
            )}

            {isAuthenticated ? (
              <>
                {menuItems.map((item, index) => (
                  <MenuItem 
                    key={index}
                    onClick={() => handleNavigation(item.path)}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      {item.icon}
                      <Typography>{item.label}</Typography>
                    </Box>
                  </MenuItem>
                ))}
                
                <Divider sx={{ my: 1 }} />
              </>
            ) : (
              <MenuItem onClick={() => handleNavigation('/login')}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <PersonIcon sx={{ fontSize: 20, color: '#6c757d' }} />
                  <Typography>Login</Typography>
                </Box>
              </MenuItem>
            )}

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
            
            {!isAuthenticated && (
              <MenuItem 
                component="a"
                href="/register"
                onClick={handleMobileMenuClose}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <StoreIconSVG />
                  <Typography>Register</Typography>
                </Box>
              </MenuItem>
            )}
            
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
            
            {isAuthenticated && (
              <MenuItem 
                onClick={handleLogout}
                sx={{
                  color: '#dc3545',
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
            )}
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
            <LocationOnIcon sx={{ fontSize: 16, color: '#ff6b35', mr: 1 }} />
            <Typography 
              sx={{ 
                fontSize: '13px', 
                color: '#333',
                flex: 1,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}
            >
              {location || 'Select location'}
            </Typography>
            <MyLocationIcon sx={{ fontSize: 16, color: '#999', ml: 1 }} />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Header;