import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Avatar,
  IconButton,
  Button,
  Rating,
  alpha,
  useMediaQuery,
  useTheme,
  TextField,
  InputAdornment,
  Paper,
  MobileStepper,
  IconButton as MuiIconButton
} from '@mui/material';
import {
  Favorite,
  FavoriteBorder,
  
  ChevronRight,
  Search,
  LocationOn,
  Menu as MenuIcon,
  Star,
  ArrowForward,
  LocalOffer,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  PlayArrow,
  Pause
} from '@mui/icons-material';
// import CircularProgress from '@mui/material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosConfig';
import axios from 'axios';



const ServiceBox = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  height: { xs: 180, sm: 200, md: 230, lg: 250 },
  borderRadius: '12px',
  overflow: 'hidden',
  backgroundColor: '#147FE7',
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8]
  },
  '&:hover .explore-button': {
    transform: 'translateY(0)',
    opacity: 1
  },
  [theme.breakpoints.down('sm')]: {
    height: 160
  }
}));

const OverlayBottom = styled(Box)(({ theme }) => ({
  position: 'absolute',
  bottom: 14,
  left: 0,
  background: '#fff',
  color: '#147FE7',
  padding: { xs: '8px 12px', sm: '8px 20px 8px 15px' },
  borderRadius: '0 6px 6px 0',
  fontSize: { xs: '12px', sm: '14px' },
  fontWeight: 500,
  zIndex: 2,
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  textDecoration: 'none',
  '&:hover': {
    backgroundColor: alpha('#147FE7', 0.05)
  }
}));

const CategoryCard = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  width: '90%',
  height: '90%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'flex-start',
  cursor: 'pointer',
  padding: theme.spacing(1),
  '&:hover .category-image': {
    transform: 'scale(1.05)',
    boxShadow: theme.shadows[4]
  }
}));

const CategoryImage = styled(Box)(({ theme }) => ({
  width: '100%',
  aspectRatio: '1 / 1',
  borderRadius: '12px',
  background: '#f8f9fa',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  border: '1px solid #e9ecef',
  transition: 'all 0.3s ease-in-out'
}));

const OfferBox = styled(Paper)(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: { xs: 'column', sm: 'row' },
  borderRadius: '12px',
  overflow: 'hidden',
  height: { xs: 200, sm: 180, md: 200 },
  boxShadow: theme.shadows[2],
  '&:hover': {
    boxShadow: theme.shadows[6]
  }
}));

const OfferDiscount = styled(Box)(({ theme }) => ({
  width: { xs: 60, sm: 70, md: 86 },
  height: { xs: 60, sm: 70, md: 86 },
  minWidth: { xs: 60, sm: 70, md: 86 },
  borderRadius: '50%',
  backgroundColor: '#00B480',
  border: `7px solid ${theme.palette.background.paper}`,
  position: 'absolute',
  bottom: { xs: 10, sm: 20, md: 35 },
  left: { xs: 20, sm: 30, md: 50 },
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  boxShadow: theme.shadows[4]
}));

const ProviderBox = styled(Card)(({ theme }) => ({
  borderRadius: '16px',
  overflow: 'hidden',
  height: '100%',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[8]
  }
}));

const SearchContainer = styled(Paper)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  maxWidth: 800,
  padding: { xs: '8px 16px', sm: '12px 24px' },
  borderRadius: '50px',
  boxShadow: theme.shadows[3],
  border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
  '&:hover': {
    boxShadow: theme.shadows[6]
  }
}));

const ExploreButton = styled(Box)(({ theme }) => ({
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  background: '#fff',
  color: '#147FE7',
  padding: '12px 20px',
  fontSize: '16px',
  fontWeight: 600,
  zIndex: 3,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  textDecoration: 'none',
  transform: 'translateY(100%)',
  opacity: 0,
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: alpha('#147FE7', 0.05)
  }
}));





const ImageSlider = ({ images }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [activeStep, setActiveStep] = useState(0);
  const maxSteps = images.length;


  const handleNext = () => {
    setActiveStep((prevActiveStep) => (prevActiveStep + 1) % maxSteps);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) =>
      prevActiveStep === 0 ? maxSteps - 1 : prevActiveStep - 1
    );
  };

  return (
    <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
      <Box
        component="img"
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block'
        }}
        src={images[activeStep].slider_image}
        alt={images[activeStep].service_name}
      />


      {!isMobile && (
        <>
          <MuiIconButton
            onClick={handleBack}
            sx={{
              position: 'absolute',
              left: 10,
              top: '50%',
              transform: 'translateY(-50%)',
              bgcolor: 'rgba(255,255,255,0.8)',
              '&:hover': { bgcolor: 'white' }
            }}
            size="small"
          >
            <KeyboardArrowLeft />
          </MuiIconButton>
          <MuiIconButton
            onClick={handleNext}
            sx={{
              position: 'absolute',
              right: 10,
              top: '50%',
              transform: 'translateY(-50%)',
              bgcolor: 'rgba(255,255,255,0.8)',
              '&:hover': { bgcolor: 'white' }
            }}
            size="small"
          >
            <KeyboardArrowRight />
          </MuiIconButton>
        </>
      )}

      <Box sx={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        bgcolor: 'rgba(0,0,0,0.6)',
        color: 'white',
        p: { xs: 2, sm: 3 }
      }}>
        <Typography variant="h5" sx={{
          fontWeight: 600,
          fontSize: { xs: '1.1rem', sm: '1.5rem', md: '1.75rem' }
        }}>
          {images[activeStep].service_name}
        </Typography>
        <Button
          variant="contained"
          size="small"
          sx={{
            mt: 1,
            bgcolor: '#147FE7',
            '&:hover': { bgcolor: '#0d6ecb' }
          }}
        >
          Book Now
        </Button>
      </Box>


      <MobileStepper
        variant="dots"
        steps={maxSteps}
        position="static"
        activeStep={activeStep}
        sx={{
          position: 'absolute',
          bottom: 10,
          left: 0,
          right: 0,
          bgcolor: 'transparent',
          justifyContent: 'center',
          '& .MuiMobileStepper-dot': {
            width: 8,
            height: 8,
            backgroundColor: 'rgba(255,255,255,0.5)',
            margin: '0 4px'
          },
          '& .MuiMobileStepper-dotActive': {
            backgroundColor: 'white'
          }
        }}
        nextButton={<Box sx={{ display: 'none' }} />}
        backButton={<Box sx={{ display: 'none' }} />
        }
      />
    </Box>
  );
};

const HomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [favorites, setFavorites] = useState({});
  const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
  const [categoryPagination, setCategoryPagination] = useState(null);
  const [slider,setSlider]=useState([])
  const [topServices,setTopServices]=useState([])
const navigate=useNavigate()
  const toggleFavorite = (id) => {
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };


 useEffect(() => {
    axios
      .get("https://demo.callnowus.com/api/category-list", {
        headers: {
          Accept: "application/json",
        },
      })
      .then((response) => {
        console.log("API RESPONSE:", response.data);
        console.log("CATEGORY ARRAY:", response.data.data);

        if (response.data && response.data.data) {
          setCategories(response.data.data);
        } else {
          setCategories([]);
        }

        setLoading(false);
      })
      .catch((err) => {
        console.error("API ERROR:", err);
        setError("Failed to load categories");
        setLoading(false);
      });
  }, []);
 
  

  const fetchCategories = async (page = 'all') => {
    try {
      setLoadingCategories(true);
      const response = await axiosInstance.get('/category-list', {
        params: {
          page: page,
          per_page: 15,
        }
      });

      if (response.data && response.data.data) {
        setCategories(response.data.data);
        setCategoryPagination(response.data.pagination);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      // setLoadingCategories(false);
    }
  };
  const fetchSlider = async () => {
    try {
      setLoadingCategories(true);
      const response = await axiosInstance.get('/slider-list', {
        params: {
          per_page: 15,
        }
      });

      if (response.data && response.data.data) {
        console.log('img',response.data.data)
        setSlider(response.data.data);
        setCategoryPagination(response.data.pagination);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      // setLoadingCategories(false);
    }
  };

  const fetchTopServices = async (page = 1) => {
    try {
      setLoadingCategories(true);
      const response = await axiosInstance.get('/top-rated-service', {
        params: {
          per_page: 15,
          is_featured: 1,
          page: page
        }
      });

      if (response.data && response.data.data) {
        setTopServices(response.data.data);
        // setCategoryPagination(response.data.pagination);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      // setLoadingCategories(false);
    }
  };

   useEffect(() => {
    fetchCategories();
    fetchSlider()
    fetchTopServices()
  }, []);

  const pageData = {
 
  
    featured_service: [
      {
        id: 1,
        name: 'Professional AC Repair Service with Installation',
        price: 1999,
        attchments: ['https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&auto=format&fit=crop&q=80'],
        is_favourite: false,
        total_rating: 4,
        category_name: 'AC Repair',
        provider_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
        provider_name: 'John Smith'
      },
      {
        id: 2,
        name: 'Expert Plumbing Solutions & Maintenance',
        price: 1499,
        attchments: ['https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&auto=format&fit=crop&q=80'],
        is_favourite: true,
        total_rating: 5,
        category_name: 'Plumbing',
        provider_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80',
        provider_name: 'Mike Johnson'
      },
      {
        id: 3,
        name: 'Complete Home Electrical Wiring',
        price: 2999,
        attchments: ['https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80'],
        is_favourite: false,
        total_rating: 4,
        category_name: 'Electrician',
        provider_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
        provider_name: 'David Wilson'
      },
      {
        id: 4,
        name: 'Professional House Cleaning Service',
        price: 899,
        attchments: ['https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&auto=format&fit=crop&q=80'],
        is_favourite: true,
        total_rating: 4.5,
        category_name: 'Cleaning',
        provider_image: 'https://images.unsplash.com/photo-1494790108755-2616b786d4b7?w=400&auto=format&fit=crop&q=80',
        provider_name: 'Sarah Miller'
      }
    ],
    discount_service: [
      {
        id: 1,
        name: 'AC Service with 30% Discount',
        discount: 500,
        price: 1499,
        attchments: ['https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&auto=format&fit=crop&q=80']
      },
      {
        id: 2,
        name: 'Complete Home Deep Cleaning Package',
        discount: 300,
        price: 999,
        attchments: ['https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&auto=format&fit=crop&q=80']
      },
      {
        id: 3,
        name: 'Plumbing Repair Special Offer',
        discount: 400,
        price: 1299,
        attchments: ['https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&auto=format&fit=crop&q=80']
      }
    ],
    service: [
      {
        id: 1,
        name: 'Electric Wiring Installation & Repair',
        price: 2500,
        attchments: ['https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80'],
        total_rating: 4,
        category_name: 'Electrician',
        provider_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
        provider_name: 'David Wilson'
      },
      {
        id: 2,
        name: 'Carpentry & Furniture Repair',
        price: 1800,
        attchments: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80'],
        total_rating: 4.5,
        category_name: 'Carpenter',
        provider_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
        provider_name: 'Robert Brown'
      },
      {
        id: 3,
        name: 'Home Painting Service',
        price: 3500,
        attchments: ['https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&auto=format&fit=crop&q=80'],
        total_rating: 4.2,
        category_name: 'Painter',
        provider_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80',
        provider_name: 'Michael Davis'
      },
      {
        id: 4,
        name: 'Pest Control Treatment',
        price: 1200,
        attchments: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80'],
        total_rating: 4.8,
        category_name: 'Pest Control',
        provider_image: 'https://images.unsplash.com/photo-1494790108755-2616b786d4b7?w=400&auto=format&fit=crop&q=80',
        provider_name: 'Emma Wilson'
      }
    ],
    provider: [
      {
        id: 1,
        display_name: 'Expert Services Ltd.',
        profile_image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&auto=format&fit=crop&q=80',
        designation: 'Verified Provider',
        rating: 4.9,
        services: 150
      },
      {
        id: 2,
        display_name: 'Home Solutions Inc.',
        profile_image: 'https://images.unsplash.com/photo-1552581234-26160f608093?w=400&auto=format&fit=crop&q=80',
        designation: 'Certified Expert',
        rating: 4.8,
        services: 120
      },
      {
        id: 3,
        display_name: 'Quick Fix Professionals',
        profile_image: 'https://images.unsplash.com/photo-1556761175-4b5c9b7e4fb5?w=400&auto=format&fit=crop&q=80',
        designation: 'Premium Partner',
        rating: 4.7,
        services: 200
      },
      {
        id: 4,
        display_name: 'Trusted Home Care',
        profile_image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&auto=format&fit=crop&q=60',
        designation: 'Gold Certified',
        rating: 5.0,
        services: 180
      }
    ]
  };


 const AutoSlider = ({ images }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const maxSteps = images?.length;


  useEffect(() => {
    let interval;
    if (autoPlay && maxSteps > 0) {
      interval = setInterval(() => {
        setActiveStep((prevActiveStep) => (prevActiveStep + 1) % maxSteps);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [autoPlay, maxSteps]);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => (prevActiveStep + 1) % maxSteps);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) =>
      prevActiveStep === 0 ? maxSteps - 1 : prevActiveStep - 1
    );
  };

  if (!images || images.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        {/* <CircularProgress /> */}
      </Box>
    );
  }

  return (
    <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
      <Box
        component="img"
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          borderRadius: '12px'
        }}
        src={images[activeStep]?.slider_image || images[activeStep]?.image}
        alt={images[activeStep]?.service_name || images[activeStep]?.name || 'Slider image'}
      />

      {/* Content Overlay */}
      <Box sx={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        bgcolor: 'rgba(0,0,0,0.7)',
        color: 'white',
        p: { xs: 2, sm: 3, md: 4 }
      }}>
        <Typography variant="h5" sx={{
          fontWeight: 600,
          fontSize: { xs: '1.1rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' },
          mb: 1
        }}>
          {images[activeStep]?.service_name || images[activeStep]?.name}
        </Typography>
      </Box>

      {/* Navigation Controls */}
      <Box sx={{
        position: 'absolute',
        bottom: 20,
        right: 20,
        display: 'flex',
        gap: 1,
        alignItems: 'center'
      }}>
        <MuiIconButton
          onClick={() => setAutoPlay(!autoPlay)}
          sx={{
            bgcolor: 'rgba(255,255,255,0.9)',
            '&:hover': { bgcolor: 'white' }
          }}
          size="small"
        >
          {autoPlay ? <Pause /> : <PlayArrow />}
        </MuiIconButton>

        <MuiIconButton
          onClick={handleBack}
          sx={{
            bgcolor: 'rgba(255,255,255,0.9)',
            '&:hover': { bgcolor: 'white' }
          }}
          size="small"
        >
          <KeyboardArrowLeft />
        </MuiIconButton>

        <MuiIconButton
          onClick={handleNext}
          sx={{
            bgcolor: 'rgba(255,255,255,0.9)',
            '&:hover': { bgcolor: 'white' }
          }}
          size="small"
        >
          <KeyboardArrowRight />
        </MuiIconButton>
      </Box>

      {/* Dots Indicator */}
      <MobileStepper
        variant="dots"
        steps={maxSteps}
        position="static"
        activeStep={activeStep}
        sx={{
          position: 'absolute',
          bottom: 10,
          left: 0,
          right: 0,
          bgcolor: 'transparent',
          justifyContent: 'center',
          '& .MuiMobileStepper-dot': {
            width: 10,
            height: 10,
            backgroundColor: 'rgba(255,255,255,0.5)',
            margin: '0 4px'
          },
          '& .MuiMobileStepper-dotActive': {
            backgroundColor: 'white'
          }
        }}
        nextButton={<Box sx={{ display: 'none' }} />}
        backButton={<Box sx={{ display: 'none' }} />}
      />
    </Box>
  );
};

const handleClick=()=>{
navigate('/services')
}
const handleCategoryClick = (categoryId, categoryName) => {
  navigate(`/services/${categoryId}`, {
    state: { 
      categoryName,
      timestamp: Date.now() 
    }
  });
};
const handleSend=()=>{
  navigate('/service-provider')
}
const handledetails=()=>{
  navigate('/service-detailes')
}

const handleClisklist=()=>{
  navigate('/category')
}

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      {/* Search Banner */}
      <Box sx={{
        py: { xs: 2, sm: 2 },
        px: { xs: 1, sm: 2 },
        bgcolor: 'white',
        borderBottom: `1px solid ${theme.palette.grey[200]}`,
        mt:{xs:5,md:10}
      }}>
      <Typography variant="h5">
    Search across ‘India‘
  </Typography>
      </Box>


      <Box sx={{ py: { xs: 3, sm: 4 }, px: { xs: 1, sm: 1, md: 2 } }}>
        <Container maxWidth="xl">
          <Grid container spacing={2} >
            <Grid size={{ xs: 12, md: 5 }}>
              <Box sx={{
                borderRadius: '12px',
                overflow: 'hidden',
                height: { xs: 200, sm: 200, md: 230, lg: 230 },
                boxShadow: 2,
              }}>
                <AutoSlider images={slider} />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Grid container spacing={1}>
                {categories.slice(0, 4).map((service) => (
                  <Grid size={{ xs: 6, md: 3 }} key={service.id}>
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        height: { xs: 200, md: 230 },
                        borderRadius: '12px',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        '&:hover .zoom-image': {
                          transform: 'scale(1.1)',
                        },
                        '&:hover .explore-btn': {
                          width: 110,
                        },
                        '&:hover .explore-text': {
                          opacity: 1,
                          transform: 'translateX(0)',
                        },
                      }}
                    >
                      {/* Image wrapper */}
                      <Box
                        className="zoom-image"
                        component="img"
                        src={service.category_image}
                        alt={service.name}
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.4s ease',
                        }}
                      />

                      {/* Overlay */}
                      <Box
                        sx={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.7))',
                          zIndex: 1,
                        }}
                      />

                      {/* Title */}
                      <Typography
                        sx={{
                          position: 'absolute',
                          top: 16,
                          left: 16,
                          color: '#fff',
                          fontWeight: 600,
                          fontSize: '1.1rem',
                          zIndex: 2,
                        }}
                      >
                        {service.name}
                      </Typography>

                      <Box
                        className="explore-btn"
                        sx={{
                          position: 'absolute',
                          bottom: 14,
                          left: 0,
                          height: 24,
                          width: 24,
                          backgroundColor: '#fff',
                          color: '#147FE7',
                          borderRadius: '0 6px 6px 0',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          paddingLeft: 1,
                          overflow: 'hidden',
                          transition: 'width 0.3s ease',
                          zIndex: 2,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                        }}
                      >
                        <ChevronRight />

                        <Typography
                          className="explore-text"
                          onClick={handleClick}
                          sx={{
                            whiteSpace: 'nowrap',
                            fontSize: '14px',
                            fontWeight: 500,
                            opacity: 0,
                            transform: 'translateX(-10px)',
                            transition: 'all 0.3s ease',
                          }}
                        >
                          Explore
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>

          </Grid>
        </Container>
      </Box>


      <Box sx={{ py: { xs: 1.5, sm: 2 }, bgcolor: 'white', px: { xs: 1, sm: 1, md: 2 } }}>
  <Container maxWidth="xl">
    <Box sx={{
      display: 'grid',
      gridTemplateColumns: {
        xs: 'repeat(4, 1fr)',     // 4 columns on mobile
        sm: 'repeat(6, 1fr)',      // 6 columns on tablet
        md: 'repeat(8, 1fr)',      // 8 columns on desktop
        lg: 'repeat(10, 1fr)',     // 10 columns on large
        xl: 'repeat(12, 1fr)'      // 12 columns on extra large
      },
      gap: { xs: 1, sm: 1.5, md: 2 },
      px: { xs: 0.5, sm: 0 }
    }}>
      {categories.slice(0, 15).map((cat) => (
        <CategoryCard 
          key={cat.id}  
          onClick={() => handleCategoryClick(cat.id, cat.name)}
          sx={{
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              '& .category-image': {
                transform: 'scale(1.05)'
              }
            }
          }}
        >
          <CategoryImage 
            className="category-image"
            sx={{
              width: { xs: '55px', sm: '65px', md: '75px' },
              height: { xs: '55px', sm: '65px', md: '75px' },
              margin: '0 auto',
              borderRadius: '12px',
              overflow: 'hidden',
              backgroundColor: '#f5f5f5',
              transition: 'transform 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
            }}
          >
            <img
              src={cat.category_image}
              alt={cat.name}
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                borderRadius: '12px'
              }}
            />
          </CategoryImage>
          <Typography
            sx={{
              fontSize: { xs: '10px', sm: '11px', md: '12px' },
              color: '#333',
              mt: { xs: 0.5, sm: 0.75 },
              textAlign: 'center',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: '1.3em',
              height: '2.6em',
              width: '100%',
              fontWeight: 500,
              px: 0.5
            }}
          >
            {cat.name}
          </Typography>
        </CategoryCard>
      ))}

      <CategoryCard     
        onClick={handleClisklist}
        sx={{
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          '&:hover': {
            transform: 'translateY(-2px)'
          }
        }}
      >
        <CategoryImage 
          sx={{ 
            bgcolor: '#00B480',
            width: { xs: '55px', sm: '65px', md: '75px' },
            height: { xs: '55px', sm: '65px', md: '75px' },
            margin: '0 auto',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
          }}
        >
          <MenuIcon sx={{
            fontSize: { xs: 24, sm: 28, md: 32 },
            color: 'white'
          }} />
        </CategoryImage>
        <Typography
          sx={{
            fontSize: { xs: '10px', sm: '11px', md: '12px' },
            color: '#333',
            mt: { xs: 0.5, sm: 0.75 },
            textAlign: 'center',
            fontWeight: 500
          }}
        >
          See All
        </Typography>
      </CategoryCard>
    </Box>
  </Container>
</Box>
      <Box sx={{ py: { xs: 4, sm: 6 }, bgcolor: '#f5f5f5', px: { xs: 1, sm: 1, md: 2 } }}>
        <Container maxWidth="xl">
          <Box sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: { xs: 3, sm: 4 },
            px: { xs: 1, sm: 0 }
          }}>
            <Typography variant="h4" sx={{
              fontWeight: 700,
              fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
            }}>
              Featured Services
            </Typography>
            <Button
              variant="outlined"
              endIcon={<ArrowForward />}
              sx={{
                textTransform: 'none',
                borderRadius: '50px',
                px: { xs: 2, sm: 3 },
                py: { xs: 0.5, sm: 1 },
                fontSize: { xs: '0.8rem', sm: '0.9rem' }
              }}
            >
              View All
            </Button>
          </Box>

          {/* CSS Grid Layout */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',                    // Mobile: 1 column
              sm: '1fr',                    // Small tablet: 1 column  
              md: 'repeat(2, 1fr)',         // Tablet: 2 columns
              lg: 'repeat(4, 1fr)',         // Desktop: 4 columns
              xl: 'repeat(4, 1fr)'          // Large desktop: 4 columns
            },
            gap: { xs: 3, sm: 3, md: 3 },
            px: { xs: 1, sm: 0 }
          }}>
            {topServices.map((service) => (
              <Card
                key={service.id}
                sx={{
                  borderRadius: 3,
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: theme.shadows[8]
                  }
                }}
              >
                <Box sx={{ position: 'relative', flexShrink: 0 }}>
                  <CardMedia
                    component="img"
                    height={isMobile ? 160 : 200}
                    image={service.attchments[0]}
                    alt={service.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <IconButton
                    onClick={() => toggleFavorite(service.id)}
                    sx={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      bgcolor: 'white',
                      '&:hover': { bgcolor: 'white' }
                    }}
                  >
                    {favorites[service.id] || service.is_favourite ? (
                      <Favorite sx={{ color: 'error.main' }} />
                    ) : (
                      <FavoriteBorder />
                    )}
                  </IconButton>
                  <Chip
                    label={`₹${service.price}`}
                    sx={{
                      position: 'absolute',
                      bottom: 10,
                      right: 10,
                      bgcolor: '#147FE7',
                      color: 'white',
                      fontWeight: 700,
                      fontSize: { xs: '0.8rem', sm: '0.9rem' }
                    }}
                  />
                  <Chip
                    label={service.category_name}
                    sx={{
                      position: 'absolute',
                      top: 10,
                      left: 10,
                      bgcolor: 'white',
                      color: '#147FE7',
                      fontWeight: 600,
                      borderRadius: '20px',
                      fontSize: { xs: '0.7rem', sm: '0.8rem' }
                    }}
                  />
                </Box>
                <CardContent sx={{ flexGrow: 1, p: { xs: 1.5, sm: 2 } }}>
                  <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    mb: 1,
                    gap: 0.5
                  }}>
                    <Rating
                      value={service.total_rating}
                      readOnly
                      size={isMobile ? 'small' : 'medium'}
                      precision={0.5}
                    />
                    <Typography variant="body2" sx={{
                      color: 'text.secondary',
                      ml: 0.5,
                      fontSize: { xs: '0.8rem', sm: '0.9rem' }
                    }}>
                      ({service.total_rating})
                    </Typography>
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      mb: 1,
                      fontSize: { xs: '0.9rem', sm: '1rem' },
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      lineHeight: 1.3
                    }}
                  >
                    {service.service_name}
                  </Typography>
                  <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    mt: 'auto',
                    pt: 2
                  }}>
                    <Avatar
                      src={service.provider_image}
                      sx={{
                        width: { xs: 30, sm: 35 },
                        height: { xs: 30, sm: 35 },
                        mr: 1
                      }}
                    />
                    <Box>
                      <Typography variant="body2" sx={{
                        fontWeight: 600,
                        fontSize: { xs: '0.8rem', sm: '0.9rem' }
                      }}>
                        {service.customer_name}
                      </Typography>
                      <Typography variant="caption" sx={{
                        color: 'text.secondary',
                        fontSize: { xs: '0.7rem', sm: '0.75rem' }
                      }}>
                        Verified Provider
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>
      <Box sx={{
        py: { xs: 4, sm: 6 },
        bgcolor: 'white',
        px: { xs: 1, sm: 1, md: 2 }
      }}>
        <Container maxWidth="xl">
          <Typography variant="h4" sx={{
            fontWeight: 700,
            mb: { xs: 3, sm: 4 },
            fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
            px: { xs: 1, sm: 0 }
          }}>
            Best Offers & Deals
          </Typography>

          <Box sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            flexWrap: { md: 'wrap' },
            gap: { xs: 3, md: 3 },
            px: { xs: 1, sm: 0 }
          }}>
            {pageData.discount_service.map((offer) => (
              <Box
                key={offer.id}
                sx={{
                  width: { xs: '100%', md: 'calc(33.333% - 16px)' },
                  flexShrink: 0
                }}
              >
                <OfferBox sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'row',
                  minHeight: { xs: '140px', sm: '160px' }
                }}>
                  <Box sx={{
                    p: { xs: 2, sm: 3 },
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}>
                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          color: '#147FE7',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: 1,
                          fontSize: { xs: '0.7rem', sm: '0.8rem' }
                        }}
                      >
                        <LocalOffer fontSize="small" sx={{ mr: 0.5, verticalAlign: 'middle' }} />
                        Limited Time Offer
                      </Typography>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          mt: 1,
                          fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                          lineHeight: 1.3
                        }}
                        onClick={handledetails}
                      >
                        {offer.name}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{
                        color: '#00B480',
                        fontWeight: 600,
                        mb: 1
                      }}>
                        Save ₹{offer.discount} on this service
                      </Typography>
                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          borderRadius: '50px',
                          px: 2,
                          textTransform: 'none',
                          bgcolor: '#147FE7',
                          '&:hover': { bgcolor: '#0d6ecb' }
                        }}
                      >
                        Book Now
                      </Button>
                    </Box>
                  </Box>
                  <Box sx={{
                    width: { xs: '40%', sm: '35%' },
                    position: 'relative',
                    flexShrink: 0
                  }}>
                    <img
                      src={offer.attchments[0]}
                      alt={offer.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    <OfferDiscount>
                      <Typography
                        sx={{
                          fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.8rem' },
                          color: 'white',
                          textAlign: 'center',
                          lineHeight: 1.2,
                          fontWeight: 700
                        }}
                      >
                        From <br /> ₹{offer.price}
                      </Typography>
                    </OfferDiscount>
                  </Box>
                </OfferBox>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 4, sm: 6 }, bgcolor: '#f5f5f5', px: { xs: 1, sm: 1, md: 2 } }}>
        <Container maxWidth="xl">
          <Box sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: { xs: 3, sm: 4 },
            px: { xs: 1, sm: 0 }
          }}>
            <Typography variant="h4" sx={{
              fontWeight: 700,
              fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
            }}>
              Popular Services
            </Typography>
            <Button
              variant="outlined"
              endIcon={<ArrowForward />}
              sx={{
                textTransform: 'none',
                borderRadius: '50px',
                px: { xs: 2, sm: 3 },
                py: { xs: 0.5, sm: 1 },
                fontSize: { xs: '0.8rem', sm: '0.9rem' }
              }}
            >
              View All Services
            </Button>
          </Box>

          {/* Responsive grid with clear breakpoints */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',                    
              sm: '1fr',                     
              md: 'repeat(2, 1fr)',         // Tablet: 2 columns
              lg: 'repeat(4, 1fr)',         // Desktop: 4 columns
              xl: 'repeat(4, 1fr)'          // Large desktop: 4 columns
            },
            gap: { xs: 3, sm: 3, md: 3 },
            px: { xs: 1, sm: 0 }
          }}>
            {pageData.service.map((service) => (
              <Box key={service.id}>
                <Card sx={{
                  borderRadius: 3,
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: theme.shadows[8]
                  }
                }}>
                  <Box sx={{ position: 'relative', flexShrink: 0 }}>
                    <CardMedia
                      component="img"
                      height={isMobile ? 160 : 200}
                      image={service.attchments[0]}
                      alt={service.name}
                      sx={{ objectFit: 'cover' }}
                    />
                    <Chip
                      label={`₹${service.price}`}
                      sx={{
                        position: 'absolute',
                        bottom: 10,
                        right: 10,
                        bgcolor: '#147FE7',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: { xs: '0.8rem', sm: '0.9rem' }
                      }}
                    />
                    <Chip
                      label={service.category_name}
                      sx={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        bgcolor: 'white',
                        color: '#147FE7',
                        fontWeight: 600,
                        borderRadius: '20px',
                        fontSize: { xs: '0.7rem', sm: '0.8rem' }
                      }}
                    />
                  </Box>
                  <CardContent sx={{ flexGrow: 1, p: { xs: 1.5, sm: 2 } }}>
                    <Box sx={{
                      display: 'flex',
                      alignItems: 'center',
                      mb: 1,
                      gap: 0.5
                    }}>
                      <Rating
                        value={service.total_rating}
                        readOnly
                        size={isMobile ? 'small' : 'medium'}
                        precision={0.5}
                      />
                      <Typography variant="body2" sx={{
                        color: 'text.secondary',
                        ml: 0.5,
                        fontSize: { xs: '0.8rem', sm: '0.9rem' }
                      }}>
                        ({service.total_rating})
                      </Typography>
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        mb: 1,
                        fontSize: { xs: '0.9rem', sm: '1rem' },
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        lineHeight: 1.3
                      }}
                    >
                      {service.name}
                    </Typography>
                    <Box sx={{
                      display: 'flex',
                      alignItems: 'center',
                      mt: 'auto',
                      pt: 2
                    }}>
                      <Avatar
                        src={service.provider_image}
                        sx={{
                          width: { xs: 30, sm: 35 },
                          height: { xs: 30, sm: 35 },
                          mr: 1
                        }}
                      />
                      <Box>
                        <Typography variant="body2" sx={{
                          fontWeight: 600,
                          fontSize: { xs: '0.8rem', sm: '0.9rem' }
                        }}>
                          {service.provider_name}
                        </Typography>
                        <Typography variant="caption" sx={{
                          color: 'text.secondary',
                          fontSize: { xs: '0.7rem', sm: '0.75rem' }
                        }}>
                          Trusted Professional
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 4, sm: 6 }, bgcolor: 'white', px: { xs: 1, sm: 1, md: 2 } }}>
        <Container maxWidth="xl">
          <Box sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: { xs: 3, sm: 4 },
            px: { xs: 1, sm: 0 }
          }}>
            <Typography variant="h4" sx={{
              fontWeight: 700,
              fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
            }}>
              Top Rated Service Providers
            </Typography>
            <Button
              variant="outlined"
              endIcon={<ArrowForward />}
              sx={{
                textTransform: 'none',
                borderRadius: '50px',
                px: { xs: 2, sm: 3 },
                py: { xs: 0.5, sm: 1 },
                fontSize: { xs: '0.8rem', sm: '0.9rem' }
              }}
            >
              View All Providers
            </Button>
          </Box>

          {/* CSS Grid Layout */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',                    // Mobile: 1 column
              sm: 'repeat(2, 1fr)',         // Small tablet: 2 columns
              md: 'repeat(3, 1fr)',         // Tablet: 3 columns
              lg: 'repeat(4, 1fr)',         // Desktop: 4 columns
              xl: 'repeat(4, 1fr)'          // Large desktop: 4 columns
            },
            gap: { xs: 3, sm: 3, md: 3 },
            px: { xs: 1, sm: 0 }
          }}>
            {pageData.provider.map((provider) => (
              <ProviderBox key={provider.id} sx={{ height: '100%' }}>
                <Box sx={{
                  p: { xs: 2, sm: 3 },
                  textAlign: 'center',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}>
                  <Box sx={{ position: 'relative', mb: { xs: 1.5, sm: 2 } }}>
                    <Avatar
                      src={provider.profile_image}
                      sx={{
                        width: {
                          xs: 80,
                          sm: 90,
                          md: 100,
                          lg: 110
                        },
                        height: {
                          xs: 80,
                          sm: 90,
                          md: 100,
                          lg: 110
                        },
                        border: '3px solid white',
                        boxShadow: theme.shadows[4]
                      }}
                    />
                    <Box sx={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      bgcolor: 'white',
                      borderRadius: '50%',
                      p: 0.5,
                      boxShadow: theme.shadows[2]
                    }}>
                      <Box sx={{
                        width: { xs: 20, sm: 22, md: 24 },
                        height: { xs: 20, sm: 22, md: 24 },
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Star sx={{
                          color: '#FFD700',
                          fontSize: {
                            xs: 14,
                            sm: 15,
                            md: 16
                          }
                        }} />
                      </Box>
                    </Box>
                  </Box>

                  <Typography variant="h6" sx={{
                    fontWeight: 700,
                    mb: 0.5,
                    fontSize: {
                      xs: '0.95rem',
                      sm: '1rem',
                      md: '1.05rem',
                      lg: '1.1rem'
                    }
                  }}>
                    {provider.display_name}
                  </Typography>

                  <Typography variant="body2" sx={{
                    color: '#147FE7',
                    fontWeight: 600,
                    mb: 1,
                    fontSize: {
                      xs: '0.8rem',
                      sm: '0.85rem',
                      md: '0.9rem'
                    }
                  }}>
                    {provider.designation}
                  </Typography>

                  <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    mb: 1
                  }}>
                    <Rating
                      value={provider.rating}
                      readOnly
                      size="small"
                      precision={0.1}
                    />
                    <Typography variant="body2" sx={{
                      color: 'text.secondary',
                      fontWeight: 600,
                      fontSize: {
                        xs: '0.8rem',
                        sm: '0.85rem'
                      }
                    }}>
                      {provider.rating}
                    </Typography>
                  </Box>

                  <Typography variant="caption" sx={{
                    color: 'text.secondary',
                    display: 'block',
                    mb: { xs: 1.5, sm: 2 },
                    fontSize: {
                      xs: '0.75rem',
                      sm: '0.8rem'
                    }
                  }}>
                    {provider.services}+ Services Completed
                  </Typography>

                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      borderRadius: '50px',
                      px: 2,
                      py: { xs: 0.5, sm: 0.75 },
                      textTransform: 'none',
                      bgcolor: '#147FE7',
                      fontSize: {
                        xs: '0.75rem',
                        sm: '0.8rem',
                        md: '0.85rem'
                      },
                      '&:hover': { bgcolor: '#0d6ecb' }
                    }}
                    onClick={handleSend}
                  >
                    View Profile
                  </Button>
                </Box>
              </ProviderBox>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;