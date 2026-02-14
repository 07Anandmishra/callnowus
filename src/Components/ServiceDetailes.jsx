import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Chip,
  Rating,
  Grid,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Divider,
  Stack,
  Paper,
  Avatar,
  Badge,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  Phone,
  Share,
  CalendarToday,
  LocationOn,
  Star,
  StarBorder,
  FavoriteBorder,
  Favorite,
  ArrowBack,
  PhotoLibrary,
  AccessTime,
  WhatsApp,
  Facebook,
  Twitter,
  Instagram,
  CheckCircle,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

// Styled Components
const ServiceImage = styled(CardMedia)(({ theme }) => ({
  height: 400,
  borderRadius: '16px',
  [theme.breakpoints.down('md')]: {
    height: 300,
  },
}));

const PriceTag = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  backgroundColor: '#ff6b3510',
  padding: '6px 12px',
  borderRadius: '6px',
  border: '1px solid #ff6b35',
  marginBottom: '16px',
}));

const ActionButton = styled(Button)(({ theme }) => ({
  borderRadius: '8px',
  textTransform: 'none',
  fontWeight: 700,
  fontSize: '0.9rem',
  padding: '10px 24px',
  transition: 'all 0.3s ease',
  flex: 1,
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.85rem',
    padding: '8px 16px',
  },
}));

const ProviderCard = styled(Card)(({ theme }) => ({
  borderRadius: '12px',
  border: '2px solid #00a859',
  backgroundColor: '#f0f9f0',
  padding: theme.spacing(2),
  marginTop: theme.spacing(3),
}));

// Main Component
const ACInstallationService = () => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  const serviceData = {
    title: 'AC Installation Advance Cleaning',
    discountedPrice: '490',
    originalPrice: '5500',
    category: 'AC Repair - AC Installation',
    rating: 5,
    description: 'test',
    provider: {
      name: 'Manajan Electronics',
      reviews: 5,
      location: 'Delhi',
    },
    duration: 'This service may take 02:00 Hour',
    imageUrl: 'https://images.unsplash.com/photo-1581822261290-991b38693d1b?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1581822261290-991b38693d1b',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64',
    ],
    relatedServices: [
      { name: 'AC Repair Service', price: '₹350' },
      { name: 'AC Servicing', price: '₹600' },
      { name: 'AC Gas Filling', price: '₹1200' },
    ],
  };

  const handleShowNumber = () => {
    setSnackbarMessage('Phone number: 9876543210');
    setSnackbarOpen(true);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setSnackbarMessage('Link copied to clipboard!');
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleSnackbarClose} severity="success" sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {/* Back Button */}
      <Button
        startIcon={<ArrowBack />}
        sx={{
          mb: 3,
          color: '#666',
          textTransform: 'none',
          fontWeight: 600,
        }}
      >
        Back to Services
      </Button>

      <Grid container spacing={4}>
        {/* Left Column - Image */}
        <Grid item xs={12} md={6}>
          <Box sx={{ position: 'relative' }}>
            <ServiceImage
              image={serviceData.imageUrl}
              alt={serviceData.title}
            />
            <IconButton
              onClick={() => setIsLiked(!isLiked)}
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
                backgroundColor: 'white',
                '&:hover': { backgroundColor: '#f5f5f5' },
              }}
            >
              {isLiked ? (
                <Favorite sx={{ color: '#ff4757' }} />
              ) : (
                <FavoriteBorder sx={{ color: '#666' }} />
              )}
            </IconButton>
            
            {/* Gallery Indicator */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 16,
                left: 16,
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                color: 'white',
                padding: '6px 12px',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <PhotoLibrary sx={{ fontSize: '1rem' }} />
              <Typography variant="caption" fontWeight={600}>
                Gallery ({serviceData.gallery.length})
              </Typography>
            </Box>
          </Box>

          {/* Related Service Card */}
          <Paper
            sx={{
              mt: 4,
              p: 3,
              borderRadius: '12px',
              border: '1px solid #e0e0e0',
              backgroundColor: '#fafafa',
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: '#1a1a1a',
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              📋 Related Service
            </Typography>
            <Stack spacing={2}>
              {serviceData.relatedServices.map((service, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    p: 2,
                    borderRadius: '8px',
                    backgroundColor: 'white',
                    border: '1px solid #e0e0e0',
                  }}
                >
                  <Typography variant="body1" fontWeight={600}>
                    {service.name}
                  </Typography>
                  <Typography
                    variant="body1"
                    fontWeight={700}
                    color="#ff6b35"
                  >
                    {service.price}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Grid>

        {/* Right Column - Content */}
        <Grid item xs={12} md={6}>
          {/* Service Title and Price */}
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: '#1a1a1a',
                mb: 2,
                fontSize: { xs: '1.75rem', md: '2.25rem' },
              }}
            >
              # {serviceData.title}
            </Typography>

            <PriceTag>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: '#ff6b35',
                }}
              >
                📌 {serviceData.discountedPrice}
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  color: '#666',
                  textDecoration: 'line-through',
                }}
              >
                {serviceData.originalPrice}
              </Typography>
            </PriceTag>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Chip
                label={serviceData.category}
                size="medium"
                sx={{
                  backgroundColor: '#f0f0f0',
                  color: '#666',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                }}
              />
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 800,
                    color: '#ffb400',
                  }}
                >
                  ❶
                </Typography>
                <Rating
                  value={serviceData.rating}
                  readOnly
                  size="medium"
                  emptyIcon={<StarBorder sx={{ color: '#ddd' }} />}
                  icon={<Star sx={{ color: '#ffb400' }} />}
                />
                <Typography variant="body1" fontWeight={700} color="#1a1a1a">
                  {serviceData.rating} Rating
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Action Buttons */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ mb: 4 }}
          >
            <ActionButton
              variant="contained"
              startIcon={<Phone />}
              onClick={handleShowNumber}
              sx={{
                backgroundColor: '#00a859',
                boxShadow: '0 4px 12px rgba(0, 168, 89, 0.3)',
                '&:hover': {
                  backgroundColor: '#008f4c',
                  boxShadow: '0 6px 16px rgba(0, 168, 89, 0.4)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Show Number
            </ActionButton>

            <ActionButton
              variant="contained"
              startIcon={<CalendarToday />}
              sx={{
                backgroundColor: '#ff6b35',
                boxShadow: '0 4px 12px rgba(255, 107, 53, 0.3)',
                '&:hover': {
                  backgroundColor: '#e55a2b',
                  boxShadow: '0 6px 16px rgba(255, 107, 53, 0.4)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Book Now
            </ActionButton>

            <ActionButton
              variant="outlined"
              startIcon={<Share />}
              onClick={handleShare}
              sx={{
                borderColor: '#666',
                color: '#666',
                '&:hover': {
                  borderColor: '#ff6b35',
                  color: '#ff6b35',
                  backgroundColor: '#fff',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Share
            </ActionButton>
          </Stack>

          <Divider sx={{ my: 4, borderWidth: 2 }} />

          {/* Description */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: '#1a1a1a',
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              📝 Description
            </Typography>
            <Paper
              sx={{
                p: 3,
                borderRadius: '12px',
                backgroundColor: '#f8f9fa',
                border: '1px solid #e0e0e0',
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  fontWeight: 600,
                  color: '#1a1a1a',
                  fontStyle: 'italic',
                }}
              >
                {serviceData.description}
              </Typography>
            </Paper>
          </Box>

          {/* Gallery Section */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: '#1a1a1a',
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              🖼️ Gallery
            </Typography>
            <Grid container spacing={2}>
              {serviceData.gallery.map((image, index) => (
                <Grid item xs={4} key={index}>
                  <CardMedia
                    component="img"
                    height="100"
                    image={`${image}?auto=format&fit=crop&w=300&q=80`}
                    alt={`Gallery ${index + 1}`}
                    sx={{
                      borderRadius: '8px',
                      objectFit: 'cover',
                      cursor: 'pointer',
                      '&:hover': {
                        opacity: 0.9,
                      },
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Provider Card */}
          <ProviderCard>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: '#00a859',
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              👤 Provider
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Avatar
                sx={{
                  width: 60,
                  height: 60,
                  backgroundColor: '#00a859',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                }}
              >
                ME
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight={800} color="#1a1a1a">
                  {serviceData.provider.name}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                  <Star sx={{ color: '#ffb400', fontSize: '1rem' }} />
                  <Typography variant="body1" fontWeight={700}>
                    {serviceData.provider.reviews} reviews
                  </Typography>
                  <CheckCircle sx={{ color: '#00a859', fontSize: '1rem' }} />
                </Box>
              </Box>
            </Box>

            <Button
              variant="contained"
              fullWidth
              startIcon={<Phone />}
              sx={{
                backgroundColor: '#00a859',
                borderRadius: '8px',
                py: 1.5,
                fontWeight: 800,
                textTransform: 'none',
                fontSize: '1.1rem',
                boxShadow: '0 4px 12px rgba(0, 168, 89, 0.3)',
                '&:hover': {
                  backgroundColor: '#008f4c',
                  boxShadow: '0 6px 16px rgba(0, 168, 89, 0.4)',
                },
              }}
            >
              CONTACT NOW
            </Button>
          </ProviderCard>

          {/* Duration Card */}
          <Paper
            sx={{
              mt: 3,
              p: 3,
              borderRadius: '12px',
              border: '2px solid #0078d4',
              backgroundColor: '#e8f4fd',
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: '#0078d4',
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              ⏱️ Duration
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                color: '#1a1a1a',
                backgroundColor: 'white',
                p: 2,
                borderRadius: '8px',
                border: '1px solid #b8d4f0',
              }}
            >
              {serviceData.duration}
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ACInstallationService;