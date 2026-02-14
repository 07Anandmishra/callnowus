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
  ToggleButtonGroup,
  LinearProgress
} from '@mui/material';
import {
  Payment as PaymentIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon,
  Receipt as ReceiptIcon,
  Download as DownloadIcon,
  FilterList as FilterIcon,
  GridView as GridViewIcon,
  ViewList as ViewListIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  Visibility as VisibilityIcon,
  GetApp as GetAppIcon,
  Print as PrintIcon,
  Work as WorkIcon,
  Star as StarIcon
} from '@mui/icons-material';

export const PaymentsGrid = ({ payments, onViewInvoice, onDownload, onFilter }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  const paymentStatusColors = {
    'Paid': { bg: '#10b981', light: '#e6f7f0', dark: '#0a7c5a' },
    'Pending': { bg: '#f59e0b', light: '#fff4e5', dark: '#b45309' },
    'Unpaid': { bg: '#ef4444', light: '#ffe5e5', dark: '#b91c1c' },
    'Refunded': { bg: '#8b5cf6', light: '#f0e9ff', dark: '#5b3b8c' },
    'Processing': { bg: '#4361ee', light: '#e9ecff', dark: '#2a3fb0' }
  };

  const getPaymentStatusColor = (status) => {
    return paymentStatusColors[status]?.bg || '#6b7280';
  };

  const periodFilters = ['All', 'This Month', 'Last Month', 'Last 3 Months', 'This Year'];

  // Sample data if not provided
  const defaultPayments = payments || [
    {
      id: 'INV001',
      bookingId: 'BK001',
      service: 'AC Repair',
      date: '15 Feb 2026',
      status: 'Paid',
      amount: '₹899',
      paymentMethod: 'Credit Card',
      transactionId: 'TXN123456789',
      customer: 'Rajesh Kumar',
      dueDate: '15 Feb 2026',
      items: 1
    },
    {
      id: 'INV002',
      bookingId: 'BK002',
      service: 'Plumbing',
      date: '16 Feb 2026',
      status: 'Pending',
      amount: '₹450',
      paymentMethod: 'UPI',
      transactionId: 'TXN987654321',
      customer: 'Priya Sharma',
      dueDate: '18 Feb 2026',
      items: 1
    },
    {
      id: 'INV003',
      bookingId: 'BK003',
      service: 'Electrical',
      date: '17 Feb 2026',
      status: 'Paid',
      amount: '₹650',
      paymentMethod: 'Net Banking',
      transactionId: 'TXN456789123',
      customer: 'Amit Patel',
      dueDate: '17 Feb 2026',
      items: 1
    },
    {
      id: 'INV004',
      bookingId: 'BK004',
      service: 'Carpentry',
      date: '18 Feb 2026',
      status: 'Processing',
      amount: '₹550',
      paymentMethod: 'Debit Card',
      transactionId: 'TXN789123456',
      customer: 'Sunil Kumar',
      dueDate: '20 Feb 2026',
      items: 1
    },
    {
      id: 'INV005',
      bookingId: 'BK005',
      service: 'Painting',
      date: '19 Feb 2026',
      status: 'Unpaid',
      amount: '₹2,500',
      paymentMethod: 'Cash',
      transactionId: '-',
      customer: 'Anita Desai',
      dueDate: '22 Feb 2026',
      items: 1
    },
    {
      id: 'INV006',
      bookingId: 'BK006',
      service: 'AC Installation',
      date: '20 Feb 2026',
      status: 'Paid',
      amount: '₹1,200',
      paymentMethod: 'Credit Card',
      transactionId: 'TXN321654987',
      customer: 'Vikram Singh',
      dueDate: '20 Feb 2026',
      items: 1
    },
  ];

  const displayPayments = payments && payments.length > 0 ? payments : defaultPayments;

  // Calculate summary stats
  const totalRevenue = displayPayments.reduce((sum, p) => sum + parseInt(p.amount.replace('₹', '').replace(',', '')), 0);
  const paidAmount = displayPayments.filter(p => p.status === 'Paid').reduce((sum, p) => sum + parseInt(p.amount.replace('₹', '').replace(',', '')), 0);
  const pendingAmount = displayPayments.filter(p => p.status === 'Pending' || p.status === 'Processing' || p.status === 'Unpaid').reduce((sum, p) => sum + parseInt(p.amount.replace('₹', '').replace(',', '')), 0);
  const paidCount = displayPayments.filter(p => p.status === 'Paid').length;
  const pendingCount = displayPayments.filter(p => p.status === 'Pending' || p.status === 'Processing' || p.status === 'Unpaid').length;

  const handleViewChange = (event, newView) => {
    if (newView !== null) {
      setViewMode(newView);
    }
  };

  const filteredPayments = selectedPeriod === 'all'
    ? displayPayments
    : displayPayments; // Add your period filtering logic here

  // ============ GRID VIEW ============
  const renderGridView = () => (
    <Grid container spacing={3}>
      {filteredPayments.map((payment, index) => (
        <Grid item xs={12} sm={6} lg={4} key={payment.id}>
          <Card
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
            sx={{
              borderRadius: 3,
              bgcolor: 'white',
              border: '1px solid',
              borderColor: hoveredCard === index ? alpha(getPaymentStatusColor(payment.status), 0.3) : '#e2e8f0',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'visible',
              boxShadow: hoveredCard === index
                ? `0 20px 30px -10px ${alpha(getPaymentStatusColor(payment.status), 0.2)}`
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
                label={payment.status}
                size="small"
                sx={{
                  bgcolor: getPaymentStatusColor(payment.status),
                  color: 'white',
                  fontWeight: 600,
                  borderRadius: 1.5,
                  fontSize: '0.7rem',
                  height: 24,
                  boxShadow: `0 4px 8px ${alpha(getPaymentStatusColor(payment.status), 0.3)}`
                }}
              />
            </Box>

            {/* Invoice Header */}
            <Box sx={{
              p: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px dashed',
              borderColor: alpha('#e2e8f0', 0.7)
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ bgcolor: alpha(getPaymentStatusColor(payment.status), 0.1), p: 0.5, borderRadius: 1.5 }}>
                  <ReceiptIcon sx={{ color: getPaymentStatusColor(payment.status), fontSize: 16 }} />
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: '0.6rem' }}>
                    Invoice
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '0.8rem' }}>
                    {payment.id}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 0.5 }}>
                <Tooltip title="Download">
                  <IconButton
                    size="small"
                    sx={{ bgcolor: alpha('#4361ee', 0.1), '&:hover': { bgcolor: alpha('#4361ee', 0.2) } }}
                    onClick={() => onDownload?.(payment)}
                  >
                    <GetAppIcon sx={{ fontSize: 16, color: '#4361ee' }} />
                  </IconButton>
                </Tooltip>
                <Tooltip title="View">
                  <IconButton
                    size="small"
                    sx={{ bgcolor: alpha('#f72585', 0.1), '&:hover': { bgcolor: alpha('#f72585', 0.2) } }}
                    onClick={() => onViewInvoice?.(payment)}
                  >
                    <VisibilityIcon sx={{ fontSize: 16, color: '#f72585' }} />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            <CardContent sx={{ p: 2 }}>
              {/* Service & Customer */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Avatar
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: alpha(getPaymentStatusColor(payment.status), 0.12),
                    color: getPaymentStatusColor(payment.status),
                    fontSize: '1.2rem',
                    border: '2px solid',
                    borderColor: alpha(getPaymentStatusColor(payment.status), 0.2)
                  }}
                >
                  {payment.service.charAt(0)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '0.95rem' }}>
                    {payment.service}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <PersonIcon sx={{ fontSize: 12, color: alpha('#1e293b', 0.5) }} />
                    <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.7), fontWeight: 500 }}>
                      {payment.customer}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Payment Details Grid */}
              <Grid container spacing={1} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <CalendarIcon sx={{ fontSize: 14, color: '#4361ee' }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: '0.55rem' }}>
                        Date
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, color: '#0f172a', fontSize: '0.7rem', display: 'block' }}>
                        {payment.date}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <TimeIcon sx={{ fontSize: 14, color: '#f59e0b' }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: '0.55rem' }}>
                        Due Date
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, color: '#0f172a', fontSize: '0.7rem', display: 'block' }}>
                        {payment.dueDate}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <ReceiptIcon sx={{ fontSize: 14, color: '#8b5cf6' }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: '0.55rem' }}>
                        Transaction ID
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 500, color: '#0f172a', fontSize: '0.65rem' }} noWrap>
                        {payment.transactionId}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>

              {/* Amount & Payment Method */}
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
                    Amount
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1rem', lineHeight: 1.2 }}>
                    {payment.amount}
                  </Typography>
                </Box>
                <Chip
                  label={payment.paymentMethod}
                  size="small"
                  sx={{
                    bgcolor: alpha(getPaymentStatusColor(payment.status), 0.1),
                    color: getPaymentStatusColor(payment.status),
                    fontWeight: 600,
                    borderRadius: 1.5,
                    fontSize: '0.6rem',
                    height: 22
                  }}
                />
              </Box>
            </CardContent>

            <CardActions sx={{ p: 2, pt: 0, gap: 1 }}>
              <Button
                fullWidth
                variant="outlined"
                size="small"
                startIcon={<PrintIcon />}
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
                Print
              </Button>
              <Button
                fullWidth
                variant="contained"
                size="small"
                startIcon={<GetAppIcon />}
                sx={{
                  borderRadius: 1.5,
                  textTransform: 'none',
                  bgcolor: getPaymentStatusColor(payment.status),
                  fontSize: '0.75rem',
                  '&:hover': {
                    bgcolor: paymentStatusColors[payment.status]?.dark || getPaymentStatusColor(payment.status)
                  }
                }}
                onClick={() => onDownload?.(payment)}
              >
                Invoice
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
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Invoice ID</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Service</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Customer</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Date</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Due Date</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Status</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Amount</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Payment Method</TableCell>
            <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredPayments.map((payment, index) => (
            <TableRow
              key={payment.id}
              hover
              sx={{
                '&:last-child td, &:last-child th': { border: 0 },
                '&:hover': { bgcolor: alpha('#f72585', 0.02) },
                transition: 'all 0.2s ease',
                animation: `fadeIn 0.3s ease ${index * 0.05}s`,
                '@keyframes fadeIn': {
                  '0%': { opacity: 0, transform: 'translateY(5px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' }
                }
              }}
            >
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#f72585' }}>
                  {payment.id}
                </Typography>
                <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5) }}>
                  {payment.bookingId}
                </Typography>
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: alpha(getPaymentStatusColor(payment.status), 0.12),
                      color: getPaymentStatusColor(payment.status),
                      fontSize: '0.85rem'
                    }}
                  >
                    {payment.service.charAt(0)}
                  </Avatar>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {payment.service}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {payment.customer}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {payment.date}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ color: payment.dueDate < '18 Feb 2026' ? '#ef4444' : '#0f172a' }}>
                  {payment.dueDate}
                </Typography>
              </TableCell>
              <TableCell>
                <Chip
                  label={payment.status}
                  size="small"
                  sx={{
                    bgcolor: alpha(getPaymentStatusColor(payment.status), 0.12),
                    color: getPaymentStatusColor(payment.status),
                    fontWeight: 600,
                    borderRadius: 1.5,
                    fontSize: '0.7rem',
                    height: 24
                  }}
                />
              </TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#0f172a' }}>
                  {payment.amount}
                </Typography>
              </TableCell>
              <TableCell>
                <Chip
                  label={payment.paymentMethod}
                  size="small"
                  sx={{
                    bgcolor: alpha('#f1f5f9', 0.8),
                    color: '#475569',
                    fontWeight: 500,
                    borderRadius: 1.5,
                    fontSize: '0.65rem',
                    height: 22
                  }}
                />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <Tooltip title="View Invoice">
                    <IconButton
                      size="small"
                      sx={{ bgcolor: alpha('#f72585', 0.1) }}
                      onClick={() => onViewInvoice?.(payment)}
                    >
                      <VisibilityIcon sx={{ fontSize: 18, color: '#f72585' }} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Download">
                    <IconButton
                      size="small"
                      sx={{ bgcolor: alpha('#4361ee', 0.1) }}
                      onClick={() => onDownload?.(payment)}
                    >
                      <GetAppIcon sx={{ fontSize: 18, color: '#4361ee' }} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Print">
                    <IconButton
                      size="small"
                      sx={{ bgcolor: alpha('#10b981', 0.1) }}
                    >
                      <PrintIcon sx={{ fontSize: 18, color: '#10b981' }} />
                    </IconButton>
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
    <Box sx={{ width: '100%', py: 2 }}>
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
            bgcolor: alpha('#f72585', 0.1),
            p: 1.5,
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <PaymentIcon sx={{ color: '#f72585', fontSize: 28 }} />
          </Box>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#0f172a' }}>
              Payments & Invoices
            </Typography>
            <Typography variant="body2" sx={{ color: alpha('#1e293b', 0.6) }}>
              Track your payments and download invoices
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
                  bgcolor: alpha('#f72585', 0.1),
                  color: '#f72585',
                  '&:hover': {
                    bgcolor: alpha('#f72585', 0.15)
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
                borderColor: '#f72585',
                bgcolor: alpha('#f72585', 0.04),
                color: '#f72585'
              }
            }}
          >
            Filter
          </Button>
          <Button
            variant="contained"
            size={isMobile ? 'small' : 'medium'}
            startIcon={<DownloadIcon />}
            onClick={onDownload}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              bgcolor: '#f72585',
              flex: { xs: 1, md: 'none' },
              px: 2,
              boxShadow: '0 4px 10px rgba(247,37,133,0.2)',
              '&:hover': {
                bgcolor: '#d61e6b',
                boxShadow: '0 6px 15px rgba(247,37,133,0.3)'
              }
            }}
          >
            Download All
          </Button>
        </Box>
      </Box>

      {/* Payment Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: 'white',
              border: '1px solid',
              borderColor: alpha('#e2e8f0', 0.8),
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.04)',
                borderColor: alpha('#4361ee', 0.3)
              }
            }}
          >
            <Box sx={{ bgcolor: alpha('#4361ee', 0.1), p: 1.2, borderRadius: 2, display: 'flex' }}>
              <PaymentIcon sx={{ color: '#4361ee', fontSize: 24 }} />
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6), fontSize: '0.65rem' }}>
                Total Revenue
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1.1rem' }}>
                ₹{totalRevenue.toLocaleString()}
              </Typography>
              <Typography variant="caption" sx={{ color: '#10b981', fontSize: '0.6rem', fontWeight: 600 }}>
                ↑ 12.5% vs last month
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: 'white',
              border: '1px solid',
              borderColor: alpha('#e2e8f0', 0.8),
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.04)',
                borderColor: alpha('#10b981', 0.3)
              }
            }}
          >
            <Box sx={{ bgcolor: alpha('#10b981', 0.1), p: 1.2, borderRadius: 2, display: 'flex' }}>
              <CheckCircleIcon sx={{ color: '#10b981', fontSize: 24 }} />
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6), fontSize: '0.65rem' }}>
                Paid Amount
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1.1rem' }}>
                ₹{paidAmount.toLocaleString()}
              </Typography>
              <Typography variant="caption" sx={{ color: '#10b981', fontSize: '0.6rem', fontWeight: 600 }}>
                {paidCount} transactions
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: 'white',
              border: '1px solid',
              borderColor: alpha('#e2e8f0', 0.8),
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.04)',
                borderColor: alpha('#f59e0b', 0.3)
              }
            }}
          >
            <Box sx={{ bgcolor: alpha('#f59e0b', 0.1), p: 1.2, borderRadius: 2, display: 'flex' }}>
              <PendingIcon sx={{ color: '#f59e0b', fontSize: 24 }} />
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6), fontSize: '0.65rem' }}>
                Pending Amount
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1.1rem' }}>
                ₹{pendingAmount.toLocaleString()}
              </Typography>
              <Typography variant="caption" sx={{ color: '#f59e0b', fontSize: '0.6rem', fontWeight: 600 }}>
                {pendingCount} pending
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: 'white',
              border: '1px solid',
              borderColor: alpha('#e2e8f0', 0.8),
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.04)',
                borderColor: alpha('#8b5cf6', 0.3)
              }
            }}
          >
            <Box sx={{ bgcolor: alpha('#8b5cf6', 0.1), p: 1.2, borderRadius: 2, display: 'flex' }}>
              <ReceiptIcon sx={{ color: '#8b5cf6', fontSize: 24 }} />
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6), fontSize: '0.65rem' }}>
                Invoices
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1.1rem' }}>
                {displayPayments.length}
              </Typography>
              <Typography variant="caption" sx={{ color: '#8b5cf6', fontSize: '0.6rem', fontWeight: 600 }}>
                This month
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Period Filter */}
      <Box sx={{
        display: 'flex',
        gap: 1,
        mb: 3,
        flexWrap: 'wrap',
        overflowX: 'auto',
        pb: 0.5,
        '&::-webkit-scrollbar': { height: 4 },
        '&::-webkit-scrollbar-thumb': { bgcolor: '#e2e8f0', borderRadius: 2 }
      }}>
        {periodFilters.map((period) => (
          <Chip
            key={period}
            label={period}
            onClick={() => setSelectedPeriod(period.toLowerCase())}
            sx={{
              bgcolor: selectedPeriod === period.toLowerCase() ? '#f72585' : alpha('#f1f5f9', 0.8),
              color: selectedPeriod === period.toLowerCase() ? 'white' : '#475569',
              fontWeight: 600,
              borderRadius: 2,
              '&:hover': {
                bgcolor: selectedPeriod === period.toLowerCase() ? '#d61e6b' : alpha('#e2e8f0', 0.8),
              }
            }}
          />
        ))}
      </Box>

      {/* Dynamic View Renderer */}
      {filteredPayments.length > 0 ? (
        viewMode === 'grid' ? renderGridView() : renderListView()
      ) : (
        <Box sx={{
          textAlign: 'center',
          py: 8,
          bgcolor: 'white',
          borderRadius: 3,
          border: '1px solid #e2e8f0'
        }}>
          <PaymentIcon sx={{ fontSize: 48, color: alpha('#f72585', 0.3), mb: 2 }} />
          <Typography variant="h6" sx={{ color: '#0f172a', fontWeight: 600, mb: 1 }}>
            No Payments Found
          </Typography>
          <Typography variant="body2" sx={{ color: alpha('#1e293b', 0.6) }}>
            No payment records found for the selected period.
          </Typography>
        </Box>
      )}

      {/* Results Count */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6) }}>
          Showing {filteredPayments.length} of {displayPayments.length} invoices
        </Typography>
      </Box>
    </Box>
  );
};

export default PaymentsGrid;