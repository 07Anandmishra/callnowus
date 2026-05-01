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
  Switch,
  FormControlLabel,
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
  Avatar,
  Stack,
  useMediaQuery,
  Card,
  CardContent,
  Grid,
  CardActions,
  Divider,
  Snackbar
} from '@mui/material';
import {
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Close as CloseIcon,
  Image as ImageIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
// import axiosInstance from '../../../utils/axiosInstance';
import { useAuth } from '../../../Context/AuthContext';
import axiosInstance from '../../../utils/axiosConfig';
import { useNavigate } from 'react-router-dom';

const CategoryList = () => {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [editDialog, setEditDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  
  // Responsive breakpoints
  const isMobile = useMediaQuery('(max-width:600px)');
  const isTablet = useMediaQuery('(max-width:960px)');
const navigate=useNavigate()
  // Fetch categories from API
  const fetchCategories = async (pageNum = 1, search = '') => {
    setLoading(true);
    setError('');
    try {
      let url = `/category-list?per_page=${rowsPerPage}&page=${pageNum}`;
      if (search) {
        url += `&search=${search}`;
      }
      
      const response = await axiosInstance.get(url);
      
      if (response.data && response.data.data) {
        setCategories(response.data.data);
        setTotalItems(response.data.pagination.total_items);
        setTotalPages(response.data.pagination.totalPages);
        setCurrentPage(response.data.pagination.currentPage);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
      setError(err.response?.data?.message || 'Failed to load categories. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories(1);
  }, [rowsPerPage]);

  // Handle search with debounce
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm) {
        fetchCategories(1, searchTerm);
      } else {
        fetchCategories(1);
      }
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleEdit = (category) => {
    setSelectedCategory(category);
    setEditDialog(true);
  };

  const handleDelete = (category) => {
    setSelectedCategory(category);
    setDeleteDialog(true);
  };

  const confirmDelete = async () => {
    try {
      const response = await axiosInstance.delete(`/category/${selectedCategory.id}`);
      if (response.data) {
        setSuccess('Category deleted successfully!');
        fetchCategories(currentPage, searchTerm);
        setDeleteDialog(false);
        setSelectedCategory(null);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Error deleting category:', err);
      setError(err.response?.data?.message || 'Failed to delete category');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleStatusToggle = async (id, currentStatus) => {
    setUpdatingStatus(true);
    try {
      const newStatus = currentStatus === 1 ? 0 : 1;
      const response = await axiosInstance.put(`/category/${id}/status`, { status: newStatus });
      
      if (response.data) {
        // Update local state
        setCategories(categories.map(cat =>
          cat.id === id ? { ...cat, status: newStatus } : cat
        ));
        setSuccess(`Category status updated successfully!`);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Error updating status:', err);
      setError(err.response?.data?.message || 'Failed to update status');
      setTimeout(() => setError(''), 3000);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleSaveEdit = async () => {
    try {
      const response = await axiosInstance.put(`/category/${selectedCategory.id}`, {
        name: selectedCategory.name,
        description: selectedCategory.description,
        is_featured: selectedCategory.is_featured
      });
      
      if (response.data) {
        setSuccess('Category updated successfully!');
        fetchCategories(currentPage, searchTerm);
        setEditDialog(false);
        setSelectedCategory(null);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Error updating category:', err);
      setError(err.response?.data?.message || 'Failed to update category');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    fetchCategories(newPage + 1, searchTerm);
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0);
    fetchCategories(1, searchTerm);
  };

  const handleRefresh = () => {
    fetchCategories(currentPage, searchTerm);
  };

  const handleAddClick=()=>{
    navigate('/admin-panel/add-category');
  }

  // Desktop Table View
  const DesktopTableView = () => (
    <TableContainer component={Paper} sx={{ borderRadius: '10px', overflowX: 'auto' }}>
      <Table size="small">
        <TableHead sx={{ backgroundColor: '#f8f9fa' }}>
          <TableRow>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>ID</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Image</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Category Name</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Description</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Services</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Status</TableCell>
            <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Featured</TableCell>
            <TableCell align="center" sx={{ fontSize: '0.75rem', fontWeight: 600 }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {categories.map((category) => (
            <TableRow key={category.id} hover>
              <TableCell sx={{ fontSize: '0.75rem' }}>#{category.id}</TableCell>
              <TableCell>
                <Avatar
                  src={category.category_image}
                  alt={category.name}
                  sx={{ width: 40, height: 40, borderRadius: '8px' }}
                  variant="rounded"
                >
                  <ImageIcon sx={{ fontSize: 20 }} />
                </Avatar>
              </TableCell>
              <TableCell>
                <Typography sx={{ fontWeight: 500, fontSize: '0.75rem' }}>
                  {category.name}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography 
                  sx={{ 
                    fontSize: '0.7rem', 
                    maxWidth: 200,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical'
                  }}
                >
                  {category.description || 'No description'}
                </Typography>
              </TableCell>
              <TableCell sx={{ fontSize: '0.75rem' }}>{category.services || 0}</TableCell>
              <TableCell>
                <FormControlLabel
                  control={
                    <Switch
                      checked={category.status === 1}
                      onChange={() => handleStatusToggle(category.id, category.status)}
                      size="small"
                      disabled={updatingStatus}
                      sx={{
                        '& .MuiSwitch-switchBase.Mui-checked': {
                          color: '#34a853',
                        },
                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                          backgroundColor: '#34a853',
                        },
                      }}
                    />
                  }
                  label={category.status === 1 ? 'Active' : 'Inactive'}
                  labelPlacement="start"
                  sx={{ m: 0, '& .MuiTypography-root': { fontSize: '0.7rem' } }}
                />
              </TableCell>
              <TableCell>
                <Chip
                  label={category.is_featured === 1 ? 'Featured' : 'Normal'}
                  size="small"
                  sx={{
                    backgroundColor: category.is_featured === 1 ? '#e8f0fe' : '#f5f5f5',
                    color: category.is_featured === 1 ? '#1a73e8' : '#666',
                    fontSize: '0.65rem',
                    height: '22px'
                  }}
                />
              </TableCell>
              <TableCell align="center">
                <IconButton size="small" onClick={() => handleEdit(category)} sx={{ mr: 0.5, color: '#1a73e8' }}>
                  <EditIcon sx={{ fontSize: '16px' }} />
                </IconButton>
                <IconButton size="small" onClick={() => handleDelete(category)} sx={{ color: '#dc3545' }}>
                  <DeleteIcon sx={{ fontSize: '16px' }} />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  // Mobile Card View
  const MobileCardView = () => (
    <Grid container spacing={2}>
      {categories.map((category) => (
        <Grid item xs={12} key={category.id}>
          <Card sx={{ borderRadius: '10px' }}>
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Avatar
                  src={category.category_image}
                  alt={category.name}
                  sx={{ width: 60, height: 60, borderRadius: '10px' }}
                  variant="rounded"
                >
                  <ImageIcon />
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, fontSize: '0.9rem' }}>
                    {category.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                    ID: #{category.id}
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '0.7rem', mt: 0.5 }}>
                    {category.description?.substring(0, 80) || 'No description'}
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                    <Chip
                      label={category.status === 1 ? 'Active' : 'Inactive'}
                      size="small"
                      sx={{
                        backgroundColor: category.status === 1 ? '#e6f4ea' : '#fef7e0',
                        color: category.status === 1 ? '#34a853' : '#fbbc04',
                        fontSize: '0.65rem',
                        height: '22px'
                      }}
                    />
                    <Chip
                      label={category.is_featured === 1 ? 'Featured' : 'Normal'}
                      size="small"
                      sx={{
                        backgroundColor: category.is_featured === 1 ? '#e8f0fe' : '#f5f5f5',
                        color: category.is_featured === 1 ? '#1a73e8' : '#666',
                        fontSize: '0.65rem',
                        height: '22px'
                      }}
                    />
                    <Chip
                      label={`${category.services || 0} Services`}
                      size="small"
                      sx={{
                        backgroundColor: '#f0f0f0',
                        color: '#666',
                        fontSize: '0.65rem',
                        height: '22px'
                      }}
                    />
                  </Stack>
                </Box>
              </Box>
              <Divider sx={{ my: 1.5 }} />
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 1 }}>
                <Button
                  size="small"
                  startIcon={<EditIcon />}
                  onClick={() => handleEdit(category)}
                  sx={{ color: '#1a73e8', textTransform: 'none' }}
                >
                  Edit
                </Button>
                <Button
                  size="small"
                  startIcon={<DeleteIcon />}
                  onClick={() => handleDelete(category)}
                  sx={{ color: '#dc3545', textTransform: 'none' }}
                >
                  Delete
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <Box>
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        mb: 2,
        flexDirection: isMobile ? 'column' : 'row',
        gap: isMobile ? 2 : 0
      }}>
        <Typography variant="h5" sx={{ fontWeight: 600, fontSize: '1.5rem' }}>
          Category List
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, width: isMobile ? '100%' : 'auto' }}>
          <TextField
            size="small"
            placeholder="Search categories..."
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
          <Button className='btn btn-primary' onClick={handleAddClick}>Add Category</Button>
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
      ) : categories.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center', borderRadius: '10px' }}>
          <Typography variant="body1" color="text.secondary">
            No categories found
          </Typography>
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

      {/* Edit Dialog */}
      <Dialog open={editDialog} onClose={() => setEditDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontSize: '1.1rem', py: 1.5 }}>
          Edit Category
          <IconButton
            onClick={() => setEditDialog(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
            size="small"
          >
            <CloseIcon sx={{ fontSize: '18px' }} />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Category Name"
            value={selectedCategory?.name || ''}
            onChange={(e) => setSelectedCategory({ ...selectedCategory, name: e.target.value })}
            margin="normal"
            size="small"
          />
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            value={selectedCategory?.description || ''}
            onChange={(e) => setSelectedCategory({ ...selectedCategory, description: e.target.value })}
            margin="normal"
            size="small"
          />
          <FormControlLabel
            control={
              <Switch
                checked={selectedCategory?.is_featured === 1}
                onChange={(e) => setSelectedCategory({ ...selectedCategory, is_featured: e.target.checked ? 1 : 0 })}
                size="small"
              />
            }
            label="Featured Category"
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setEditDialog(false)} size="small">Cancel</Button>
          <Button variant="contained" onClick={handleSaveEdit} size="small">Save Changes</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
        <DialogTitle sx={{ fontSize: '1.1rem', py: 1.5 }}>Delete Category</DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: '0.875rem' }}>
            Are you sure you want to delete "{selectedCategory?.name}"?
          </Typography>
          <Typography sx={{ fontSize: '0.75rem', color: '#dc3545', mt: 1 }}>
            This action cannot be undone. All services under this category will also be affected.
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

export default CategoryList;