import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActionArea,
  Chip,
  Skeleton,
  Pagination,
  Stack,
  Breadcrumbs,
  Link,
  useMediaQuery,
  useTheme,
  InputAdornment,
  TextField,
  IconButton
} from '@mui/material';
import {
  Search as SearchIcon,
  LocationOn,
  Home as HomeIcon,
  TrendingUp,
  Whatshot,
  ArrowForward
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosConfig';

const Catelist = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);

  // Fetch categories on page load and page change
  useEffect(() => {
    fetchCategories(currentPage);
  }, [currentPage]);

  const fetchCategories = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axiosInstance.get('/category-list', {
        params: {
          per_page: 50,
          page: page
        }
      });

      if (response.data && response.data.data) {
        setCategories(response.data.data);
        setPagination(response.data.pagination);
      } else {
        setCategories([]);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      setError('Failed to load categories. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Handle category click
  const handleCategoryClick = (categoryId, categoryName) => {
    navigate(`/services/${categoryId}`, {
      state: { categoryName }
    });
  };

  // Handle page change
  const handlePageChange = (event, value) => {
    setCurrentPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter categories based on search term
  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get total pages from pagination
  const totalPages = pagination?.totalPages || 1;

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', pt: { xs: 8, md: 10 } }}>
      <Container maxWidth="xl" sx={{ py: { xs: 3, sm: 4, md: 5 } }}>
        
        {/* Breadcrumbs */}
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3, fontSize: '0.9rem' }}>
          <Link
            underline="hover"
            color="inherit"
            href="/"
            sx={{ display: 'flex', alignItems: 'center', color: '#666' }}
          >
            <HomeIcon sx={{ mr: 0.5 }} fontSize="small" />
            Home
          </Link>
          <Typography color="#1a1a1a" fontWeight={500}>All Categories</Typography>
        </Breadcrumbs>

        {/* Header Section */}
        <Box sx={{ mb: 4 ,textAlign:'center'}}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: '#1a1a1a',
              mb: 1,
              fontSize: { xs: '1.75rem', md: '2rem' },
            }}
          >
            All Categories
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: '#666666',
              fontWeight: 400,
              fontSize: { xs: '1rem', md: '1.125rem' },
              mb: 3
            }}
          >
            Browse through all available service categories
          </Typography>

          {/* Search Bar */}
          <TextField
            fullWidth
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            variant="outlined"
            sx={{
              maxWidth: 500,
              mb: 3,
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                backgroundColor: 'white',
                '&:hover': {
                  '& fieldset': {
                    borderColor: '#ff6b35',
                  },
                },
                '&.Mui-focused': {
                  '& fieldset': {
                    borderColor: '#ff6b35',
                  },
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#999' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Stats Bar */}
        {!loading && !error && (
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2, 
            mb: 3,
            flexWrap: 'wrap'
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Whatshot sx={{ color: '#ff6b35', fontSize: '1.5rem' }} />
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                Available Categories
              </Typography>
            </Box>
            <Chip 
              label={`${pagination?.total_items || 0} Categories Found`}
              sx={{ 
                bgcolor: '#ff6b35', 
                color: 'white',
                fontWeight: 600,
                borderRadius: '20px'
              }}
            />
            {searchTerm && (
              <Chip 
                label={`Showing ${filteredCategories.length} results`}
                variant="outlined"
                sx={{ borderColor: '#ff6b35', color: '#ff6b35' }}
              />
            )}
          </Box>
        )}

        {/* Categories Grid */}
        {loading ? (
          <Grid container spacing={3}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
              <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2.4 }} key={item}>
                <Card sx={{ borderRadius: '16px', overflow: 'hidden' }}>
                  <Skeleton variant="rectangular" height={180} animation="wave" />
                  <CardContent>
                    <Skeleton variant="text" width="80%" height={24} />
                    <Skeleton variant="text" width="60%" height={20} />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : error ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="error" gutterBottom>
              {error}
            </Typography>
            <Button
              variant="contained"
              onClick={() => fetchCategories(currentPage)}
              sx={{ mt: 2, bgcolor: '#ff6b35', '&:hover': { bgcolor: '#e55a2b' } }}
            >
              Try Again
            </Button>
          </Box>
        ) : filteredCategories.length > 0 ? (
          <>
            <Grid container spacing={3}>
              {filteredCategories.map((category) => (
                <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2.4 }} key={category.id}>
                  <Card
                    sx={{
                      borderRadius: '16px',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      height: '100%',
                      cursor: 'pointer',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                        '& .category-image': {
                          transform: 'scale(1.05)',
                        },
                        '& .explore-btn': {
                          opacity: 1,
                        }
                      },
                    }}
                    onClick={() => handleCategoryClick(category.id, category.name)}
                  >
                    <CardActionArea>
                      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                        <CardMedia
                          component="img"
                          height={180}
                          image={category.category_image || 'https://via.placeholder.com/300x180?text=No+Image'}
                          alt={category.name}
                          className="category-image"
                          sx={{
                            transition: 'transform 0.4s ease',
                            objectFit: 'cover'
                          }}
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/300x180?text=No+Image';
                          }}
                        />
                        {category.is_featured === 1 && (
                          <Chip
                            label="Featured"
                            size="small"
                            sx={{
                              position: 'absolute',
                              top: 12,
                              left: 12,
                              backgroundColor: '#ff6b35',
                              color: 'white',
                              fontWeight: 600,
                              fontSize: '0.7rem',
                              zIndex: 1
                            }}
                          />
                        )}
                      </Box>
                      <CardContent>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 600,
                            fontSize: '1rem',
                            mb: 1,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 1,
                            WebkitBoxOrient: 'vertical',
                          }}
                        >
                          {category.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: '#666',
                            fontSize: '0.8rem',
                            mb: 1,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            minHeight: '2.5rem'
                          }}
                        >
                          {category.description || `${category.name} services available at best prices.`}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1 }}>
                          <Chip
                            label={`${category.services || 0} Services`}
                            size="small"
                            sx={{
                              backgroundColor: '#f0f0f0',
                              color: '#666',
                              fontSize: '0.7rem'
                            }}
                          />
                          <ArrowForward sx={{ color: '#ff6b35', fontSize: '1rem' }} />
                        </Box>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Pagination */}
            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={handlePageChange}
                  color="primary"
                  size={isMobile ? "small" : "large"}
                  sx={{
                    '& .MuiPaginationItem-root': {
                      '&.Mui-selected': {
                        backgroundColor: '#ff6b35',
                        color: 'white',
                        '&:hover': {
                          backgroundColor: '#e55a2b',
                        },
                      },
                    },
                  }}
                />
              </Box>
            )}
          </>
        ) : (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No categories found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {searchTerm ? `No results found for "${searchTerm}"` : 'No categories available at the moment'}
            </Typography>
            {searchTerm && (
              <Button
                variant="outlined"
                onClick={() => setSearchTerm('')}
                sx={{ borderColor: '#ff6b35', color: '#ff6b35' }}
              >
                Clear Search
              </Button>
            )}
          </Box>
        )}

        {/* Popular Locations Section */}
        {!loading && !error && categories.length > 0 && (
          <Box sx={{ mt: 6, pt: 4, borderTop: '1px solid #e0e0e0' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <TrendingUp sx={{ color: '#ff6b35', fontSize: '1.5rem' }} />
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                Popular Service Categories
              </Typography>
            </Box>
            <Grid container spacing={2}>
              {categories.slice(0, 6).map((category) => (
                <Grid size={{ xs: 6, sm: 4, md: 2 }} key={`popular-${category.id}`}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: '12px',
                      border: '1px solid #e0e0e0',
                      textAlign: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: '#ff6b35',
                        backgroundColor: '#fff5f0',
                        transform: 'translateY(-2px)'
                      }
                    }}
                    onClick={() => handleCategoryClick(category.id, category.name)}
                  >
                    <LocationOn sx={{ color: '#ff6b35', fontSize: '1.5rem', mb: 1 }} />
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {category.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#666' }}>
                      {category.services || 0} Services
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Footer Note */}
        <Box sx={{ mt: 6, pt: 4, borderTop: '1px solid #e0e0e0', textAlign: 'center' }}>
          <Typography
            variant="body2"
            sx={{
              color: '#666',
              lineHeight: 1.6,
              fontSize: '0.95rem',
            }}
          >
            Browse through all our service categories. Find professional service providers
            for all your needs. All providers are verified and rated by real customers.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Catelist;