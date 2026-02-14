import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Avatar,
  Button,
  IconButton,
  Chip,
  Card,
  CardContent,
  CardActions,
  Tooltip,
  alpha,
  useTheme,
  useMediaQuery,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
  ToggleButton,
  ToggleButtonGroup
} from '@mui/material';
import {
  BookOnline as BookingIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  Receipt as ReceiptIcon,
  Visibility as VisibilityIcon,
  Download as DownloadIcon,
  FilterList as FilterIcon,
  GridView as GridViewIcon,
  ViewList as ViewListIcon,
  Star as StarIcon
} from '@mui/icons-material';

export const BookingsGrid = ({ bookings, onViewDetails, onFilter, onExport }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  const statusColors = {
    'Completed': { bg: '#10b981', light: '#e6f7f0', dark: '#0a7c5a' },
    'Pending': { bg: '#f59e0b', light: '#fff4e5', dark: '#b45309' },
    'Confirmed': { bg: '#4361ee', light: '#e9ecff', dark: '#2a3fb0' },
    'In Progress': { bg: '#8b5cf6', light: '#f0e9ff', dark: '#5b3b8c' },
    'Scheduled': { bg: '#4cc9f0', light: '#e5f6ff', dark: '#2a8eb0' },
    'Cancelled': { bg: '#ef4444', light: '#ffe5e5', dark: '#b91c1c' },
    'Paid': { bg: '#10b981', light: '#e6f7f0', dark: '#0a7c5a' },
    'Unpaid': { bg: '#ef4444', light: '#ffe5e5', dark: '#b91c1c' }
  };

  const getStatusColor = (status) => {
    return statusColors[status]?.bg || '#6b7280';
  };

  const statusFilters = ['All', 'Completed', 'Pending', 'Confirmed', 'In Progress', 'Scheduled'];

  // Default bookings if not provided
  const defaultBookings = [
    {
      id: 'BK001',
      service: 'AC Repair',
      date: '15 Feb 2026',
      time: '10:30 AM',
      status: 'Completed',
      amount: '₹899',
      payment: 'Paid',
      customer: 'Rajesh Kumar',
      location: 'Sector 62, Noida',
      provider: 'Tech Solutions',
      rating: 4.8
    },
    {
      id: 'BK002',
      service: 'Plumbing',
      date: '16 Feb 2026',
      time: '02:00 PM',
      status: 'Pending',
      amount: '₹450',
      payment: 'Pending',
      customer: 'Priya Sharma',
      location: 'Golf Course Road',
      provider: 'Plumbing Experts',
      rating: null
    },
    {
      id: 'BK003',
      service: 'Electrical',
      date: '17 Feb 2026',
      time: '11:00 AM',
      status: 'Confirmed',
      amount: '₹650',
      payment: 'Paid',
      customer: 'Amit Patel',
      location: 'DLF Phase 3',
      provider: 'Electrical Solutions',
      rating: null
    },
    {
      id: 'BK004',
      service: 'Carpentry',
      date: '18 Feb 2026',
      time: '09:30 AM',
      status: 'In Progress',
      amount: '₹550',
      payment: 'Pending',
      customer: 'Sunil Kumar',
      location: 'Sector 18',
      provider: 'Carpentry Works',
      rating: null
    },
    {
      id: 'BK005',
      service: 'Painting',
      date: '19 Feb 2026',
      time: '04:00 PM',
      status: 'Scheduled',
      amount: '₹2,500',
      payment: 'Unpaid',
      customer: 'Anita Desai',
      location: 'Sector 45',
      provider: 'Paint Masters',
      rating: null
    },
    {
      id: 'BK006',
      service: 'AC Installation',
      date: '20 Feb 2026',
      time: '01:30 PM',
      status: 'Confirmed',
      amount: '₹1,200',
      payment: 'Paid',
      customer: 'Vikram Singh',
      location: 'Sector 50',
      provider: 'Cooling Pro',
      rating: null
    }
  ];

  const displayBookings = bookings && bookings.length > 0 ? bookings : defaultBookings;

  const filteredBookings = selectedStatus === 'all'
    ? displayBookings
    : displayBookings.filter(b => b.status.toLowerCase() === selectedStatus.toLowerCase());

  const handleViewChange = (event, newView) => {
    if (newView !== null) {
      setViewMode(newView);
    }
  };

  // ============ GRID VIEW ============
  const renderGridView = () => (
    <Grid container spacing={3}>
      {filteredBookings.map((booking, index) => (
        <Grid item xs={12} sm={6} lg={4} key={booking.id}>
          <Card
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
            sx={{
              borderRadius: 3,
              bgcolor: 'white',
              border: '1px solid',
              borderColor: hoveredCard === index ? alpha(getStatusColor(booking.status), 0.3) : '#e2e8f0',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'visible',
              boxShadow: hoveredCard === index
                ? `0 20px 30px -10px ${alpha(getStatusColor(booking.status), 0.2)}`
                : '0 4px 12px rgba(0,0,0,0.02)',
              transform: hoveredCard === index ? 'translateY(-4px)' : 'translateY(0)',
              height: '100%',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Status Badge */}
            <Box sx={{ position: 'absolute', top: -10, right: 16, zIndex: 10 }}>
              <Chip
                label={booking.status}
                size="small"
                sx={{
                  bgcolor: getStatusColor(booking.status),
                  color: 'white',
                  fontWeight: 600,
                  borderRadius: 1.5,
                  fontSize: '0.7rem',
                  height: 24,
                  boxShadow: `0 4px 8px ${alpha(getStatusColor(booking.status), 0.3)}`
                }}
              />
            </Box>

            {/* Booking ID Header */}
            <Box sx={{
              p: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px dashed',
              borderColor: alpha('#e2e8f0', 0.7)
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ bgcolor: alpha(getStatusColor(booking.status), 0.1), p: 0.5, borderRadius: 1.5 }}>
                  <ReceiptIcon sx={{ color: getStatusColor(booking.status), fontSize: 16 }} />
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: '0.6rem' }}>
                    Booking ID
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '0.8rem' }}>
                    {booking.id}
                  </Typography>
                </Box>
              </Box>
              <Tooltip title="View Details">
                <IconButton
                  size="small"
                  sx={{ bgcolor: alpha('#4361ee', 0.1), '&:hover': { bgcolor: alpha('#4361ee', 0.2) } }}
                  onClick={() => onViewDetails?.(booking)}
                >
                  <VisibilityIcon sx={{ fontSize: 16, color: '#4361ee' }} />
                </IconButton>
              </Tooltip>
            </Box>

            <CardContent sx={{ p: 2 }}>
              {/* Service & Customer */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Avatar
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: alpha(getStatusColor(booking.status), 0.12),
                    color: getStatusColor(booking.status),
                    fontSize: '1.2rem',
                    border: '2px solid',
                    borderColor: alpha(getStatusColor(booking.status), 0.2)
                  }}
                >
                  {booking.service.charAt(0)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '0.95rem' }}>
                    {booking.service}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <PersonIcon sx={{ fontSize: 12, color: alpha('#1e293b', 0.5) }} />
                    <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.7), fontWeight: 500 }}>
                      {booking.customer}
                    </Typography>
                    {booking.rating && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3, ml: 0.5 }}>
                        <StarIcon sx={{ fontSize: 12, color: '#ffb703' }} />
                        <Typography variant="caption" sx={{ fontWeight: 600, color: '#ffb703' }}>
                          {booking.rating}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </Box>
              </Box>

              {/* Details Grid */}
              <Grid container spacing={1} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <CalendarIcon sx={{ fontSize: 14, color: '#4361ee' }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: '0.55rem' }}>
                        Date
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, color: '#0f172a', fontSize: '0.7rem', display: 'block' }}>
                        {booking.date}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <TimeIcon sx={{ fontSize: 14, color: '#f72585' }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: '0.55rem' }}>
                        Time
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, color: '#0f172a', fontSize: '0.7rem', display: 'block' }}>
                        {booking.time}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LocationIcon sx={{ fontSize: 14, color: '#10b981' }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: '0.55rem' }}>
                        Location
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 500, color: '#0f172a', fontSize: '0.65rem' }} noWrap>
                        {booking.location}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <WorkIcon sx={{ fontSize: 14, color: '#8b5cf6' }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: '0.55rem' }}>
                        Provider
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 500, color: '#0f172a', fontSize: '0.65rem' }} noWrap>
                        {booking.provider}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>

              {/* Payment */}
              <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                bgcolor: alpha('#f8fafc', 0.8),
                p: 1.5,
                borderRadius: 2,
                border: '1px solid',
                borderColor: alpha('#e2e8f0', 0.5)
              }}>
                <Box>
                  <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: '0.6rem' }}>
                    Total Amount
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1rem', lineHeight: 1.2 }}>
                    {booking.amount}
                  </Typography>
                </Box>
                <Chip
                  label={booking.payment}
                  size="small"
                  sx={{
                    bgcolor: alpha(getStatusColor(booking.payment), 0.1),
                    color: getStatusColor(booking.payment),
                    fontWeight: 600,
                    borderRadius: 1.5,
                    fontSize: '0.6rem',
                    height: 22,
                    border: '1px solid',
                    borderColor: alpha(getStatusColor(booking.payment), 0.2)
                  }}
                />
              </Box>
            </CardContent>

            <CardActions sx={{ p: 2, pt: 0, gap: 1 }}>
              <Button
                fullWidth
                variant="outlined"
                size="small"
                sx={{
                  borderRadius: 1.5,
                  textTransform: 'none',
                  borderColor: '#e2e8f0',
                  color: '#475569',
                  fontSize: '0.75rem',
                  '&:hover': {
                    borderColor: '#4361ee',
                    bgcolor: alpha('#4361ee', 0.04),
                    color: '#4361ee'
                  }
                }}
              >
                Reschedule
              </Button>
              <Button
                fullWidth
                variant="contained"
                size="small"
                sx={{
                  borderRadius: 1.5,
                  textTransform: 'none',
                  bgcolor: getStatusColor(booking.status),
                  fontSize: '0.75rem',
                  '&:hover': {
                    bgcolor: statusColors[booking.status]?.dark || getStatusColor(booking.status)
                  }
                }}
              >
                Track
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  // ============ LIST VIEW ============
  const renderListView = () => (
    <TableContainer 
      component={Paper} 
      sx={{ 
        borderRadius: 3, 
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
        overflowX: 'auto'
      }}
    >
      <Table size={isMobile ? 'small' : 'medium'}>
        <TableHead>
          <TableRow sx={{ bgcolor: alpha('#f8fafc', 0.8) }}>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Booking ID</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Service</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Customer</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Date & Time</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Status</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Amount</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Payment</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredBookings.map((booking, index) => (
            <TableRow 
              key={booking.id}
              hover
              sx={{ 
                '&:last-child td, &:last-child th': { border: 0 },
                '&:hover': { bgcolor: alpha('#4361ee', 0.02) },
                transition: 'all 0.2s ease',
                animation: `fadeIn 0.3s ease ${index * 0.05}s`,
                '@keyframes fadeIn': {
                  '0%': { opacity: 0, transform: 'translateY(5px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' }
                }
              }}
            >
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#4361ee' }}>
                  {booking.id}
                </Typography>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: alpha(getStatusColor(booking.status), 0.12),
                      color: getStatusColor(booking.status),
                      fontSize: '0.85rem'
                    }}
                  >
                    {booking.service.charAt(0)}
                  </Avatar>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {booking.service}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {booking.customer}
                  </Typography>
                  {booking.rating && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                      <StarIcon sx={{ fontSize: 12, color: '#ffb703' }} />
                      <Typography variant="caption" sx={{ fontWeight: 600, color: '#ffb703' }}>
                        {booking.rating}
                      </Typography>
                    </Box>
                  )}
                </Box>
              </TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {booking.date}
                </Typography>
                <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6) }}>
                  {booking.time}
                </Typography>
              </TableCell>
              <TableCell>
                <Chip
                  label={booking.status}
                  size="small"
                  sx={{
                    bgcolor: alpha(getStatusColor(booking.status), 0.12),
                    color: getStatusColor(booking.status),
                    fontWeight: 600,
                    borderRadius: 1.5,
                    fontSize: '0.7rem',
                    height: 24
                  }}
                />
              </TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#0f172a' }}>
                  {booking.amount}
                </Typography>
              </TableCell>
              <TableCell>
                <Chip
                  label={booking.payment}
                  size="small"
                  sx={{
                    bgcolor: alpha(getStatusColor(booking.payment), 0.1),
                    color: getStatusColor(booking.payment),
                    fontWeight: 600,
                    borderRadius: 1.5,
                    fontSize: '0.65rem',
                    height: 22
                  }}
                />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      sx={{ bgcolor: alpha('#4361ee', 0.1) }}
                      onClick={() => onViewDetails?.(booking)}
                    >
                      <VisibilityIcon sx={{ fontSize: 18, color: '#4361ee' }} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Reschedule">
                    <Button
                      size="small"
                      variant="outlined"
                      sx={{
                        minWidth: 'auto',
                        px: 1,
                        py: 0.5,
                        borderRadius: 1.5,
                        fontSize: '0.65rem',
                        borderColor: '#e2e8f0',
                        color: '#475569'
                      }}
                    >
                      Edit
                    </Button>
                  </Tooltip>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  return (
    <Box sx={{ width: '100%',}}>
      {/* Header Section */}
      <Box sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', md: 'center' },
        mb: 4,
        gap: 2
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{
            bgcolor: alpha('#4361ee', 0.1),
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <BookingIcon sx={{ color: '#4361ee', fontSize: 28 }} />
          </Box>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#0f172a' }}>
              My Bookings
            </Typography>
            <Typography variant="body2" sx={{ color: alpha('#1e293b', 0.6) }}>
              Manage and track all your service bookings
            </Typography>
          </Box>
        </Box>

        <Box sx={{
          display: 'flex',
          gap: 1.5,
          width: { xs: '100%', md: 'auto' },
          flexWrap: 'wrap'
        }}>
          {/* View Toggle Buttons */}
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={handleViewChange}
            size="small"
            sx={{
              bgcolor: 'white',
              border: '1px solid #e2e8f0',
              borderRadius: 2,
              '& .MuiToggleButton-root': {
                border: 'none',
                borderRadius: 1.5,
                px: 1.5,
                py: 0.75,
                color: '#64748b',
                '&.Mui-selected': {
                  bgcolor: alpha('#4361ee', 0.1),
                  color: '#4361ee',
                  '&:hover': {
                    bgcolor: alpha('#4361ee', 0.15)
                  }
                }
              }
            }}
          >
            <ToggleButton value="grid" aria-label="grid view">
              <GridViewIcon sx={{ fontSize: 20, mr: 0.5 }} />
              <Typography variant="caption" sx={{ fontWeight: 600, display: { xs: 'none', sm: 'block' } }}>
                Grid
              </Typography>
            </ToggleButton>
            <ToggleButton value="list" aria-label="list view">
              <ViewListIcon sx={{ fontSize: 20, mr: 0.5 }} />
              <Typography variant="caption" sx={{ fontWeight: 600, display: { xs: 'none', sm: 'block' } }}>
                List
              </Typography>
            </ToggleButton>
          </ToggleButtonGroup>

          <Button
            variant="outlined"
            size={isMobile ? 'small' : 'medium'}
            startIcon={<FilterIcon />}
            onClick={onFilter}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              borderColor: '#e2e8f0',
              color: '#475569',
              bgcolor: 'white',
              flex: { xs: 1, md: 'none' },
              px: 2,
              '&:hover': {
                borderColor: '#4361ee',
                bgcolor: alpha('#4361ee', 0.04),
                color: '#4361ee'
              }
            }}
          >
            Filter
          </Button>
          <Button
            variant="contained"
            size={isMobile ? 'small' : 'medium'}
            startIcon={<DownloadIcon />}
            onClick={onExport}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              bgcolor: '#4361ee',
              flex: { xs: 1, md: 'none' },
              px: 2,
              boxShadow: '0 4px 10px rgba(67,97,238,0.2)',
              '&:hover': {
                bgcolor: '#3651d4',
                boxShadow: '0 6px 15px rgba(67,97,238,0.3)'
              }
            }}
          >
            Export
          </Button>
        </Box>
      </Box>

      {/* Status Filter Chips */}
      <Box sx={{
        display: 'flex',
        gap: 1,
        mb: 4,
        flexWrap: 'wrap',
        overflowX: 'auto',
        pb: 0.5,
        '&::-webkit-scrollbar': { height: 4 },
        '&::-webkit-scrollbar-thumb': { bgcolor: '#e2e8f0', borderRadius: 2 }
      }}>
        {statusFilters.map((status) => (
          <Chip
            key={status}
            label={status}
            onClick={() => setSelectedStatus(status.toLowerCase())}
            sx={{
              bgcolor: selectedStatus === status.toLowerCase()
                ? getStatusColor(status === 'All' ? 'Completed' : status)
                : alpha('#f1f5f9', 0.8),
              color: selectedStatus === status.toLowerCase() ? 'white' : '#475569',
              fontWeight: 600,
              borderRadius: 2,
              '&:hover': {
                bgcolor: selectedStatus === status.toLowerCase()
                  ? getStatusColor(status === 'All' ? 'Completed' : status)
                  : alpha('#e2e8f0', 0.8)
              }
            }}
          />
        ))}
      </Box>

      {/* Dynamic View Renderer */}
      {filteredBookings.length > 0 ? (
        viewMode === 'grid' ? renderGridView() : renderListView()
      ) : (
        <Box sx={{ 
          textAlign: 'center', 
          py: 8, 
          bgcolor: 'white', 
          borderRadius: 3, 
          border: '1px solid #e2e8f0' 
        }}>
          <BookingIcon sx={{ fontSize: 48, color: alpha('#4361ee', 0.3), mb: 2 }} />
          <Typography variant="h6" sx={{ color: '#0f172a', fontWeight: 600, mb: 1 }}>
            No Bookings Found
          </Typography>
          <Typography variant="body2" sx={{ color: alpha('#1e293b', 0.6) }}>
            No bookings found for the selected status filter.
          </Typography>
        </Box>
      )}

      {/* Results Count */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6) }}>
          Showing {filteredBookings.length} of {displayBookings.length} bookings
        </Typography>
      </Box>
    </Box>
  );
};

export default BookingsGrid;