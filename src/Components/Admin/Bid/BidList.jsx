import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Alert,
  CircularProgress,
  TablePagination,
  Card,
  CardContent,
  Grid,
  Divider,
  Snackbar,
  LinearProgress,
  Tooltip
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
  AttachMoney as MoneyIcon,
  Person as PersonIcon,
  LocationOn as LocationIcon,
  CalendarToday as CalendarIcon,
  Visibility as VisibilityIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../Context/AuthContext';
import axiosInstance from '../../../utils/axiosConfig';

const BidList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [addDialog, setAddDialog] = useState(false);
  const [viewDialog, setViewDialog] = useState(false);
  const [selectedBid, setSelectedBid] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);
  
  // Form state for add bid
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });

  // Responsive breakpoints
  const isMobile = window.innerWidth < 600;

  // Fetch bids from API
  const fetchBids = async (pageNum = 1, search = '') => {
    setLoading(true);
    setError('');
    try {
      let url = `/bids-list?per_page=${rowsPerPage}&page=${pageNum}`;
      if (search) {
        url += `&search=${search}`;
      }
      
      const response = await axiosInstance.get(url);
      
      if (response.data && response.data.data) {
        setBids(response.data.data);
        setTotalItems(response.data.pagination?.total_items || response.data.data.length);
      } else if (Array.isArray(response.data)) {
        setBids(response.data);
        setTotalItems(response.data.length);
      }
    } catch (err) {
      console.error('Error fetching bids:', err);
      setError(err.response?.data?.message || 'Failed to load bids. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBids(1);
  }, [rowsPerPage]);

  // Handle search with debounce
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm) {
        fetchBids(1, searchTerm);
      } else {
        fetchBids(1);
      }
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleAddBid = () => {
    setFormData({ title: '', description: '' });
    setAddDialog(true);
  };

  const handleViewBid = (bid) => {
    setSelectedBid(bid);
    setViewDialog(true);
  };

  const handleSubmitBid = async () => {
    if (!formData.title.trim()) {
      setError('Please enter a bid title');
      return;
    }
    
    setSubmitting(true);
    try {
      const response = await axiosInstance.post('/create-bid', {
        title: formData.title,
        description: formData.description
      });
      
      if (response.data) {
        setSuccess('Bid created successfully!');
        setAddDialog(false);
        fetchBids(1, searchTerm);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Error creating bid:', err);
      setError(err.response?.data?.message || 'Failed to create bid');
      setTimeout(() => setError(''), 3000);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    fetchBids(newPage + 1, searchTerm);
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0);
    fetchBids(1, searchTerm);
  };

  const handleRefresh = () => {
    fetchBids(page + 1, searchTerm);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 1: return { bg: '#e6f4ea', color: '#34a853', label: 'Active' };
      case 2: return { bg: '#fef7e0', color: '#fbbc04', label: 'Pending' };
      case 3: return { bg: '#fce8e6', color: '#ea4335', label: 'Closed' };
      default: return { bg: '#f0f0f0', color: '#666', label: 'Inactive' };
    }
  };

  // Desktop Table View
  const DesktopTableView = () => (
    <TableContainer component={Paper} sx={{ borderRadius: '10px', overflowX: 'auto' }}>
      <Table size="small">
        <TableHead sx={{ backgroundColor: '#f8f9fa' }}>
          <TableRow>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>ID</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Bid Amount</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Provider</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Address</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Closing Date</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Status</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Bids Received</TableCell>
            <TableCell align="center" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {bids.map((bid) => {
            const statusInfo = getStatusColor(bid.status);
            return (
              <TableRow key={bid.id} hover>
                <TableCell sx={{ fontSize: '0.75rem' }}>#{bid.id}</TableCell>
                <TableCell>
                  <Typography sx={{ fontWeight: 600, fontSize: '0.75rem', color: '#1a73e8' }}>
                    ₮{bid.amount?.toLocaleString() || 'N/A'}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <PersonIcon sx={{ fontSize: '14px', color: '#666' }} />
                    <Typography sx={{ fontSize: '0.75rem' }}>
                      {bid.provider_name || 'N/A'}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LocationIcon sx={{ fontSize: '14px', color: '#666' }} />
                    <Typography sx={{ fontSize: '0.75rem' }}>
                      {bid.address || 'N/A'}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <CalendarIcon sx={{ fontSize: '14px', color: '#666' }} />
                    <Typography sx={{ fontSize: '0.75rem' }}>
                      {formatDate(bid.closing_date)}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={statusInfo.label}
                    size="small"
                    sx={{
                      backgroundColor: statusInfo.bg,
                      color: statusInfo.color,
                      fontSize: '0.65rem',
                      height: '22px'
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={bid.bidvalues?.length || 0}
                    size="small"
                    sx={{
                      backgroundColor: '#e8f0fe',
                      color: '#1a73e8',
                      fontSize: '0.65rem',
                      height: '22px',
                      fontWeight: 600
                    }}
                  />
                </TableCell>
                <TableCell align="center">
                  <Tooltip title="View Details">
                    <IconButton 
                      size="small" 
                      onClick={() => handleViewBid(bid)} 
                      sx={{ color: '#1a73e8' }}
                    >
                      <VisibilityIcon sx={{ fontSize: '16px' }} />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );

  // Mobile Card View
  const MobileCardView = () => (
    <Grid container spacing={2}>
      {bids.map((bid) => {
        const statusInfo = getStatusColor(bid.status);
        return (
          <Grid item xs={12} key={bid.id}>
            <Card sx={{ borderRadius: '10px' }}>
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, fontSize: '0.9rem' }}>
                    Bid #{bid.id}
                  </Typography>
                  <Chip
                    label={statusInfo.label}
                    size="small"
                    sx={{
                      backgroundColor: statusInfo.bg,
                      color: statusInfo.color,
                      fontSize: '0.65rem',
                      height: '22px'
                    }}
                  />
                </Box>
                
                <Divider sx={{ my: 1 }} />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                    Bid Amount
                  </Typography>
                  <Typography sx={{ fontWeight: 600, fontSize: '0.8rem', color: '#1a73e8' }}>
                    ₮{bid.amount?.toLocaleString() || 'N/A'}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                    Provider
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem' }}>
                    {bid.provider_name || 'N/A'}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                    Address
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem' }}>
                    {bid.address || 'N/A'}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                    Closing Date
                  </Typography>
                  <Typography sx={{ fontSize: '0.7rem' }}>
                    {formatDate(bid.closing_date)}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                    Bids Received
                  </Typography>
                  <Chip
                    label={bid.bidvalues?.length || 0}
                    size="small"
                    sx={{
                      backgroundColor: '#e8f0fe',
                      color: '#1a73e8',
                      fontSize: '0.65rem',
                      height: '20px'
                    }}
                  />
                </Box>
                
                <Button
                  fullWidth
                  size="small"
                  startIcon={<VisibilityIcon />}
                  onClick={() => handleViewBid(bid)}
                  sx={{ mt: 1, color: '#1a73e8', textTransform: 'none' }}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );

  return (
    <Box>
      {/* Header */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        mb: 2,
        flexDirection: isMobile ? 'column' : 'row',
        gap: isMobile ? 2 : 0
      }}>
        <Typography variant="h5" sx={{ fontWeight: 600, fontSize: '1.5rem' }}>
          Bid Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, width: isMobile ? '100%' : 'auto' }}>
          <TextField
            size="small"
            placeholder="Search bids..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ fontSize: '18px' }} />
                </InputAdornment>
              ),
            }}
            sx={{ width: isMobile ? '100%' : 250 }}
          />
          <IconButton onClick={handleRefresh} size="small" sx={{ border: '1px solid #e0e0e0', borderRadius: '8px' }}>
            <RefreshIcon sx={{ fontSize: '18px' }} />
          </IconButton>
          <Button 
            variant="contained" 
            startIcon={<AddIcon />}
            onClick={handleAddBid}
            sx={{ 
              backgroundColor: '#1a73e8',
              textTransform: 'none',
              '&:hover': { backgroundColor: '#0d62d9' }
            }}
          >
            Create Bid
          </Button>
        </Box>
      </Box>

      {/* Success Snackbar */}
      <Snackbar
        open={!!success}
        autoHideDuration={3000}
        onClose={() => setSuccess('')}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert severity="success" sx={{ borderRadius: '8px' }}>
          {success}
        </Alert>
      </Snackbar>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: '8px' }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}>
          <CircularProgress />
        </Box>
      ) : bids.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center', borderRadius: '10px' }}>
          <Typography variant="body1" color="text.secondary">
            No bids found
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddBid}
            sx={{ mt: 2, backgroundColor: '#1a73e8' }}
          >
            Create Your First Bid
          </Button>
        </Paper>
      ) : (
        <>
          {isMobile ? <MobileCardView /> : <DesktopTableView />}
          
          <TablePagination
            component="div"
            count={totalItems}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[5, 10, 25, 50]}
            sx={{
              mt: 2,
              '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                fontSize: '0.75rem'
              }
            }}
          />
        </>
      )}

      {/* Add Bid Dialog */}
      <Dialog open={addDialog} onClose={() => setAddDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontSize: '1.1rem', py: 1.5 }}>
          Create New Bid
          <IconButton
            onClick={() => setAddDialog(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
            size="small"
          >
            <CloseIcon sx={{ fontSize: '18px' }} />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Bid Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            margin="normal"
            size="small"
            required
            autoFocus
          />
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            margin="normal"
            size="small"
            placeholder="Enter bid details, requirements, or specifications..."
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setAddDialog(false)} size="small">Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleSubmitBid} 
            size="small"
            disabled={submitting}
            sx={{ backgroundColor: '#1a73e8' }}
          >
            {submitting ? <CircularProgress size={20} /> : 'Create Bid'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Bid Details Dialog */}
      <Dialog open={viewDialog} onClose={() => setViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontSize: '1.1rem', py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Bid Details
          <IconButton onClick={() => setViewDialog(false)} size="small">
            <CloseIcon sx={{ fontSize: '18px' }} />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {selectedBid && (
            <Box>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">Bid ID</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500, mb: 1 }}>#{selectedBid.id}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">Status</Typography>
                  <Chip
                    label={getStatusColor(selectedBid.status).label}
                    size="small"
                    sx={{
                      backgroundColor: getStatusColor(selectedBid.status).bg,
                      color: getStatusColor(selectedBid.status).color,
                      mt: 0.5
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">Bid Amount</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#1a73e8' }}>
                    ₮{selectedBid.amount?.toLocaleString() || 'N/A'}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">Provider</Typography>
                  <Typography variant="body1">{selectedBid.provider_name || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">Address</Typography>
                  <Typography variant="body1">{selectedBid.address || 'N/A'}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">Closing Date</Typography>
                  <Typography variant="body1">{formatDate(selectedBid.closing_date)}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">Created At</Typography>
                  <Typography variant="body2">{formatDate(selectedBid.created_at)}</Typography>
                </Grid>
                
                {/* Bid Values Section */}
                {selectedBid.bidvalues && selectedBid.bidvalues.length > 0 && (
                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                      Submitted Bids ({selectedBid.bidvalues.length})
                    </Typography>
                    <TableContainer component={Paper} variant="outlined">
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>User</TableCell>
                            <TableCell align="right">Amount</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Date</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {selectedBid.bidvalues.map((bidValue) => (
                            <TableRow key={bidValue.id}>
                              <TableCell>{bidValue.username || `User #${bidValue.user_id}`}</TableCell>
                              <TableCell align="right" sx={{ fontWeight: 600, color: '#1a73e8' }}>
                                ₮{bidValue.amount?.toLocaleString()}
                              </TableCell>
                              <TableCell>{bidValue.description || 'N/A'}</TableCell>
                              <TableCell>{formatDate(bidValue.created_at)}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>
                )}
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BidList;