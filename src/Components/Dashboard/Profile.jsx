import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Avatar,
  Grid,
  TextField,
  Button,
  Divider,
  Chip,
  alpha
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Edit as EditIcon,
  Verified as VerifiedIcon
} from '@mui/icons-material';

const Profile = () => {
  return (
    <Box>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 800,
          color: '#0f172a',
          mb: 3,
          fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
        }}
      >
        My Profile
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{xs:12,md:4}}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 4,
              bgcolor: 'white',
              border: '1px solid #e2e8f0',
              textAlign: 'center',
              position: 'relative'
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
              }}
            >
              <Chip
                icon={<VerifiedIcon />}
                label="Verified"
                size="small"
                sx={{
                  bgcolor: alpha('#10b981', 0.1),
                  color: '#10b981',
                  fontWeight: 600
                }}
              />
            </Box>

            <Avatar
              sx={{
                width: 120,
                height: 120,
                mx: 'auto',
                mb: 2,
                bgcolor: '#4361ee',
                fontSize: '3rem',
                border: '4px solid',
                borderColor: alpha('#4361ee', 0.2)
              }}
            >
              JA
            </Avatar>

            <Typography variant="h5" sx={{ fontWeight: 700, color: '#0f172a', mb: 0.5 }}>
              John Anderson
            </Typography>

            <Typography variant="body2" sx={{ color: alpha('#1e293b', 0.6), mb: 2 }}>
              Premium Member since 2024
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ textAlign: 'left' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <EmailIcon sx={{ color: '#4361ee', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: '#1e293b' }}>
                  john.anderson@email.com
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <PhoneIcon sx={{ color: '#4361ee', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: '#1e293b' }}>
                  +1 234 567 8900
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <LocationIcon sx={{ color: '#4361ee', fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: '#1e293b' }}>
                  New York, USA
                </Typography>
              </Box>
            </Box>

            <Button
              fullWidth
              variant="contained"
              startIcon={<EditIcon />}
              sx={{
                mt: 3,
                borderRadius: 3,
                textTransform: 'none',
                bgcolor: '#4361ee',
                py: 1.5,
                '&:hover': {
                  bgcolor: '#3651d4'
                }
              }}
            >
              Edit Profile
            </Button>
          </Paper>
        </Grid>

        <Grid size={{xs:12,md:8}}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 4,
              bgcolor: 'white',
              border: '1px solid #e2e8f0'
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', mb: 3 }}>
              Personal Information
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="First Name"
                  defaultValue="John"
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: '#4361ee',
                      },
                    },
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Last Name"
                  defaultValue="Anderson"
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: '#4361ee',
                      },
                    },
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email Address"
                  defaultValue="john.anderson@email.com"
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: '#4361ee',
                      },
                    },
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  defaultValue="+1 234 567 8900"
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: '#4361ee',
                      },
                    },
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Location"
                  defaultValue="New York, USA"
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: '#4361ee',
                      },
                    },
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Bio"
                  multiline
                  rows={4}
                  defaultValue="Experienced professional with expertise in various home services. Always committed to providing the best service to customers."
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: '#4361ee',
                      },
                    },
                  }}
                />
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
              <Button
                variant="outlined"
                sx={{
                  borderRadius: 3,
                  textTransform: 'none',
                  borderColor: '#e2e8f0',
                  color: '#475569',
                  px: 4,
                  '&:hover': {
                    borderColor: '#4361ee',
                    bgcolor: alpha('#4361ee', 0.04),
                    color: '#4361ee'
                  }
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                sx={{
                  borderRadius: 3,
                  textTransform: 'none',
                  bgcolor: '#4361ee',
                  px: 4,
                  '&:hover': {
                    bgcolor: '#3651d4'
                  }
                }}
              >
                Save Changes
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;