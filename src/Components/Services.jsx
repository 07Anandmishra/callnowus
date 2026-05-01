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
  Skeleton,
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
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axiosInstance from '../utils/axiosConfig';

const HorizontalServiceCard = styled(Card)(({ theme }) => ({
  borderRadius: '12px',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  border: '1px solid #e0e0e0',
  display: 'flex',
  height: '250px',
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
  const { categoryId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [categoryName, setCategoryName] = useState('Services');
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 0 });

  useEffect(() => {
    if (location.state?.categoryName) {
      setCategoryName(location.state.categoryName);
      localStorage.setItem('currentCategoryName', location.state.categoryName);
    } else if (localStorage.getItem('currentCategoryName')) {
      setCategoryName(localStorage.getItem('currentCategoryName'));
    } else {
      fetchCategoryName(categoryId);
    }
    
    fetchSubcategories(categoryId);
  }, [categoryId]);

  const fetchSubcategories = async (id) => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/service-list', {
        params: { category_id: id, per_page: 10 }
      });
      console.log('API Response:', response.data);
      
      // Set services data from response
      setServices(response.data.data || []);
      setPagination(response.data.pagination);
      setPriceRange({
        min: response.data.min || 0,
        max: response.data.max || 0
      });
    } catch (error) {
      console.error('Error fetching services:', error);
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategoryName = async (id) => {
    try {
      const response = await axiosInstance.get(`/category/${id}`);
      if (response.data?.name) {
        setCategoryName(response.data.name);
        localStorage.setItem('currentCategoryName', response.data.name);
      }
    } catch (error) {
      console.error('Error fetching category:', error);
    }
  };

  const popularLocations = [
    { name: 'Ac Repair in Delhi', count: '3/7' },
    { name: 'Ac Repair in Mumbai', count: '5/9' },
    { name: 'Ac Repair in Bangalore', count: '2/5' },
    { name: 'Ac Repair in Chennai', count: '4/6' },
    { name: 'Ac Repair in Kolkata', count: '1/4' },
    { name: 'Ac Repair in Hyderabad', count: '3/5' },
  ];

  // Loading Skeleton Component
  const ServiceSkeleton = () => (
    <HorizontalServiceCard>
      <ServiceImage>
        <Skeleton variant="rectangular" width="100%" height="100%" />
      </ServiceImage>
      <CardContent sx={{ p: 2, flex: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Skeleton variant="text" width="60%" height={32} />
          <Skeleton variant="circular" width={32} height={32} />
        </Box>
        <Skeleton variant="text" width="90%" />
        <Skeleton variant="text" width="80%" />
        <Skeleton variant="text" width="70%" />
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>
          <Skeleton variant="rectangular" width="100px" height={36} />
          <Skeleton variant="rectangular" width="100px" height={36} />
        </Box>
      </CardContent>
    </HorizontalServiceCard>
  );

  return (
    <Box sx={{ bgcolor: '#ffffff', minHeight: '100vh', py: 4 }}>
      <Container >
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
            <Typography color="#1a1a1a" fontWeight={500}>{categoryName}</Typography>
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
                # {categoryName}
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  color: '#666666',
                  fontWeight: 400,
                  fontSize: { xs: '1rem', md: '1.125rem' },
                }}
              >
                Discover professional {categoryName.toLowerCase()} services in your area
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
              placeholder={`Search for ${categoryName.toLowerCase()} services...`}
              inputProps={{ 'aria-label': `search ${categoryName.toLowerCase()}` }}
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

        {priceRange.max > 0 && (
          <Box sx={{ mb: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Price Range:
            </Typography>
            <Chip 
              label={`₹${priceRange.min} - ₹${priceRange.max}`}
              size="small"
              sx={{ backgroundColor: '#f0f0f0' }}
            />
          </Box>
        )}

        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Whatshot sx={{ color: '#ff6b35', fontSize: '1.5rem' }} />
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              color: '#1a1a1a',
            }}
          >
            Available Services ({pagination?.total_items || 0})
          </Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={2}>
              {loading ? (
                // Show skeletons while loading
                <>
                  <ServiceSkeleton />
                  <ServiceSkeleton />
                  <ServiceSkeleton />
                </>
              ) : services.length > 0 ? (
                // Map through services data
                services.map((service) => (
                  <HorizontalServiceCard key={service.id}>
                    <ServiceImage>
                      {service.is_featured === 1 && <PopularTag>POPULAR</PopularTag>}
                      <img
                        src={service.attchments?.[0] || service.provider_image || '/placeholder-image.jpg'}
                        alt={service.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                        onError={(e) => {
                          e.target.src = '/placeholder-image.jpg';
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
                            {service.name}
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
                          {service.description && service.description.split(' ').length > 30
                            ? service.description.split(' ').slice(0, 30).join(' ') + '...'
                            : service.description || `Professional ${service.subcategory_name || service.category_name} service at best price.`}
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
                            label={service.subcategory_name || service.category_name}
                            size="small"
                            sx={{
                              backgroundColor: '#f0f0f0',
                              color: '#666',
                              fontWeight: 500,
                              fontSize: '0.85rem',
                            }}
                          />

                          {service.service_address_mapping?.[0]?.provider_address_mapping?.address && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <LocationOn sx={{ color: '#ff6b35', fontSize: '1rem' }} />
                              <Typography variant="body2" color="#666" fontWeight={500}>
                                {service.service_address_mapping[0].provider_address_mapping.address}
                              </Typography>
                            </Box>
                          )}

                          <RatingChip
                            icon={
                              <Rating
                                value={service.total_rating || 0}
                                readOnly
                                size="small"
                                emptyIcon={<StarBorder sx={{ color: '#ddd', fontSize: '1rem' }} />}
                                icon={<Star sx={{ color: '#ffb400', fontSize: '1rem' }} />}
                              />
                            }
                            label={`(${service.total_rating || 0}/5 • ${service.total_review || 0} reviews)`}
                          />

                          {service.discount && service.discount > 0 && (
                            <Chip
                              label={`${service.discount}% OFF`}
                              size="small"
                              sx={{
                                backgroundColor: '#ff6b3510',
                                color: '#ff6b35',
                                fontWeight: 600,
                              }}
                            />
                          )}
                        </Box>

                        <Box sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}>
                          <Box>
                            <Typography
                              variant="body2"
                              sx={{
                                color: '#999',
                                textDecoration: service.discount ? 'line-through' : 'none',
                                fontSize: '0.85rem',
                              }}
                            >
                              {service.price_format}
                            </Typography>
                            {service.discount && service.discount > 0 && (
                              <Typography
                                variant="h6"
                                sx={{
                                  color: '#ff6b35',
                                  fontWeight: 700,
                                  fontSize: '1.1rem',
                                }}
                              >
                                ₹{Math.floor(service.price * (1 - service.discount / 100))}
                              </Typography>
                            )}
                            <Typography variant="caption" color="text.secondary">
                              Duration: {service.duration}
                            </Typography>
                          </Box>

                          <Box sx={{ display: 'flex', gap: 1 }}>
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
                      </Box>
                    </CardContent>
                  </HorizontalServiceCard>
                ))
              ) : (
                // Show no data message
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant="h6" color="text.secondary">
                    No services found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Try adjusting your search or check back later
                  </Typography>
                </Box>
              )}
            </Stack>

            {pagination && pagination.totalPages > 1 && (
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
            )}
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
            Find the best {categoryName.toLowerCase()} services near you. All our service providers are verified,
            rated by real customers, and ready to help with your installation, repair,
            and maintenance needs.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default AcRepairServices;