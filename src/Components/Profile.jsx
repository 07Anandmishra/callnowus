import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Avatar,
  Button,
  IconButton,
  TextField,
  Divider,
  Stack,
  Card,
  Chip,
  CardContent,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Snackbar,
  alpha,
  useTheme,
  useMediaQuery,
  Badge,
  Tooltip,
  CircularProgress,
  Container
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  Language as LanguageIcon,
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  Instagram as InstagramIcon,
  LinkedIn as LinkedInIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  PhotoCamera as PhotoCameraIcon,
  Verified as VerifiedIcon,
  Security as SecurityIcon,
  Notifications as NotificationsIcon,
  Palette as PaletteIcon,
  VpnKey as VpnKeyIcon,
  History as HistoryIcon,
  Receipt as ReceiptIcon,
  Star as StarIcon
} from '@mui/icons-material';

const Profile = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const isLargeScreen = useMediaQuery(theme.breakpoints.up('lg'));
  
  // State for edit mode
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  
  // User profile state
  const [profile, setProfile] = useState({
    firstName: 'John',
    lastName: 'Anderson',
    email: 'john.anderson@example.com',
    phone: '+91 98765 43210',
    location: 'Sector 62, Noida, Uttar Pradesh',
    bio: 'Senior Service Professional with over 8 years of experience in AC repair, plumbing, and electrical services. Certified technician and premium service provider.',
    occupation: 'Service Professional',
    company: 'Tech Solutions Pvt. Ltd.',
    website: 'www.johnanderson.com',
    language: 'English',
    timezone: 'IST (UTC+5:30)',
    facebook: 'john.anderson',
    twitter: '@john_anderson',
    instagram: '@john.anderson',
    linkedin: 'john-anderson',
    notifications: {
      email: true,
      push: true,
      sms: false,
      marketing: false
    },
    privacy: {
      profileVisibility: 'public',
      showEmail: false,
      showPhone: true
    }
  });

  // Stats data
  const statsData = [
    { label: 'Total Bookings', value: '156', icon: <ReceiptIcon />, color: '#4361ee' },
    { label: 'Completed', value: '142', icon: <VerifiedIcon />, color: '#10b981' },
    { label: 'Rating', value: '4.8', icon: <StarIcon />, color: '#ffb703' },
    { label: 'Member Since', value: '2022', icon: <HistoryIcon />, color: '#8b5cf6' }
  ];

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle switch change
  const handleSwitchChange = (section, field) => (e) => {
    setProfile(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: e.target.checked
      }
    }));
  };

  // Handle save
  const handleSave = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setEditMode(false);
      setSnackbar({
        open: true,
        message: 'Profile updated successfully!',
        severity: 'success'
      });
    }, 1500);
  };

  // Handle cancel
  const handleCancel = () => {
    setEditMode(false);
    // Reset to original values (in real app, fetch from API)
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    // Handle image upload logic
    console.log('Image uploaded:', e.target.files[0]);
  };

  return (
    <Box sx={{ 
      width: '100%', 
      py: { xs: 1.5, sm: 2, md: 3 },
      bgcolor: '#f8fafc',
      minHeight: '100vh'
    }}>
      <Container maxWidth="xl" disableGutters>
        {/* Header Section - Responsive */}
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between', 
          alignItems: { xs: 'flex-start', sm: 'center' },
          mb: { xs: 2, sm: 3, md: 4 },
          gap: { xs: 1.5, sm: 2 }
        }}>
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: { xs: 1, sm: 1.5, md: 2 },
            flexWrap: 'wrap'
          }}>
            <Box sx={{ 
              bgcolor: alpha('#4361ee', 0.1), 
              p: { xs: 1, sm: 1.2, md: 1.5 }, 
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <PersonIcon sx={{ 
                color: '#4361ee', 
                fontSize: { xs: 22, sm: 24, md: 28 } 
              }} />
            </Box>
            <Box>
              <Typography variant="h4" sx={{ 
                fontWeight: 700, 
                color: '#0f172a',
                fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' }
              }}>
                My Profile
              </Typography>
              <Typography variant="body2" sx={{ 
                color: alpha('#1e293b', 0.6),
                fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' }
              }}>
                Manage your personal information and account settings
              </Typography>
            </Box>
          </Box>

          <Box sx={{ 
            display: 'flex', 
            gap: { xs: 1, sm: 1.5 },
            width: { xs: '100%', sm: 'auto' }
          }}>
            {!editMode ? (
              <Button
                variant="contained"
                startIcon={<EditIcon />}
                onClick={() => setEditMode(true)}
                fullWidth={isMobile}
                size={isMobile ? 'small' : 'medium'}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  bgcolor: '#4361ee',
                  px: { xs: 2, sm: 2.5, md: 3 },
                  py: { xs: 0.75, sm: 1 },
                  fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' },
                  boxShadow: '0 4px 10px rgba(67,97,238,0.2)',
                  '&:hover': {
                    bgcolor: '#3651d4',
                    boxShadow: '0 6px 15px rgba(67,97,238,0.3)'
                  }
                }}
              >
                Edit Profile
              </Button>
            ) : (
              <>
                <Button
                  variant="outlined"
                  startIcon={<CancelIcon />}
                  onClick={handleCancel}
                  fullWidth={isMobile}
                  size={isMobile ? 'small' : 'medium'}
                  sx={{
                    borderRadius: 2,
                    textTransform: 'none',
                    borderColor: '#e2e8f0',
                    color: '#475569',
                    px: { xs: 2, sm: 2.5, md: 3 },
                    py: { xs: 0.75, sm: 1 },
                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' },
                    '&:hover': {
                      borderColor: '#ef4444',
                      bgcolor: alpha('#ef4444', 0.04),
                      color: '#ef4444'
                    }
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
                  onClick={handleSave}
                  disabled={loading}
                  fullWidth={isMobile}
                  size={isMobile ? 'small' : 'medium'}
                  sx={{
                    borderRadius: 2,
                    textTransform: 'none',
                    bgcolor: '#10b981',
                    px: { xs: 2, sm: 2.5, md: 3 },
                    py: { xs: 0.75, sm: 1 },
                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' },
                    boxShadow: '0 4px 10px rgba(16,185,129,0.2)',
                    '&:hover': {
                      bgcolor: '#0a7c5a',
                      boxShadow: '0 6px 15px rgba(16,185,129,0.3)'
                    },
                    '&.Mui-disabled': {
                      bgcolor: alpha('#10b981', 0.5)
                    }
                  }}
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
              </>
            )}
          </Box>
        </Box>

        {/* Main Content Grid - Responsive */}
        <Grid spacing={{ xs: 2, sm: 2.5, md: 3 }}>
          {/* Left Column - Profile Card & Stats */}
          <Grid item xs={12} md={4} lg={4}>
            <Stack spacing={{ xs: 2, sm: 2.5, md: 3 }}>
              {/* Profile Card - Responsive */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 2.5, md: 3 },
                  borderRadius: { xs: 3, sm: 3.5, md: 4 },
                  bgcolor: 'white',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Background Decoration */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: { xs: 60, sm: 70, md: 80 },
                    background: 'linear-gradient(135deg, #4361ee 0%, #f72585 100%)',
                    opacity: 0.8
                  }}
                />
                
                {/* Profile Image - Responsive */}
                <Box sx={{ 
                  position: 'relative', 
                  mt: { xs: 3, sm: 3.5, md: 4 }, 
                  mb: { xs: 1.5, sm: 1.8, md: 2 } 
                }}>
                  <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    badgeContent={
                      editMode ? (
                        <Tooltip title="Change Photo">
                          <IconButton
                            component="label"
                            sx={{
                              bgcolor: 'white',
                              border: '2px solid',
                              borderColor: '#4361ee',
                              '&:hover': { bgcolor: alpha('#4361ee', 0.1) },
                              width: { xs: 28, sm: 32, md: 36 },
                              height: { xs: 28, sm: 32, md: 36 }
                            }}
                          >
                            <PhotoCameraIcon sx={{ 
                              fontSize: { xs: 14, sm: 16, md: 18 }, 
                              color: '#4361ee' 
                            }} />
                            <input
                              type="file"
                              hidden
                              accept="image/*"
                              onChange={handleImageUpload}
                            />
                          </IconButton>
                        </Tooltip>
                      ) : null
                    }
                  >
                    <Avatar
                      sx={{
                        width: { xs: 90, sm: 100, md: 110, lg: 120 },
                        height: { xs: 90, sm: 100, md: 110, lg: 120 },
                        border: '4px solid white',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
                        bgcolor: '#4361ee',
                        fontSize: { xs: '2rem', sm: '2.25rem', md: '2.5rem', lg: '3rem' }
                      }}
                    >
                      {profile.firstName.charAt(0)}{profile.lastName.charAt(0)}
                    </Avatar>
                  </Badge>
                </Box>

                <Typography variant="h5" sx={{ 
                  fontWeight: 700, 
                  color: '#0f172a', 
                  mb: 0.5,
                  fontSize: { xs: '1.1rem', sm: '1.2rem', md: '1.3rem', lg: '1.5rem' }
                }}>
                  {profile.firstName} {profile.lastName}
                </Typography>
                
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: 0.5, 
                  mb: 1.5,
                  flexWrap: 'wrap'
                }}>
                  <Chip
                    icon={<VerifiedIcon sx={{ fontSize: { xs: 12, sm: 14 } }} />}
                    label="Premium Member"
                    size="small"
                    sx={{
                      bgcolor: alpha('#ffb703', 0.1),
                      color: '#ffb703',
                      fontWeight: 600,
                      borderRadius: 1.5,
                      height: { xs: 24, sm: 28 },
                      '& .MuiChip-label': {
                        fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' },
                        px: { xs: 1, sm: 1.2 }
                      },
                      '& .MuiChip-icon': {
                        ml: { xs: 0.5, sm: 0.8 }
                      }
                    }}
                  />
                  <Chip
                    label="ID: PRM001"
                    size="small"
                    sx={{
                      bgcolor: alpha('#4361ee', 0.1),
                      color: '#4361ee',
                      fontWeight: 600,
                      borderRadius: 1.5,
                      height: { xs: 24, sm: 28 },
                      '& .MuiChip-label': {
                        fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' },
                        px: { xs: 1, sm: 1.2 }
                      }
                    }}
                  />
                </Box>

                <Typography variant="body2" sx={{ 
                  color: alpha('#1e293b', 0.7), 
                  mb: 2, 
                  px: { xs: 1, sm: 1.5, md: 2 },
                  fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8rem', lg: '0.875rem' }
                }}>
                  {profile.bio}
                </Typography>

                <Divider sx={{ my: { xs: 1.5, sm: 1.8, md: 2 } }} />

                {/* Quick Stats - Responsive */}
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h6" sx={{ 
                        fontWeight: 700, 
                        color: '#0f172a',
                        fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem', lg: '1.3rem' }
                      }}>
                        156
                      </Typography>
                      <Typography variant="caption" sx={{ 
                        color: alpha('#1e293b', 0.6),
                        fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.7rem' }
                      }}>
                        Bookings
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h6" sx={{ 
                        fontWeight: 700, 
                        color: '#0f172a',
                        fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem', lg: '1.3rem' }
                      }}>
                        4.8
                      </Typography>
                      <Typography variant="caption" sx={{ 
                        color: alpha('#1e293b', 0.6),
                        fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.7rem' }
                      }}>
                        Rating
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Paper>

              {/* Stats Cards - Responsive Grid */}
              <Grid container spacing={{ xs: 1.5, sm: 2}}>
                {statsData.map((stat, index) => (
                  <Grid item xs={6} key={index}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: { xs: 1.5, sm: 1.8, md: 2 },
                        borderRadius: { xs: 2, sm: 2.5, md: 3 },
                        bgcolor: 'white',
                        border: '1px solid',
                        borderColor: alpha('#e2e8f0', 0.8),
                        display: 'flex',
                        alignItems: 'center',
                        gap: { xs: 1, sm: 1.2, md: 1.5 },
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: `0 8px 20px ${alpha(stat.color, 0.1)}`,
                          borderColor: alpha(stat.color, 0.3)
                        }
                      }}
                    >
                      <Box sx={{ 
                        bgcolor: alpha(stat.color, 0.1), 
                        p: { xs: 0.8, sm: 0.9, md: 1 }, 
                        borderRadius: { xs: 1.5, sm: 1.8, md: 2 },
                        display: 'flex'
                      }}>
                        {React.cloneElement(stat.icon, { 
                          sx: { 
                            color: stat.color, 
                            fontSize: { xs: 18, sm: 20, md: 22 } 
                          } 
                        })}
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="caption" sx={{ 
                          color: alpha('#1e293b', 0.6), 
                          fontSize: { xs: '0.55rem', sm: '0.6rem', md: '0.65rem' },
                          display: 'block',
                          whiteSpace: 'nowrap'
                        }}>
                          {stat.label}
                        </Typography>
                        <Typography variant="h6" sx={{ 
                          fontWeight: 700, 
                          color: '#0f172a', 
                          fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }
                        }}>
                          {stat.value}
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Stack>
          </Grid>

          {/* Right Column - Profile Forms - Responsive */}
          <Grid item xs={12} md={12} lg={12}>
            <Box spacing={{ xs: 2, sm: 2.5, md: 3 }}>
              {/* Personal Information */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 2.5, md: 3 },
                  borderRadius: { xs: 3, sm: 3.5, md: 4 },
                  bgcolor: 'white',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
                }}
              >
                <Typography variant="h6" sx={{ 
                  fontWeight: 700, 
                  color: '#0f172a', 
                  mb: { xs: 2, sm: 2.5, md: 3 },
                  fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem', lg: '1.2rem' }
                }}>
                  Personal Information
                </Typography>

                <Grid container spacing={{ xs: 2, sm: 2.5 }}>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label="First Name"
                      name="firstName"
                      value={profile.firstName}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Last Name"
                      name="lastName"
                      value={profile.lastName}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Bio"
                      name="bio"
                      value={profile.bio}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      multiline
                      rows={isMobile ? 2 : 3}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                </Grid>
              </Paper>

              {/* Contact Information */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 2.5, md: 3 },
                  borderRadius: { xs: 3, sm: 3.5, md: 4 },
                  bgcolor: 'white',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
                }}
              >
                <Typography variant="h6" sx={{ 
                  fontWeight: 700, 
                  color: '#0f172a', 
                  mb: { xs: 2, sm: 2.5, md: 3 },
                  fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem', lg: '1.2rem' }
                }}>
                  Contact Information
                </Typography>

                <Grid container spacing={{ xs: 2, sm: 2.5 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      name="email"
                      value={profile.email}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <EmailIcon sx={{ 
                          color: alpha('#1e293b', 0.5), 
                          mr: 1, 
                          fontSize: { xs: 16, sm: 18, md: 20 } 
                        }} />,
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      name="phone"
                      value={profile.phone}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <PhoneIcon sx={{ 
                          color: alpha('#1e293b', 0.5), 
                          mr: 1, 
                          fontSize: { xs: 16, sm: 18, md: 20 } 
                        }} />,
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Location"
                      name="location"
                      value={profile.location}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <LocationIcon sx={{ 
                          color: alpha('#1e293b', 0.5), 
                          mr: 1, 
                          fontSize: { xs: 16, sm: 18, md: 20 } 
                        }} />,
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                </Grid>
              </Paper>

              {/* Professional Information */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 2.5, md: 3 },
                  borderRadius: { xs: 3, sm: 3.5, md: 4 },
                  bgcolor: 'white',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
                }}
              >
                <Typography variant="h6" sx={{ 
                  fontWeight: 700, 
                  color: '#0f172a', 
                  mb: { xs: 2, sm: 2.5, md: 3 },
                  fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem', lg: '1.2rem' }
                }}>
                  Professional Information
                </Typography>

                <Grid container spacing={{ xs: 2, sm: 2.5 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Occupation"
                      name="occupation"
                      value={profile.occupation}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <WorkIcon sx={{ 
                          color: alpha('#1e293b', 0.5), 
                          mr: 1, 
                          fontSize: { xs: 16, sm: 18, md: 20 } 
                        }} />,
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Company"
                      name="company"
                      value={profile.company}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Website"
                      name="website"
                      value={profile.website}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <LanguageIcon sx={{ 
                          color: alpha('#1e293b', 0.5), 
                          mr: 1, 
                          fontSize: { xs: 16, sm: 18, md: 20 } 
                        }} />,
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl 
                      fullWidth 
                      disabled={!editMode} 
                      size={isMobile ? 'small' : 'medium'}
                    >
                      <InputLabel sx={{ 
                        fontSize: { xs: '0.8rem', sm: '0.875rem' },
                        borderRadius: 2 
                      }}>
                        Language
                      </InputLabel>
                      <Select
                        name="language"
                        value={profile.language}
                        onChange={handleInputChange}
                        label="Language"
                        sx={{ 
                          borderRadius: { xs: 1.5, sm: 2 }, 
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }}
                      >
                        <MenuItem value="English">English</MenuItem>
                        <MenuItem value="Hindi">Hindi</MenuItem>
                        <MenuItem value="Spanish">Spanish</MenuItem>
                        <MenuItem value="French">French</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
              </Paper>

              {/* Social Links - Responsive */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 2.5, md: 3 },
                  borderRadius: { xs: 3, sm: 3.5, md: 4 },
                  bgcolor: 'white',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
                }}
              >
                <Typography variant="h6" sx={{ 
                  fontWeight: 700, 
                  color: '#0f172a', 
                  mb: { xs: 2, sm: 2.5, md: 3 },
                  fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem', lg: '1.2rem' }
                }}>
                  Social Profiles
                </Typography>

                <Grid container spacing={{ xs: 2, sm: 2.5 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Facebook"
                      name="facebook"
                      value={profile.facebook}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <FacebookIcon sx={{ 
                          color: '#1877f2', 
                          mr: 1, 
                          fontSize: { xs: 16, sm: 18, md: 20 } 
                        }} />,
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Twitter"
                      name="twitter"
                      value={profile.twitter}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <TwitterIcon sx={{ 
                          color: '#1da1f2', 
                          mr: 1, 
                          fontSize: { xs: 16, sm: 18, md: 20 } 
                        }} />,
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Instagram"
                      name="instagram"
                      value={profile.instagram}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <InstagramIcon sx={{ 
                          color: '#e4405f', 
                          mr: 1, 
                          fontSize: { xs: 16, sm: 18, md: 20 } 
                        }} />,
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="LinkedIn"
                      name="linkedin"
                      value={profile.linkedin}
                      onChange={handleInputChange}
                      disabled={!editMode}
                      size={isMobile ? 'small' : 'medium'}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <LinkedInIcon sx={{ 
                          color: '#0a66c2', 
                          mr: 1, 
                          fontSize: { xs: 16, sm: 18, md: 20 } 
                        }} />,
                        sx: { 
                          borderRadius: { xs: 1.5, sm: 2 },
                          bgcolor: editMode ? 'white' : alpha('#f8fafc', 0.8),
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }
                      }}
                      InputLabelProps={{
                        sx: { fontSize: { xs: '0.8rem', sm: '0.875rem' } }
                      }}
                    />
                  </Grid>
                </Grid>
              </Paper>

              {/* Notification Settings - Responsive */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 2.5, md: 3 },
                  borderRadius: { xs: 3, sm: 3.5, md: 4 },
                  bgcolor: 'white',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
                }}
              >
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: { xs: 0.8, sm: 1 }, 
                  mb: { xs: 2, sm: 2.5, md: 3 } 
                }}>
                  <NotificationsIcon sx={{ 
                    color: '#4361ee', 
                    fontSize: { xs: 20, sm: 22, md: 24 } 
                  }} />
                  <Typography variant="h6" sx={{ 
                    fontWeight: 700, 
                    color: '#0f172a',
                    fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem', lg: '1.2rem' }
                  }}>
                    Notification Preferences
                  </Typography>
                </Box>

                <Grid container spacing={{ xs: 1.5, sm: 2 }}>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={profile.notifications.email}
                          onChange={handleSwitchChange('notifications', 'email')}
                          disabled={!editMode}
                          color="primary"
                          size={isMobile ? 'small' : 'medium'}
                        />
                      }
                      label={
                        <Box sx={{ ml: { xs: 0.5, sm: 1 } }}>
                          <Typography variant="body2" sx={{ 
                            fontWeight: 600, 
                            color: '#0f172a',
                            fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' }
                          }}>
                            Email Notifications
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: alpha('#1e293b', 0.6),
                            fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.7rem' },
                            display: { xs: 'none', sm: 'block' }
                          }}>
                            Receive updates via email
                          </Typography>
                        </Box>
                      }
                      sx={{ 
                        m: 0, 
                        width: '100%',
                        alignItems: 'flex-start'
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={profile.notifications.push}
                          onChange={handleSwitchChange('notifications', 'push')}
                          disabled={!editMode}
                          color="primary"
                          size={isMobile ? 'small' : 'medium'}
                        />
                      }
                      label={
                        <Box sx={{ ml: { xs: 0.5, sm: 1 } }}>
                          <Typography variant="body2" sx={{ 
                            fontWeight: 600, 
                            color: '#0f172a',
                            fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' }
                          }}>
                            Push Notifications
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: alpha('#1e293b', 0.6),
                            fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.7rem' },
                            display: { xs: 'none', sm: 'block' }
                          }}>
                            Receive push notifications
                          </Typography>
                        </Box>
                      }
                      sx={{ 
                        m: 0, 
                        width: '100%',
                        alignItems: 'flex-start'
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={profile.notifications.sms}
                          onChange={handleSwitchChange('notifications', 'sms')}
                          disabled={!editMode}
                          color="primary"
                          size={isMobile ? 'small' : 'medium'}
                        />
                      }
                      label={
                        <Box sx={{ ml: { xs: 0.5, sm: 1 } }}>
                          <Typography variant="body2" sx={{ 
                            fontWeight: 600, 
                            color: '#0f172a',
                            fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' }
                          }}>
                            SMS Notifications
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: alpha('#1e293b', 0.6),
                            fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.7rem' },
                            display: { xs: 'none', sm: 'block' }
                          }}>
                            Receive text messages
                          </Typography>
                        </Box>
                      }
                      sx={{ 
                        m: 0, 
                        width: '100%',
                        alignItems: 'flex-start'
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={profile.notifications.marketing}
                          onChange={handleSwitchChange('notifications', 'marketing')}
                          disabled={!editMode}
                          color="primary"
                          size={isMobile ? 'small' : 'medium'}
                        />
                      }
                      label={
                        <Box sx={{ ml: { xs: 0.5, sm: 1 } }}>
                          <Typography variant="body2" sx={{ 
                            fontWeight: 600, 
                            color: '#0f172a',
                            fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' }
                          }}>
                            Marketing Updates
                          </Typography>
                          <Typography variant="caption" sx={{ 
                            color: alpha('#1e293b', 0.6),
                            fontSize: { xs: '0.6rem', sm: '0.65rem', md: '0.7rem' },
                            display: { xs: 'none', sm: 'block' }
                          }}>
                            Receive promotional offers
                          </Typography>
                        </Box>
                      }
                      sx={{ 
                        m: 0, 
                        width: '100%',
                        alignItems: 'flex-start'
                      }}
                    />
                  </Grid>
                </Grid>
              </Paper>

              {/* Privacy Settings */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 2.5, md: 3 },
                  borderRadius: { xs: 3, sm: 3.5, md: 4 },
                  bgcolor: 'white',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
                }}
              >
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: { xs: 0.8, sm: 1 }, 
                  mb: { xs: 2, sm: 2.5, md: 3 } 
                }}>
                  <SecurityIcon sx={{ 
                    color: '#f72585', 
                    fontSize: { xs: 20, sm: 22, md: 24 } 
                  }} />
                  <Typography variant="h6" sx={{ 
                    fontWeight: 700, 
                    color: '#0f172a',
                    fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem', lg: '1.2rem' }
                  }}>
                    Privacy Settings
                  </Typography>
                </Box>

                <Grid container spacing={{ xs: 2, sm: 2.5 }}>
                  <Grid item xs={12}>
                    <FormControl 
                      fullWidth 
                      disabled={!editMode} 
                      size={isMobile ? 'small' : 'medium'}
                    >
                      <InputLabel sx={{ 
                        fontSize: { xs: '0.8rem', sm: '0.875rem' },
                        borderRadius: 2 
                      }}>
                        Profile Visibility
                      </InputLabel>
                      <Select
                        name="privacy.profileVisibility"
                        value={profile.privacy.profileVisibility}
                        onChange={(e) => setProfile(prev => ({
                          ...prev,
                          privacy: { ...prev.privacy, profileVisibility: e.target.value }
                        }))}
                        label="Profile Visibility"
                        sx={{ 
                          borderRadius: { xs: 1.5, sm: 2 },
                          fontSize: { xs: '0.8rem', sm: '0.875rem' }
                        }}
                      >
                        <MenuItem value="public">Public - Everyone can view</MenuItem>
                        <MenuItem value="private">Private - Only me</MenuItem>
                        <MenuItem value="contacts">Contacts - Only my contacts</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={profile.privacy.showEmail}
                          onChange={handleSwitchChange('privacy', 'showEmail')}
                          disabled={!editMode}
                          size={isMobile ? 'small' : 'medium'}
                        />
                      }
                      label={
                        <Typography sx={{ 
                          fontSize: { xs: '0.8rem', sm: '0.875rem' },
                          ml: { xs: 0.5, sm: 1 }
                        }}>
                          Show Email Address
                        </Typography>
                      }
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={profile.privacy.showPhone}
                          onChange={handleSwitchChange('privacy', 'showPhone')}
                          disabled={!editMode}
                          size={isMobile ? 'small' : 'medium'}
                        />
                      }
                      label={
                        <Typography sx={{ 
                          fontSize: { xs: '0.8rem', sm: '0.875rem' },
                          ml: { xs: 0.5, sm: 1 }
                        }}>
                          Show Phone Number
                        </Typography>
                      }
                    />
                  </Grid>
                </Grid>
              </Paper>

              {/* Account Security */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 2.5, md: 3 },
                  borderRadius: { xs: 3, sm: 3.5, md: 4 },
                  bgcolor: 'white',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
                }}
              >
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: { xs: 0.8, sm: 1 }, 
                  mb: { xs: 2, sm: 2.5, md: 3 } 
                }}>
                  <VpnKeyIcon sx={{ 
                    color: '#10b981', 
                    fontSize: { xs: 20, sm: 22, md: 24 } 
                  }} />
                  <Typography variant="h6" sx={{ 
                    fontWeight: 700, 
                    color: '#0f172a',
                    fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem', lg: '1.2rem' }
                  }}>
                    Account Security
                  </Typography>
                </Box>

                <Grid container spacing={{ xs: 1.5, sm: 2 }}>
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      startIcon={<VpnKeyIcon />}
                      fullWidth
                      size={isMobile ? 'small' : 'medium'}
                      sx={{
                        borderRadius: { xs: 1.5, sm: 2 },
                        textTransform: 'none',
                        borderColor: '#e2e8f0',
                        color: '#475569',
                        justifyContent: 'flex-start',
                        py: { xs: 1, sm: 1.2, md: 1.5 },
                        fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' },
                        '&:hover': {
                          borderColor: '#4361ee',
                          bgcolor: alpha('#4361ee', 0.04),
                          color: '#4361ee'
                        }
                      }}
                    >
                      Change Password
                    </Button>
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      startIcon={<SecurityIcon />}
                      fullWidth
                      size={isMobile ? 'small' : 'medium'}
                      sx={{
                        borderRadius: { xs: 1.5, sm: 2 },
                        textTransform: 'none',
                        borderColor: '#e2e8f0',
                        color: '#475569',
                        justifyContent: 'flex-start',
                        py: { xs: 1, sm: 1.2, md: 1.5 },
                        fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' },
                        '&:hover': {
                          borderColor: '#f72585',
                          bgcolor: alpha('#f72585', 0.04),
                          color: '#f72585'
                        }
                      }}
                    >
                      Enable Two-Factor Authentication
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </Box>
          </Grid>
        </Grid>

        {/* Success Snackbar - Responsive */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ 
            vertical: 'bottom', 
            horizontal: isMobile ? 'center' : 'right' 
          }}
          sx={{
            bottom: { xs: 16, sm: 24 },
            left: { xs: 16, sm: 'auto' },
            right: { xs: 16, sm: 24 }
          }}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            sx={{ 
              borderRadius: { xs: 1.5, sm: 2 }, 
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              width: '100%',
              fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.875rem' }
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default Profile;