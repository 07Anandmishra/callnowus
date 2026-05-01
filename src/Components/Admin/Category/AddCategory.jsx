import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Alert
} from '@mui/material';

const AddCategory = () => {
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    status: 'active'
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Category added:', formData);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
    setFormData({ name: '', slug: '', description: '', status: 'active' });
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 2, fontSize: '1.5rem' }}>
        Add New Category
      </Typography>

      {success && (
        <Alert severity="success" sx={{ mb: 2, borderRadius: '8px' }}>
          Category added successfully!
        </Alert>
      )}

      <Paper sx={{ p: 3, borderRadius: '10px', maxWidth: 600 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Category Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            margin="normal"
            size="small"
            helperText="This will be displayed to users"
          />
          <TextField
            fullWidth
            label="Slug"
            required
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            margin="normal"
            size="small"
            helperText="URL-friendly version of the name (e.g., ac-repair)"
          />
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            margin="normal"
            size="small"
          />
          <FormControlLabel
            control={
              <Switch
                checked={formData.status === 'active'}
                onChange={(e) => setFormData({ ...formData, status: e.target.checked ? 'active' : 'inactive' })}
                size="small"
              />
            }
            label="Active"
            sx={{ mt: 1 }}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2, py: 1, backgroundColor: '#1a73e8', textTransform: 'none' }}
          >
            Add Category
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default AddCategory;