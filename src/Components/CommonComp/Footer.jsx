import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Link,
  Divider,
  IconButton,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  YouTube,
  Apple,
  Android,
} from '@mui/icons-material';
import logo from '../../assets/logo.webp'

const Footer = ({ 
  generalsetting = {}, 
  service = [], 
  appdownload = {} 
}) => {
  const services = [
    'AC Installation',
    'Advance Cleaning',
    'Electrical Repair',
    'Plumbing Services',
    'Painting Work',
    'Carpentry',
    'Appliance Repair',
    'Home Renovation',
    'Pest Control',
    'Gardening',
  ];

  const quickLinks = [
    { name: 'About Us', to: '/about-us' },
    { name: 'Contact Us', to: '/contact-us' },
    { name: 'Privacy Policy', to: '/privacy-policy' },
    { name: 'Terms and Condition', to: '/terms-conditions' },
    { name: 'Help and Support', to: '/help-support' },
    { name: 'Refund and Cancellation Policy', to: '/refund-cancellation-policy' },
  ];

  // Regular anchor tags for now, you can replace with RouterLink when in Router context
  const renderLink = (link) => {
    return (
      <Link
        key={link.name}
        href={link.to}
        sx={{
          display: 'flex',
          alignItems: 'center',
          color: '#b0b0b0',
          textDecoration: 'none',
          fontSize: '0.95rem',
          fontWeight: 400,
          '&:hover': {
            color: '#ffffff',
            transform: 'translateX(4px)',
            transition: 'all 0.3s ease',
          },
          '&::before': {
            content: '"›"',
            marginRight: '8px',
            color: '#147FE7',
            fontWeight: 'bold',
            fontSize: '1.2rem',
          }
        }}
      >
        {link.name}
      </Link>
    );
  };

  return (
    <Box
      component="footer"
      sx={{
        py: { xs: 4, md: 6 },
        backgroundColor: '#1a1a1a',
        color: '#ffffff',
        mt: 'auto', // Pushes footer to bottom if using flex layout
      }}
    >
      <Container maxWidth="xl">
        {/* Main Footer Content */}
        <Grid container spacing={4}>
          {/* Why Choose Handyman Column */}
          <Grid  size={{ xs: 12, md: 2 ,lg:2 }}>
           <img 
                            src={logo}
                           alt="logo" 
                           style={{ 
                             width: '100%', 
                             height: 'auto',
                             maxHeight: 50 ,
                                         objectFit: 'contain'
           
                           }}
                         />
            
          </Grid>
          <Grid  size={{ xs: 12, md: 3 ,lg:3 }}>
            <Typography
              variant="h6"
              sx={{
                color: '#ffffff',
                fontWeight: 700,
                mb: 3,
                fontSize: '1.1rem',
                textTransform: 'uppercase',
              }}
            >
              Why Choose Handyman
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {quickLinks.map(renderLink)}
            </Box>
          </Grid>

          {/* Handyman Services Column */}
          <Grid size={{ xs: 12, md: 3 ,lg:3 }}>
            <Typography
              variant="h6"
              sx={{
                color: '#ffffff',
                fontWeight: 700,
                mb: 3,
                fontSize: '1.1rem',
                textTransform: 'uppercase',
              }}
            >
              Handyman Services
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              {services.slice(0, 8).map((serviceName, index) => (
                <Link
                  key={index}
                  href={`/services/${serviceName.toLowerCase().replace(/\s+/g, '-')}`}
                  sx={{
                    color: '#b0b0b0',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 400,
                    '&:hover': {
                      color: '#ffffff',
                    },
                  }}
                >
                  {serviceName}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* App Download Column */}
          <Grid size={{ xs: 12, md: 6 ,lg:4 }}>
            <Typography
              variant="h6"
              sx={{
                color: '#ffffff',
                fontWeight: 700,
                mb: 3,
                fontSize: '1.1rem',
                textTransform: 'uppercase',
              }}
            >
              Download Application From
            </Typography>
            
            <Typography
              variant="body2"
              sx={{
                color: '#b0b0b0',
                mb: 4,
                fontSize: '0.9rem',
                lineHeight: 1.6,
                maxWidth: '400px',
              }}
            >
              You will only receive emails related to the Black November promotions, we won't spam you
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3, mb: 4 }}>
              {/* Google Play Button */}
              <Button
                component="a"
                href={appdownload.playstore_url || '#'}
                target="_blank"
                variant="outlined"
                startIcon={<Android />}
                sx={{
                  backgroundColor: 'transparent',
                  border: '2px solid #ffffff',
                  color: '#ffffff',
                  borderRadius: '8px',
                  px: 3,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  width: { xs: '100%', sm: '180px' },
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: '#147FE7',
                  },
                }}
              >
                <Box sx={{ fontSize: '0.7rem', fontWeight: 400 }}>GET IT ON</Box>
                <Box sx={{ fontSize: '1.1rem', fontWeight: 700 }}>Google Play</Box>
              </Button>

              {/* App Store Button */}
              <Button
                component="a"
                href={appdownload.appstore_url || '#'}
                target="_blank"
                variant="outlined"
                startIcon={<Apple />}
                sx={{
                  backgroundColor: 'transparent',
                  border: '2px solid #ffffff',
                  color: '#ffffff',
                  borderRadius: '8px',
                  px: 3,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  width: { xs: '100%', sm: '180px' },
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: '#147FE7',
                  },
                }}
              >
                <Box sx={{ fontSize: '0.7rem', fontWeight: 400 }}>Download on the</Box>
                <Box sx={{ fontSize: '1.1rem', fontWeight: 700 }}>App Store</Box>
              </Button>
            </Box>

            {/* Social Media Section */}
            <Box sx={{ mt: 4 }}>
              <Typography
                variant="h6"
                sx={{
                  color: '#ffffff',
                  fontWeight: 700,
                  mb: 3,
                  fontSize: '1.1rem',
                  textTransform: 'uppercase',
                }}
              >
                We are available on
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <IconButton
                  component="a"
                  href={generalsetting.facebook_url || '#'}
                  target="_blank"
                  sx={{
                    backgroundColor: '#1877F2',
                    color: 'white',
                    '&:hover': { backgroundColor: '#166FE5' },
                  }}
                >
                  <Facebook />
                </IconButton>
                <IconButton
                  component="a"
                  href={generalsetting.twitter_url || '#'}
                  target="_blank"
                  sx={{
                    backgroundColor: '#1DA1F2',
                    color: 'white',
                    '&:hover': { backgroundColor: '#1A91DA' },
                  }}
                >
                  <Twitter />
                </IconButton>
                <IconButton
                  component="a"
                  href={generalsetting.instagram_url || '#'}
                  target="_blank"
                  sx={{
                    background: 'linear-gradient(45deg, #405DE6, #5851DB, #833AB4, #C13584, #E1306C, #FD1D1D)',
                    color: 'white',
                    '&:hover': { opacity: 0.9 },
                  }}
                >
                  <Instagram />
                </IconButton>
                <IconButton
                  component="a"
                  href={generalsetting.youtube_url || '#'}
                  target="_blank"
                  sx={{
                    backgroundColor: '#FF0000',
                    color: 'white',
                    '&:hover': { backgroundColor: '#E60000' },
                  }}
                >
                  <YouTube />
                </IconButton>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: '#333333', my: 4 }} />

        {/* Contact Information and Copyright */}
        <Grid container spacing={3} alignItems="center">
          {/* Contact Information */}
          <Grid item xs={12} md={8}>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', sm: 'row' }, 
              gap: { xs: 2, sm: 4 },
              alignItems: { xs: 'flex-start', sm: 'center' }
            }}>
              {generalsetting.inquriy_email && (
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#b0b0b0',
                      fontWeight: 600,
                      mb: 0.5,
                      fontSize: '0.85rem',
                      textTransform: 'uppercase',
                    }}
                  >
                    Inquiry Email:
                  </Typography>
                  <Link
                    href={`mailto:${generalsetting.inquriy_email}`}
                    sx={{
                      color: '#ffffff',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      '&:hover': {
                        color: '#147FE7',
                      },
                    }}
                  >
                    {generalsetting.inquriy_email}
                  </Link>
                </Box>
              )}

              {generalsetting.helpline_number && (
                <>
                  <Divider 
                    orientation="vertical" 
                    flexItem 
                    sx={{ 
                      borderColor: '#333333',
                      height: '30px',
                      display: { xs: 'none', sm: 'block' }
                    }} 
                  />
                  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#b0b0b0',
                        fontWeight: 600,
                        mb: 0.5,
                        fontSize: '0.85rem',
                        textTransform: 'uppercase',
                      }}
                    >
                      Helpline Number
                    </Typography>
                    <Typography
                      sx={{
                        color: '#ffffff',
                        fontSize: '0.95rem',
                        fontWeight: 600,
                      }}
                    >
                      {generalsetting.helpline_number}
                    </Typography>
                  </Box>
                </>
              )}
            </Box>
          </Grid>

          {/* Copyright */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="body2"
              sx={{
                color: '#b0b0b0',
                fontSize: '0.85rem',
                textAlign: { xs: 'left', md: 'right' },
                fontWeight: 400,
              }}
            >
              {generalsetting.site_copyright || 'Copyright 2024 © Call Now Us All Rights Reserved.'}
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;