import React, { useState } from 'react';
import {
    Box,
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Link,
    InputAdornment,
    Alert,
    CircularProgress
} from '@mui/material';
import { Email, Lock } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';
import logo from '../../assets/logo.webp';

const SimpleLoginForm = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
  
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: '',
            });
        }
        
        // Clear API error when user starts typing
        if (apiError) {
            setApiError('');
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        
        if (!formData.password) {
            newErrors.password = 'Password is required';
        }
        
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validateForm();
        
        if (Object.keys(validationErrors).length === 0) {
            setLoading(true);
            setApiError('');
            
            try {
                const result = await login(formData.email, formData.password);
                
                if (result.success) {
                            if (result.redirectTo) {
          navigate(result.redirectTo, { replace: true });
        } else {
          navigate('/', { replace: true });
        }

                } else {
                    setApiError(result.error || 'Login failed. Please check your credentials.');
                }
            } catch (error) {
                setApiError('An unexpected error occurred. Please try again.');
            } finally {
                setLoading(false);
            }
        } else {
            setErrors(validationErrors);
        }
    };

    return (
        <Container
            maxWidth="sm"
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh'
            }}
        >
            <Paper
                elevation={3}
                sx={{
                    p: 4,
                    borderRadius: '12px',
                    width: '100%',
                    maxWidth: '400px',
                }}
            >
                <Box sx={{ textAlign: 'center', mb: 2 }}>
                    <Box
                        component="a"
                        href="/"
                        sx={{
                            display: 'inline-block',
                            width: '100px',
                            mb: 2
                        }}
                    >
                        <img
                            src={logo}
                            alt="logo"
                            style={{
                                width: '100%',
                                height: 'auto',
                                objectFit: 'contain'
                            }}
                        />
                    </Box>
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 700,
                            color: '#1a1a1a',
                            mb: 1
                        }}
                    >
                        Sign In
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: '#666',
                            fontSize: '0.95rem'
                        }}
                    >
                        Log in to your account to continue
                    </Typography>
                </Box>

                {apiError && (
                    <Alert severity="error" sx={{ mb: 2, borderRadius: '8px' }}>
                        {apiError}
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Email Field */}
                    <Box sx={{ mb: 2 }}>
                        <Typography
                            variant="subtitle2"
                            sx={{
                                fontWeight: 600,
                                color: '#333',
                                mb: 1
                            }}
                        >
                            Email
                            <Box component="span" sx={{ color: '#d32f2f', ml: 0.5 }}>
                                *
                            </Box>
                        </Typography>
                        <TextField
                            fullWidth
                            name="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange}
                            error={!!errors.email}
                            helperText={errors.email}
                            disabled={loading}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Email sx={{ 
                                            color: errors.email ? '#d32f2f' : '#666' 
                                        }} />
                                    </InputAdornment>
                                ),
                            }}
                            variant="outlined"
                            size="small"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '8px',
                                    '&.Mui-error': {
                                        '& fieldset': {
                                            borderColor: '#d32f2f'
                                        }
                                    }
                                },
                                '& .MuiFormHelperText-root': {
                                    fontSize: '0.75rem',
                                    marginLeft: 0,
                                    marginTop: 0.5
                                }
                            }}
                        />
                    </Box>

                    {/* Password Field */}
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            variant="subtitle2"
                            sx={{
                                fontWeight: 600,
                                color: '#333',
                                mb: 1
                            }}
                        >
                            Password
                            <Box component="span" sx={{ color: '#d32f2f', ml: 0.5 }}>
                                *
                            </Box>
                        </Typography>
                        <TextField
                            fullWidth
                            name="password"
                            type="password"
                            placeholder="Enter Password"
                            value={formData.password}
                            onChange={handleChange}
                            error={!!errors.password}
                            helperText={errors.password}
                            disabled={loading}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock sx={{ 
                                            color: errors.password ? '#d32f2f' : '#666' 
                                        }} />
                                    </InputAdornment>
                                ),
                            }}
                            variant="outlined"
                            size="small"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '8px',
                                    '&.Mui-error': {
                                        '& fieldset': {
                                            borderColor: '#d32f2f'
                                        }
                                    }
                                },
                                '& .MuiFormHelperText-root': {
                                    fontSize: '0.75rem',
                                    marginLeft: 0,
                                    marginTop: 0.5
                                }
                            }}
                        />
                    </Box>

                    {/* Forgot Password Link - Right aligned */}
                    <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'flex-end',
                        mb: 2 
                    }}>
                        <Link
                            href="/forgot-password"
                            sx={{
                                color: '#1a73e8',
                                textDecoration: 'none',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                '&:hover': {
                                    textDecoration: 'underline',
                                },
                            }}
                        >
                            Forgot Password?
                        </Link>
                    </Box>

                    {/* Login Button */}
                    <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        sx={{
                            mt: 1,
                            mb: 3,
                            backgroundColor: '#1a73e8',
                            color: 'white',
                            borderRadius: '8px',
                            py: 1.1,
                            fontWeight: 600,
                            textTransform: 'none',
                            fontSize: '1rem',
                            '&:hover': {
                                backgroundColor: '#0d62d9',
                            },
                            '&.Mui-disabled': {
                                backgroundColor: '#ccc',
                            }
                        }}
                    >
                        {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
                    </Button>

                    {/* Sign Up Link */}
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Don't have an account?
                            <Link
                                href="/register"
                                sx={{
                                    color: '#1a73e8',
                                    textDecoration: 'none',
                                    fontWeight: 600,
                                    ml: 0.5,
                                    '&:hover': {
                                        textDecoration: 'underline',
                                    },
                                }}
                            >
                                Sign Up
                            </Link>
                        </Typography>
                    </Box>
                </form>
            </Paper>
        </Container>
    );
};

export default SimpleLoginForm;