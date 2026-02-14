import React, { useState } from "react";
import {
  Box,
  Typography,
  Container,
  Paper,
  Grid,
  Avatar,
  Button,
  Stack,
  Chip,
  Divider,
  Card,
  CardContent,
  IconButton,
  TextField,
  Checkbox,
  FormControlLabel,
  Tabs,
  Tab,
  Rating,
  Tooltip,
  Snackbar,
  Alert
} from "@mui/material";
import {
  Phone,
  Chat,
  RateReview,
  LocationOn,
  Star,
  CheckCircle,
  AccessTime,
  CalendarToday,
  Email,
  Share,
  Info,
  WhatsApp,
  ContentCopy,
  ThumbUp,
  ThumbDown,
  Send,
  Business,
  Schedule,
  Home,
  LocalOffer,
  VerifiedUser,
  ArrowForward
} from "@mui/icons-material";
import { styled } from '@mui/material/styles';

// Styled Components
const SectionCard = styled(Paper)(({ theme }) => ({
  borderRadius: '12px',
  padding: theme.spacing(2.5),
  border: '1px solid #e0e0e0',
  backgroundColor: '#fff',
}));

const CustomTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '0.95rem',
  minHeight: '48px',
  '&.Mui-selected': {
    color: '#00a859',
  },
}));

const ReviewCard = styled(Card)(({ theme }) => ({
  borderRadius: '10px',
  border: '1px solid #e0e0e0',
  backgroundColor: '#fafafa',
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  },
}));

const VMRepairExpert = () => {
  const [tabValue, setTabValue] = useState(0);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const profileImage = "https://images.unsplash.com/photo-1560250097-0b93528c311a";

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setSnackbarMessage('URL copied successfully!');
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const services = [
    "AC Repair",
    "AC Installation",
    "AC Servicing",
    "AC Gas Filling",
    "AC PCB Repair",
    "AC Water Leakage",
    "Split AC Repair",
    "Window AC Repair"
  ];

  const reviews = [
    {
      id: 1,
      name: "Rahul Sharma",
      rating: 4,
      date: "2 weeks ago",
      comment: "Excellent service. Fixed my AC within 2 hours. Highly recommended!",
      helpful: 5,
      notHelpful: 0
    },
    {
      id: 2,
      name: "Priya Singh",
      rating: 3,
      date: "1 month ago",
      comment: "Good work but took longer than expected. Price was reasonable.",
      helpful: 2,
      notHelpful: 1
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 12, mb: 6 }}>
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

      {/* Top Profile Card */}
      <Paper
        elevation={2}
        sx={{
          borderRadius: 3,
          p: { xs: 2, sm: 3 },
          mb: 4,
        }}
      >
        <Grid container spacing={2} alignItems="center" sx={{ py: 1 }}>
          <Grid item xs={12} sm={2} md={2} textAlign='center'>
            <Avatar
              src={profileImage}
              sx={{
                width: 80,
                height: 80,
                mx: "auto",
                border: "3px solid #fff",
                boxShadow: 2
              }}
            />
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
            <Stack spacing={0.7}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography fontWeight={700} fontSize="1.1rem">
                  Vikram Sir AC PCB Repairing Expert
                </Typography>
                <Chip
                  icon={<CheckCircle sx={{ color: "#2e7d32" }} />}
                  label="Verified"
                  size="small"
                  sx={{
                    bgcolor: "#e8f5e9",
                    fontWeight: 600
                  }}
                />
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <Chip
                  icon={<Star sx={{ color: "#fff" }} />}
                  label="3.0"
                  size="small"
                  sx={{
                    bgcolor: "#2e7d32",
                    color: "white",
                    fontWeight: 700
                  }}
                />
                <Typography variant="body2" color="text.secondary">
                  1 Ratings
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <LocationOn sx={{ fontSize: 16, color: "#ff6b35" }} />
                <Typography variant="body2" color="text.secondary">
                  Wz-A-5 Milap Nagar Opp. East Metro Station, Near Mahajna
                  Hospital Uttam Nagar 110059 New Delhi
                </Typography>
              </Box>
            </Stack>
          </Grid>
          <Grid
            item
            xs={12}
            sm={3}
            md={3}
            textAlign={{ xs: "right", sm: "right" }}
          >
            <Button
              variant="contained"
              startIcon={<RateReview />}
              sx={{
                bgcolor: "#00a859",
                borderRadius: "30px",
                px: 3,
                fontWeight: 600,
                textTransform: "none",
                "&:hover": { bgcolor: "#008f4c" }
              }}
            >
              Write Review
            </Button>
          </Grid>
        </Grid>
        <Box 
          sx={{ 
            display: 'flex', 
            gap: 2, 
            mt: 3,
            flexWrap: { xs: 'wrap', sm: 'nowrap' }
          }}
        >
          <Button
            variant="contained"
            startIcon={<Phone />}
            sx={{
              bgcolor: "#00a859",
              borderRadius: "30px",
              px: { xs: 2, sm: 2 },
              py: { xs: 1, sm: 1 },
              fontWeight: 600,
              textTransform: "none",
              fontSize: { xs: '0.8rem', sm: '0.9rem' },
              flex: { xs: 1, sm: 'none' },
              minWidth: { xs: 0, sm: 'auto' }
            }}
          >
            Call Now
          </Button>

          <Button
            variant="outlined"
            startIcon={<Chat />}
            sx={{
              borderColor: "#00a859",
              color: "#00a859",
              borderRadius: "30px",
              px: { xs: 2, sm: 2 },
              py: { xs: 1, sm: 1 },
              fontWeight: 600,
              textTransform: "none",
              fontSize: { xs: '0.8rem', sm: '0.9rem' },
              flex: { xs: 1, sm: 'none' },
              minWidth: { xs: 0, sm: 'auto' },
              "&:hover": {
                bgcolor: "#e8f5e9"
              }
            }}
          >
            Chat
          </Button>
        </Box>
      </Paper>

      {/* Tabs Section */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: '#00a859',
            }
          }}
        >
          <CustomTab label="Business Information" icon={<Business />} />
          <CustomTab label="Services" icon={<LocalOffer />} />
          <CustomTab label="Reviews & Ratings" icon={<Star />} />
          <CustomTab label="User Reviews" icon={<RateReview />} />
        </Tabs>
      </Box>

      {/* Main Content Grid */}
      <Grid container spacing={2}>
        {/* Left Column - Business Info & Services */}
        <Grid item xs={12} md={6}>
          {/* Business Information Section */}
          {tabValue === 0 && (
            <Stack spacing={3}>
              <SectionCard>
                <Typography variant="h6" fontWeight={700} mb={2}>
                  Business Information
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <CalendarToday sx={{ color: '#00a859' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Year of Establishment
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          2024
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <AccessTime sx={{ color: '#00a859' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Business Hours
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          7 Days - 10 AM
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </SectionCard>

              {/* Address Section */}
              <SectionCard>
                <Typography variant="h6" fontWeight={700} mb={2}>
                  Address
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <LocationOn sx={{ color: '#ff6b35', mt: 0.5 }} />
                  <Typography variant="body1">
                    Wz-A-5 Milap Nagar Opp. East Metro Station, 
                    Near Mahajna Hospital Uttam Nagar 110059 New Delhi
                  </Typography>
                </Box>
                <Typography variant="body2" fontWeight={600} color="text.secondary">
                  GSTIN: 07AIFPK8745FIZ3
                </Typography>
              </SectionCard>
            </Stack>
          )}

          {/* Services Section */}
          {tabValue === 1 && (
            <SectionCard>
              <Typography variant="h6" fontWeight={700} mb={3}>
                Services
              </Typography>
              <Grid container spacing={2}>
                {services.map((service, index) => (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                    <Chip
                      label={service}
                      sx={{
                        width: '100%',
                        justifyContent: 'flex-start',
                        padding: '12px',
                        borderRadius: '8px',
                        backgroundColor: '#f5f5f5',
                        border: '1px solid #e0e0e0',
                        '&:hover': {
                          backgroundColor: '#e8f5e9',
                          borderColor: '#00a859',
                        }
                      }}
                      icon={<CheckCircle sx={{ color: '#00a859' }} />}
                    />
                  </Grid>
                ))}
              </Grid>
            </SectionCard>
          )}

          {/* Reviews & Ratings Section */}
          {tabValue === 2 && (
            <SectionCard>
              <Typography variant="h6" fontWeight={700} mb={3}>
                Reviews & Ratings
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h3" fontWeight={700} color="#2e7d32">
                    3.0
                  </Typography>
                  <Rating value={3} readOnly />
                  <Typography variant="body2" color="text.secondary">
                    1 Rating
                  </Typography>
                </Box>
                <Divider orientation="vertical" flexItem />
                <Box flex={1}>
                  <Typography variant="body2" color="text.secondary">
                    Callirowus rating index based on 1 rating across the web
                  </Typography>
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" fontWeight={600}>
                      Rating Distribution
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                      {[5, 4, 3, 2, 1].map((star) => (
                        <Box key={star} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Typography variant="body2">{star} star</Typography>
                          <Box sx={{ flex: 1, height: 8, backgroundColor: '#e0e0e0', borderRadius: 4 }}>
                            <Box 
                              sx={{ 
                                height: '100%', 
                                backgroundColor: star <= 3 ? '#2e7d32' : '#e0e0e0',
                                borderRadius: 4,
                                width: star === 3 ? '100%' : '0%'
                              }} 
                            />
                          </Box>
                          <Typography variant="body2">{star === 3 ? '1' : '0'}</Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Box>
              </Box>
            </SectionCard>
          )}

          {/* User Reviews Section */}
          {tabValue === 3 && (
            <Stack spacing={3}>
              {/* Write Review Form */}
              <SectionCard>
                <Typography variant="h6" fontWeight={700} mb={2}>
                  Write a Review
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  placeholder="Share your experience..."
                  sx={{ mb: 2 }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Rating size="large" />
                  <Button
                    variant="contained"
                    endIcon={<Send />}
                    sx={{
                      bgcolor: "#00a859",
                      borderRadius: "20px",
                      px: 3,
                      fontWeight: 600,
                      textTransform: "none"
                    }}
                  >
                    Submit Review
                  </Button>
                </Box>
              </SectionCard>

              {/* User Reviews List */}
              {reviews.map((review) => (
                <ReviewCard key={review.id}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Box>
                        <Typography variant="subtitle1" fontWeight={600}>
                          {review.name}
                        </Typography>
                        <Rating value={review.rating} readOnly size="small" />
                      </Box>
                      <Typography variant="caption" color="text.secondary">
                        {review.date}
                      </Typography>
                    </Box>
                    <Typography variant="body2" paragraph>
                      {review.comment}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Button
                        size="small"
                        startIcon={<ThumbUp />}
                        sx={{ color: '#2e7d32' }}
                      >
                        Helpful ({review.helpful})
                      </Button>
                      <Button
                        size="small"
                        startIcon={<ThumbDown />}
                        sx={{ color: '#f44336' }}
                      >
                        Not Helpful ({review.notHelpful})
                      </Button>
                    </Box>
                  </CardContent>
                </ReviewCard>
              ))}
            </Stack>
          )}
        </Grid>

        {/* Right Column - Action Cards */}
        <Grid item xs={12} md={4}>
          <Stack spacing={3}>
            {/* Action Cards */}
            <SectionCard>
              <Stack spacing={2}>
                <FormControlLabel
                  control={<Checkbox defaultChecked sx={{ color: '#00a859' }} />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <WhatsApp sx={{ color: '#25D366' }} />
                      <Typography>Send Enquiry by WhatsApp</Typography>
                    </Box>
                  }
                />
                <FormControlLabel
                  control={<Checkbox sx={{ color: '#00a859' }} />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Email sx={{ color: '#EA4335' }} />
                      <Typography>Send Enquiry by Email</Typography>
                    </Box>
                  }
                />
                <FormControlLabel
                  control={<Checkbox sx={{ color: '#00a859' }} />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Info sx={{ color: '#4285F4' }} />
                      <Typography>Get Info via SMS/Email</Typography>
                    </Box>
                  }
                />
                <FormControlLabel
                  control={<Checkbox sx={{ color: '#00a859' }} />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Share sx={{ color: '#00a859' }} />
                      <Typography>Share This</Typography>
                    </Box>
                  }
                />
              </Stack>
            </SectionCard>

            {/* Windows Activation Banner */}
            <SectionCard sx={{ 
              backgroundColor: '#e8f4fd', 
              border: '2px solid #0078d4',
              position: 'relative'
            }}>
              <Typography variant="h6" fontWeight={700} mb={1} color="#0078d4">
                Activate Windows
              </Typography>
              <Typography variant="body2" color="#666" mb={2}>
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
                  '&:hover': {
                    backgroundColor: '#106ebe',
                  },
                }}
                onClick={() => handleCopyToClipboard('https://settings/windows-activation')}
              >
                Go to Settings
              </Button>
            </SectionCard>

            {/* Quick Actions */}
            <SectionCard>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Quick Actions
              </Typography>
              <Stack spacing={1}>
                <Button
                  variant="outlined"
                  startIcon={<ContentCopy />}
                  fullWidth
                  sx={{ justifyContent: 'flex-start' }}
                  onClick={() => handleCopyToClipboard(window.location.href)}
                >
                  Copy Profile Link
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Share />}
                  fullWidth
                  sx={{ justifyContent: 'flex-start' }}
                >
                  Share Profile
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<VerifiedUser />}
                  fullWidth
                  sx={{ justifyContent: 'flex-start' }}
                >
                  Report Profile
                </Button>
              </Stack>
            </SectionCard>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
};

export default VMRepairExpert;