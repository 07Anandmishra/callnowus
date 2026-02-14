import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Rating,
  IconButton,
  Grid,
  Stack,
  InputBase,
  Paper,
  Breadcrumbs,
  Link,
  useTheme,
  useMediaQuery,
  Divider,
} from '@mui/material';
import {
  Search,
  LocationOn,
  Star,
  StarBorder,
  FavoriteBorder,
  Phone,
  Chat,
  Home,
  Whatshot,
  TrendingUp,
  Share,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';


const HorizontalServiceCard = styled(Card)(({ theme }) => ({
  borderRadius: '12px',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  border: '1px solid #e0e0e0',
  display: 'flex',
  height: '200px',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
    borderColor: '#ff6b35',
  },
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    height: 'auto',
  },
}));

const ServiceImage = styled(Box)(({ theme }) => ({
  width: '250px',
  minWidth: '250px',
  backgroundColor: '#f5f5f5',
  position: 'relative',
  backgroundImage: 'linear-gradient(45deg, #f0f0f0 25%, transparent 25%, transparent 50%, #f0f0f0 50%, #f0f0f0 75%, transparent 75%, transparent)',
  backgroundSize: '20px 20px',
  [theme.breakpoints.down('md')]: {
    width: '100%',
    height: '160px',
    minWidth: 'unset',
  },
}));

const PopularTag = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '12px',
  left: '12px',
  backgroundColor: '#ff6b35',
  color: 'white',
  padding: '4px 12px',
  borderRadius: '4px',
  fontSize: '0.75rem',
  fontWeight: 'bold',
  letterSpacing: '0.5px',
  zIndex: 1,
}));

const RatingChip = styled(Chip)(({ theme }) => ({
  backgroundColor: '#fff',
  color: '#666',
  border: '1px solid #ddd',
  fontWeight: 600,
  fontSize: '0.75rem',
  height: '28px',
  '& .MuiChip-label': {
    paddingLeft: '8px',
    paddingRight: '8px',
  },
}));

// Main Component
const AcRepairServices = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const services = [
    {
      id: 1,
      title: 'City Cool AC Installation',
      category: 'AC installation',
      rating: 0,
      totalRatings: 5,
      isPopular: true,
      image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&auto=format&fit=crop&q=80',
      location: 'Delhi',
      description: 'Professional AC installation with warranty and free service for 1 year.',
    },
    {
      id: 2,
      title: 'AC Installation Advance Cleaning',
      category: 'AC installation',
      rating: 5,
      totalRatings: 5,
      isPopular: true,
      location: 'Mumbai',
      description: 'Advanced cleaning and installation services with 100% satisfaction guarantee.',
    },
    {
      id: 3,
      title: 'Icon',
      category: 'Icon icon',
      rating: 1,
      totalRatings: 2,
      isPopular: false,
      location: 'Bangalore',
      description: 'Professional icon services with quick response time.',
    },
    {
      id: 4,
      title: 'Book Now',
      category: 'Book Now',
      rating: 4,
      totalRatings: 6,
      isPopular: true,
      location: 'Chennai',
      description: 'Instant booking available with same day service.',
    },
  ];

  const popularLocations = [
    { name: 'Ac Repair in Delhi', count: '3/7' },
    { name: 'Ac Repair in Mumbai', count: '5/9' },
    { name: 'Ac Repair in Bangalore', count: '2/5' },
    { name: 'Ac Repair in Chennai', count: '4/6' },
    { name: 'Ac Repair in Kolkata', count: '1/4' },
    { name: 'Ac Repair in Hyderabad', count: '3/5' },
  ];

  return (
    <Box sx={{ bgcolor: '#ffffff', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box sx={{ mb: 4 }}>
          <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2, fontSize: '0.9rem' }}>
            <Link
              underline="hover"
              color="inherit"
              href="/"
              sx={{ display: 'flex', alignItems: 'center', color: '#666' }}
            >
              <Home sx={{ mr: 0.5 }} fontSize="small" />
              Home
            </Link>
            <Typography color="#1a1a1a" fontWeight={500}>Ac Repair</Typography>
          </Breadcrumbs>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: '#1a1a1a',
                  mb: 1,
                  fontSize: { xs: '1.75rem', md: '2rem' },
                }}
              >
                # Ac Repair
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  color: '#666666',
                  fontWeight: 400,
                  fontSize: { xs: '1rem', md: '1.125rem' },
                }}
              >
                Discover professional ac repair services in your area
              </Typography>
            </Box>
            <IconButton sx={{ color: '#666' }}>
              <Share />
            </IconButton>
          </Box>

          <Paper
            component="form"
            sx={{
              p: '2px 4px',
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              maxWidth: '600px',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              border: '1px solid #e0e0e0',
              mb: 4,
            }}
          >
            <IconButton sx={{ p: '10px', color: '#666' }}>
              <Search />
            </IconButton>
            <InputBase
              sx={{ ml: 1, flex: 1, fontSize: '0.95rem' }}
              placeholder="Search for AC repair services..."
              inputProps={{ 'aria-label': 'search ac repair' }}
            />
            <IconButton sx={{ p: '10px', color: '#666' }}>
              <LocationOn />
            </IconButton>
            <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
            <Button
              variant="contained"
              sx={{
                ml: 1,
                mr: 0.5,
                backgroundColor: '#ff6b35',
                color: 'white',
                borderRadius: '6px',
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.9rem',
                px: 3,
                '&:hover': {
                  backgroundColor: '#e55a2b',
                },
              }}
            >
              Search
            </Button>
          </Paper>
        </Box>
        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Whatshot sx={{ color: '#ff6b35', fontSize: '1.5rem' }} />
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              color: '#1a1a1a',
            }}
          >
            Available Services
          </Typography>
        </Box>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={2}>
              {services.map((service) => (
                <HorizontalServiceCard key={service.id}>
                  <ServiceImage>
                    {service.isPopular && <PopularTag>POPULAR</PopularTag>}
                    <img
                      src={service.image}
                      alt={service.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '8px',
                      }}
                    />
                  </ServiceImage>


                  <CardContent sx={{
                    p: 2,
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}>
                    {/* Top Section */}
                    <Box>
                      <Box sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        mb: 1
                      }}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 600,
                            fontSize: '1.25rem',
                            color: '#1a1a1a',
                          }}
                        >
                          {service.title}
                        </Typography>
                        <IconButton size="small">
                          <FavoriteBorder sx={{ color: '#666' }} />
                        </IconButton>
                      </Box>

                      <Typography
                        variant="body2"
                        sx={{
                          color: '#666',
                          mb: 1,
                          fontSize: '0.95rem',
                          lineHeight: 1.5,
                        }}
                      >
                        {service.description}
                      </Typography>
                    </Box>

                    {/* Bottom Section */}
                    <Box>
                      <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        mb: 2,
                        flexWrap: 'wrap'
                      }}>
                        <Chip
                          label={service.category}
                          size="small"
                          sx={{
                            backgroundColor: '#f0f0f0',
                            color: '#666',
                            fontWeight: 500,
                            fontSize: '0.85rem',
                          }}
                        />

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationOn sx={{ color: '#ff6b35', fontSize: '1rem' }} />
                          <Typography variant="body2" color="#666" fontWeight={500}>
                            {service.location}
                          </Typography>
                        </Box>

                        <RatingChip
                          icon={
                            <Rating
                              value={service.rating}
                              readOnly
                              size="small"
                              emptyIcon={<StarBorder sx={{ color: '#ddd', fontSize: '1rem' }} />}
                              icon={<Star sx={{ color: '#ffb400', fontSize: '1rem' }} />}
                            />
                          }
                          label={`(${service.rating}/${service.totalRatings})`}
                        />
                      </Box>

                      <Box sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <Button
                          variant="outlined"
                          startIcon={<Chat />}
                          sx={{
                            borderColor: '#ff6b35',
                            color: '#ff6b35',
                            borderRadius: '8px',
                            textTransform: 'none',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                            px: 2,
                            '&:hover': {
                              borderColor: '#e55a2b',
                              backgroundColor: '#ff6b3510',
                            },
                          }}
                        >
                          Chat Now
                        </Button>

                        <Button
                          variant="contained"
                          startIcon={<Phone />}
                          sx={{
                            backgroundColor: '#ff6b35',
                            color: 'white',
                            borderRadius: '8px',
                            textTransform: 'none',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                            px: 2,
                            '&:hover': {
                              backgroundColor: '#e55a2b',
                            },
                          }}
                        >
                          Book Now
                        </Button>
                      </Box>
                    </Box>
                  </CardContent>
                </HorizontalServiceCard>
              ))}
            </Stack>

            <Box sx={{ textAlign: 'center', mt: 4 }}>
              <Button
                variant="outlined"
                sx={{
                  borderColor: '#ff6b35',
                  color: '#ff6b35',
                  borderRadius: '8px',
                  px: 4,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '1rem',
                  '&:hover': {
                    borderColor: '#e55a2b',
                    backgroundColor: '#ff6b3510',
                  },
                }}
              >
                View More Services
              </Button>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{
              borderRadius: '12px',
              mb: 3,
              border: '1px solid #e0e0e0'
            }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <TrendingUp sx={{ color: '#ff6b35', fontSize: '1.5rem' }} />
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 600,
                      color: '#1a1a1a',
                    }}
                  >
                    Popular Locations
                  </Typography>
                </Box>

                <Stack spacing={2}>
                  {popularLocations.map((location, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        p: 2,
                        borderRadius: '8px',
                        backgroundColor: index === 0 ? '#ff6b3510' : 'transparent',
                        border: index === 0 ? '1px solid #ff6b35' : '1px solid #e0e0e0',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          backgroundColor: '#f5f5f5',
                          borderColor: '#ff6b35',
                        },
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: '0.95rem',
                          fontWeight: 600,
                          color: '#1a1a1a',
                        }}
                      >
                        {location.name}
                      </Typography>
                      <Chip
                        label={location.count}
                        size="small"
                        sx={{
                          backgroundColor: index === 0 ? '#ff6b35' : '#f0f0f0',
                          color: index === 0 ? 'white' : '#666',
                          fontWeight: 600,
                          fontSize: '0.75rem',
                          height: '24px',
                        }}
                      />
                    </Box>
                  ))}
                </Stack>

                <Button
                  fullWidth
                  variant="text"
                  sx={{
                    mt: 3,
                    color: '#ff6b35',
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    '&:hover': {
                      backgroundColor: '#ff6b3510',
                    },
                  }}
                >
                  View All Locations
                </Button>
              </CardContent>
            </Card>

            {/* Windows Activation Banner */}
            <Card
              sx={{
                borderRadius: '12px',
                backgroundColor: '#e8f4fd',
                border: '2px solid #0078d4',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: '#1a1a1a',
                    mb: 1,
                  }}
                >
                  Activate Windows
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#666',
                    mb: 3,
                    fontSize: '0.95rem',
                  }}
                >
                  Go to Settings to activate Windows.
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    backgroundColor: '#0078d4',
                    color: 'white',
                    borderRadius: '8px',
                    textTransform: 'none',
                    fontWeight: 600,
                    py: 1.5,
                    fontSize: '0.95rem',
                    '&:hover': {
                      backgroundColor: '#106ebe',
                    },
                  }}
                >
                  Go to Settings
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ mt: 6, pt: 4, borderTop: '1px solid #e0e0e0' }}>
          <Typography
            variant="body2"
            sx={{
              color: '#666',
              textAlign: 'center',
              lineHeight: 1.6,
              fontSize: '0.95rem',
            }}
          >
            Find the best AC repair services near you. All our service providers are verified,
            rated by real customers, and ready to help with your AC installation, repair,
            and maintenance needs.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default AcRepairServices;