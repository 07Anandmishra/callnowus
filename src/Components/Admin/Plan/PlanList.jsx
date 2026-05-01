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
  Switch,
  FormControlLabel,
  MenuItem,
  Select,
  FormControl,
  InputLabel
} from '@mui/material';
import {
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Close as CloseIcon,
  Add as AddIcon,
  Refresh as RefreshIcon,
  MonetizationOn as MoneyIcon,
  Timer as TimerIcon,
  TrendingUp as TrendingUpIcon
} from '@mui/icons-material';
import axiosInstance from '../../../utils/axiosConfig';
import { useAuth } from '../../../Context/AuthContext';

const PlanList = () => {
  const { user } = useAuth();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [editDialog, setEditDialog] = useState(false);
  const [addDialog, setAddDialog] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [orderBy, setOrderBy] = useState('asc');
  
  // Form state for add/edit
  const [formData, setFormData] = useState({
    title: '',
    identifier: '',
    amount: '',
    duration: '',
    plan_type: '',
    type: 'weekly',
    trial_period: 7,
    plan_limitation: ''
  });

  // Responsive breakpoints
  const isMobile = window.innerWidth < 600;

  // Fetch plans from API
  const fetchPlans = async (pageNum = 1, search = '', order = orderBy) => {
    setLoading(true);
    setError('');
    try {
      let url = `/plan-list?orderby=${order}&per_page=${rowsPerPage}&page=${pageNum}`;
      if (search) {
        url += `&search=${search}`;
      }
      
      const response = await axiosInstance.get(url);
      
      if (response.data && response.data.data) {
        setPlans(response.data.data);
        setTotalItems(response.data.pagination.total_items);
        setTotalPages(response.data.pagination.totalPages);
        setCurrentPage(response.data.pagination.currentPage);
      }
    } catch (err) {
      console.error('Error fetching plans:', err);
      setError(err.response?.data?.message || 'Failed to load plans. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans(1);
  }, [rowsPerPage, orderBy]);

  // Handle search with debounce
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm) {
        fetchPlans(1, searchTerm);
      } else {
        fetchPlans(1);
      }
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleAddPlan = () => {
    setFormData({
      title: '',
      identifier: '',
      amount: '',
      duration: '',
      plan_type: '',
      type: 'weekly',
      trial_period: 7,
      plan_limitation: ''
    });
    setAddDialog(true);
  };

  const handleEdit = (plan) => {
    setSelectedPlan(plan);
    setFormData({
      title: plan.title || '',
      identifier: plan.identifier || '',
      amount: plan.amount || '',
      duration: plan.duration || '',
      plan_type: plan.plan_type || '',
      type: plan.type || 'weekly',
      trial_period: plan.trial_period || 7,
      plan_limitation: plan.plan_limitation || ''
    });
    setEditDialog(true);
  };

  const handleDelete = (plan) => {
    setSelectedPlan(plan);
    setDeleteDialog(true);
  };

  const handleSavePlan = async () => {
    try {
      const planData = {
        title: formData.title,
        identifier: formData.identifier,
        amount: parseFloat(formData.amount),
        duration: formData.duration || null,
        plan_type: formData.plan_type || null,
        type: formData.type,
        trial_period: parseInt(formData.trial_period),
        plan_limitation: formData.plan_limitation || null
      };
      
      let response;
      if (editDialog) {
        response = await axiosInstance.put(`/plan/${selectedPlan.id}`, planData);
      } else {
        response = await axiosInstance.post('/plan', planData);
      }
      
      if (response.data) {
        setSuccess(editDialog ? 'Plan updated successfully!' : 'Plan added successfully!');
        fetchPlans(currentPage, searchTerm);
        setEditDialog(false);
        setAddDialog(false);
        setSelectedPlan(null);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Error saving plan:', err);
      setError(err.response?.data?.message || 'Failed to save plan');
      setTimeout(() => setError(''), 3000);
    }
  };

  const confirmDelete = async () => {
    try {
      const response = await axiosInstance.delete(`/plan/${selectedPlan.id}`);
      if (response.data) {
        setSuccess('Plan deleted successfully!');
        fetchPlans(currentPage, searchTerm);
        setDeleteDialog(false);
        setSelectedPlan(null);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Error deleting plan:', err);
      setError(err.response?.data?.message || 'Failed to delete plan');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    fetchPlans(newPage + 1, searchTerm);
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0);
    fetchPlans(1, searchTerm);
  };

  const handleRefresh = () => {
    fetchPlans(currentPage, searchTerm);
  };

  const handleOrderChange = (event) => {
    setOrderBy(event.target.value);
    setPage(0);
    fetchPlans(1, searchTerm, event.target.value);
  };

  // Format currency
  const formatCurrency = (amount) => {
    if (amount === 0) return 'Free';
    return `₮${amount.toLocaleString()}`;
  };

  // Get plan type color
  const getPlanTypeColor = (type) => {
    switch(type?.toLowerCase()) {
      case 'weekly': return '#1a73e8';
      case 'monthly': return '#34a853';
      case 'yearly': return '#fbbc04';
      default: return '#666';
    }
  };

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
          Plan Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, width: isMobile ? '100%' : 'auto' }}>
          <FormControl size="small" sx={{ minWidth: 100 }}>
            <Select
              value={orderBy}
              onChange={handleOrderChange}
              displayEmpty
            >
              <MenuItem value="asc">Ascending</MenuItem>
              <MenuItem value="desc">Descending</MenuItem>
            </Select>
          </FormControl>
          <TextField
            size="small"
            placeholder="Search plans..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ fontSize: '18px' }} />
                </InputAdornment>
              ),
            }}
            sx={{ width: isMobile ? '100%' : 200 }}
          />
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddPlan}
            sx={{ 
              backgroundColor: '#1a73e8',
              textTransform: 'none',
              '&:hover': { backgroundColor: '#0d62d9' }
            }}
          >
            Add Plan
          </Button>
          <IconButton onClick={handleRefresh} size="small" sx={{ border: '1px solid #e0e0e0', borderRadius: '8px' }}>
            <RefreshIcon sx={{ fontSize: '18px' }} />
          </IconButton>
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
      ) : plans.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center', borderRadius: '10px' }}>
          <Typography variant="body1" color="text.secondary">
            No plans found. Click "Add Plan" to create your first plan.
          </Typography>
        </Paper>
      ) : (
        <>
          {/* Desktop Table View */}
          {!isMobile ? (
            <TableContainer component={Paper} sx={{ borderRadius: '10px', overflowX: 'auto' }}>
              <Table size="small">
                <TableHead sx={{ backgroundColor: '#f8f9fa' }}>
                  <TableRow>
                    <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>ID</TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Plan Name</TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Identifier</TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Amount</TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Type</TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Trial Period</TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Duration</TableCell>
                    <TableCell align="center" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {plans.map((plan) => (
                    <TableRow key={plan.id} hover>
                      <TableCell sx={{ fontSize: '0.75rem' }}>#{plan.id}</TableCell>
                      <TableCell>
                        <Typography sx={{ fontWeight: 500, fontSize: '0.75rem' }}>
                          {plan.title}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={plan.identifier}
                          size="small"
                          sx={{
                            backgroundColor: '#e8f0fe',
                            color: '#1a73e8',
                            fontSize: '0.65rem',
                            height: '22px'
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontWeight: 600, fontSize: '0.75rem', color: '#1a73e8' }}>
                          {formatCurrency(plan.amount)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={plan.type || 'N/A'}
                          size="small"
                          sx={{
                            backgroundColor: plan.type === 'free' ? '#e6f4ea' : '#fff3e0',
                            color: getPlanTypeColor(plan.type),
                            fontSize: '0.65rem',
                            height: '22px',
                            textTransform: 'capitalize'
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        {plan.trial_period ? `${plan.trial_period} days` : 'No trial'}
                      </TableCell>
                      <TableCell>
                        {plan.duration || 'N/A'}
                      </TableCell>
                      <TableCell align="center">
                        <IconButton size="small" onClick={() => handleEdit(plan)} sx={{ mr: 0.5, color: '#1a73e8' }}>
                          <EditIcon sx={{ fontSize: '16px' }} />
                        </IconButton>
                        <IconButton size="small" onClick={() => handleDelete(plan)} sx={{ color: '#dc3545' }}>
                          <DeleteIcon sx={{ fontSize: '16px' }} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            /* Mobile Card View */
            <Grid container spacing={2}>
              {plans.map((plan) => (
                <Grid item xs={12} key={plan.id}>
                  <Card sx={{ borderRadius: '10px' }}>
                    <CardContent sx={{ p: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                        <Box>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600, fontSize: '1rem' }}>
                            {plan.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            ID: #{plan.id} • {plan.identifier}
                          </Typography>
                        </Box>
                        <Box>
                          <Chip
                            label={plan.type || 'standard'}
                            size="small"
                            sx={{
                              backgroundColor: plan.type === 'free' ? '#e6f4ea' : '#fff3e0',
                              color: getPlanTypeColor(plan.type),
                              fontSize: '0.65rem',
                              textTransform: 'capitalize'
                            }}
                          />
                        </Box>
                      </Box>
                      
                      <Divider sx={{ my: 1.5 }} />
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <MoneyIcon sx={{ fontSize: '16px', color: '#1a73e8' }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a73e8' }}>
                            {formatCurrency(plan.amount)}
                          </Typography>
                        </Box>
                        {plan.trial_period > 0 && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <TimerIcon sx={{ fontSize: '14px', color: '#fbbc04' }} />
                            <Typography variant="caption">{plan.trial_period} days trial</Typography>
                          </Box>
                        )}
                      </Box>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                        <Typography variant="caption" color="text.secondary">
                          Duration: {plan.duration || 'N/A'}
                        </Typography>
                        <Box>
                          <IconButton size="small" onClick={() => handleEdit(plan)} sx={{ color: '#1a73e8' }}>
                            <EditIcon sx={{ fontSize: '18px' }} />
                          </IconButton>
                          <IconButton size="small" onClick={() => handleDelete(plan)} sx={{ color: '#dc3545' }}>
                            <DeleteIcon sx={{ fontSize: '18px' }} />
                          </IconButton>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
          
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

      {/* Add/Edit Dialog */}
      <Dialog open={addDialog || editDialog} onClose={() => { setAddDialog(false); setEditDialog(false); }} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontSize: '1.1rem', py: 1.5 }}>
          {addDialog ? 'Add New Plan' : 'Edit Plan'}
          <IconButton
            onClick={() => { setAddDialog(false); setEditDialog(false); }}
            sx={{ position: 'absolute', right: 8, top: 8 }}
            size="small"
          >
            <CloseIcon sx={{ fontSize: '18px' }} />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Plan Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            margin="normal"
            size="small"
            required
          />
          <TextField
            fullWidth
            label="Identifier"
            value={formData.identifier}
            onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
            margin="normal"
            size="small"
            required
            helperText="Unique identifier (e.g., free, premium, business)"
          />
          <TextField
            fullWidth
            label="Amount"
            type="number"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            margin="normal"
            size="small"
            required
            InputProps={{ startAdornment: <InputAdornment position="start">₮</InputAdornment> }}
          />
          <FormControl fullWidth size="small" margin="normal">
            <InputLabel>Plan Type</InputLabel>
            <Select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              label="Plan Type"
            >
              <MenuItem value="weekly">Weekly</MenuItem>
              <MenuItem value="monthly">Monthly</MenuItem>
              <MenuItem value="yearly">Yearly</MenuItem>
              <MenuItem value="free">Free</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="Trial Period (days)"
            type="number"
            value={formData.trial_period}
            onChange={(e) => setFormData({ ...formData, trial_period: e.target.value })}
            margin="normal"
            size="small"
            helperText="Set 0 for no trial period"
          />
          <TextField
            fullWidth
            label="Duration"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            margin="normal"
            size="small"
            placeholder="e.g., 30 days, 1 year"
          />
          <TextField
            fullWidth
            label="Plan Limitation"
            multiline
            rows={2}
            value={formData.plan_limitation}
            onChange={(e) => setFormData({ ...formData, plan_limitation: e.target.value })}
            margin="normal"
            size="small"
            placeholder="Describe plan limitations or features"
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => { setAddDialog(false); setEditDialog(false); }} size="small">Cancel</Button>
          <Button variant="contained" onClick={handleSavePlan} size="small">Save Plan</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
        <DialogTitle sx={{ fontSize: '1.1rem', py: 1.5 }}>Delete Plan</DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: '0.875rem' }}>
            Are you sure you want to delete "{selectedPlan?.title}"?
          </Typography>
          <Typography sx={{ fontSize: '0.75rem', color: '#dc3545', mt: 1 }}>
            This action cannot be undone. Users with this plan will be affected.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setDeleteDialog(false)} size="small">Cancel</Button>
          <Button variant="contained" color="error" onClick={confirmDelete} size="small">Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PlanList;