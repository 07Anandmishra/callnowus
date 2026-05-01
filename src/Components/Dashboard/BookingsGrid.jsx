import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Grid,
  Card,
  CardContent,
  alpha,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Download as DownloadIcon,
  MoreVert as MoreVertIcon,
  Visibility as VisibilityIcon,
  Print as PrintIcon,
  Cancel as CancelIcon,
  CalendarToday as CalendarIcon,
  LocationOn as LocationIcon,
  Person as PersonIcon
} from '@mui/icons-material';

const BookingsGrid = ({ bookings = [], onViewDetails, onFilter, onExport }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const handleMenuClick = (event, booking) => {
    setAnchorEl(event.currentTarget);
    setSelectedBooking(booking);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedBooking(null);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return '#10b981';
      case 'pending': return '#f59e0b';
      case 'confirmed': return '#4361ee';
      case 'in progress': return '#8b5cf6';
      case 'scheduled': return '#4cc9f0';
      case 'cancelled': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'paid': return '#10b981';
      case 'pending': return '#f59e0b';
      case 'unpaid': return '#ef4444';
      default: return '#6b7280';
    }
  };

  if (isMobile) {
    return (
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#0f172a' }}>
            My Bookings
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              size="small"
              sx={{
                bgcolor: alpha('#4361ee', 0.1),
                color: '#4361ee',
                '&:hover': { bgcolor: alpha('#4361ee', 0.2) }
              }}
              onClick={onFilter}
            >
              <FilterIcon />
            </IconButton>
            <IconButton
              size="small"
              sx={{
                bgcolor: alpha('#4361ee', 0.1),
                color: '#4361ee',
                '&:hover': { bgcolor: alpha('#4361ee', 0.2) }
              }}
              onClick={onExport}
            >
              <DownloadIcon />
            </IconButton>
          </Box>
        </Box>

        <TextField
          fullWidth
          size="small"
          placeholder="Search bookings..."
          sx={{ mb: 3 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#64748b' }} />
              </InputAdornment>
            ),
            sx: { borderRadius: 3 }
          }}
        />

        <Grid container spacing={2}>
          {bookings.map((booking) => (
            <Grid item xs={12} key={booking.id}>
              <Card
                elevation={0}
                sx={{
                  borderRadius: 3,
                  border: '1px solid #e2e8f0',
                  position: 'relative',
                  '&:hover': {
                    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                    borderColor: alpha('#4361ee', 0.3)
                  }
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#4361ee' }}>
                      {booking.id}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuClick(e, booking)}
                    >
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1rem', mb: 1.5 }}>
                    {booking.service}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <CalendarIcon sx={{ color: '#64748b', fontSize: 16 }} />
                    <Typography variant="caption" sx={{ color: '#64748b' }}>
                      {booking.date}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <LocationIcon sx={{ color: '#64748b', fontSize: 16 }} />
                    <Typography variant="caption" sx={{ color: '#64748b' }}>
                      Service Location
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Chip
                        label={booking.status}
                        size="small"
                        sx={{
                          bgcolor: alpha(getStatusColor(booking.status), 0.1),
                          color: getStatusColor(booking.status),
                          fontWeight: 700,
                          fontSize: '0.7rem',
                          height: 24
                        }}
                      />
                      <Chip
                        label={booking.payment}
                        size="small"
                        sx={{
                          ml: 1,
                          bgcolor: alpha(getPaymentStatusColor(booking.payment), 0.1),
                          color: getPaymentStatusColor(booking.payment),
                          fontWeight: 700,
                          fontSize: '0.7rem',
                          height: 24
                        }}
                      />
                    </Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a' }}>
                      {booking.amount}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            sx: {
              borderRadius: 2,
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              minWidth: 180
            }
          }}
        >
          <MenuItem onClick={() => { onViewDetails?.(selectedBooking); handleMenuClose(); }}>
            <VisibilityIcon sx={{ mr: 1, fontSize: 18, color: '#4361ee' }} />
            View Details
          </MenuItem>
          <MenuItem onClick={handleMenuClose}>
            <PrintIcon sx={{ mr: 1, fontSize: 18, color: '#64748b' }} />
            Print
          </MenuItem>
          <MenuItem onClick={handleMenuClose} sx={{ color: '#ef4444' }}>
            <CancelIcon sx={{ mr: 1, fontSize: 18, color: '#ef4444' }} />
            Cancel Booking
          </MenuItem>
        </Menu>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
          My Bookings
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<FilterIcon />}
            onClick={onFilter}
            sx={{
              borderRadius: 3,
              textTransform: 'none',
              borderColor: '#e2e8f0',
              color: '#475569',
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
            startIcon={<DownloadIcon />}
            onClick={onExport}
            sx={{
              borderRadius: 3,
              textTransform: 'none',
              bgcolor: '#4361ee',
              '&:hover': { bgcolor: '#3651d4' }
            }}
          >
            Export
          </Button>
        </Box>
      </Box>

      <TextField
        fullWidth
        size="small"
        placeholder="Search bookings by ID, service, or date..."
        sx={{ mb: 3, maxWidth: 400 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#64748b' }} />
            </InputAdornment>
          ),
          sx: { borderRadius: 3 }
        }}
      />

      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          border: '1px solid #e2e8f0',
          overflow: 'hidden'
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: alpha('#f8fafc', 0.8) }}>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Booking ID</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Service</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Date</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Amount</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Payment</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow
                  key={booking.id}
                  hover
                  sx={{
                    '&:hover': { bgcolor: alpha('#4361ee', 0.02) },
                    transition: 'all 0.2s ease'
                  }}
                >
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#4361ee' }}>
                      {booking.id}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500, color: '#1e293b' }}>
                      {booking.service}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#64748b' }}>
                      {booking.date}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={booking.status}
                      size="small"
                      sx={{
                        bgcolor: alpha(getStatusColor(booking.status), 0.1),
                        color: getStatusColor(booking.status),
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        height: 26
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
                        bgcolor: alpha(getPaymentStatusColor(booking.payment), 0.1),
                        color: getPaymentStatusColor(booking.payment),
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        height: 26
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      size="small"
                      onClick={() => onViewDetails?.(booking)}
                      sx={{
                        color: '#4361ee',
                        bgcolor: alpha('#4361ee', 0.1),
                        '&:hover': { bgcolor: alpha('#4361ee', 0.2) }
                      }}
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default BookingsGrid;