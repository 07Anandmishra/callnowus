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
    Checkbox,
    FormControlLabel,
    IconButton,
    Select,
    MenuItem,
    FormControl,
    FormHelperText,
    Alert,
    CircularProgress
} from '@mui/material';
import {
    Person,
    Lock,
    Email,
    AccountCircle,
    Visibility,
    VisibilityOff,
    PersonAdd
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import logo from '../../assets/logo.webp';

const SimpleRegisterForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        userType: '', // Changed from role to userType to match API
        agreeToTerms: false,
    });
    
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');
    const [apiSuccess, setApiSuccess] = useState('');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value,
        });
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: '',
            });
        }
        // Clear API errors when user makes changes
        if (apiError) {
            setApiError('');
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        // Username validation
        if (!formData.username.trim()) {
            newErrors.username = 'Username is required';
        } else if (formData.username.length < 3) {
            newErrors.username = 'Username must be at least 3 characters';
        }
        
        // First Name validation
        if (!formData.firstName.trim()) {
            newErrors.firstName = 'First Name is required';
        }
        
        // Last Name validation
        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Last Name is required';
        }
        
        // Email validation
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        
        // User Type validation
        if (!formData.userType) {
            newErrors.userType = 'Please select a user type';
        }
        
        // Password validation
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        
        // Confirm Password validation
        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        
        // Terms validation
        if (!formData.agreeToTerms) {
            newErrors.agreeToTerms = 'You must agree to the Terms of Service and Privacy Policy';
        }
        
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validateForm();
        
        if (Object.keys(validationErrors).length === 0) {
            setLoading(true);
            setApiError('');
            setApiSuccess('');
            
            try {
                // Prepare data for API
                const registrationData = {
                    username: formData.username,
                    first_name: formData.firstName,
                    last_name: formData.lastName,
                    email: formData.email,
                    password: formData.password,
                    user_type: formData.userType,
                    status: 1
                };
                
                console.log('Sending registration data:', registrationData);
                
                // Make API call
                const response = await axios.post('https://www.callnowus.com/api/register', registrationData, {
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                    }
                });
                
                if (response.data) {
                    setApiSuccess('Registration successful! Redirecting to login...');
                    
                    // Clear form
                    setFormData({
                        username: '',
                        firstName: '',
                        lastName: '',
                        email: '',
                        password: '',
                        confirmPassword: '',
                        userType: '',
                        agreeToTerms: false,
                    });
                    
                    // Redirect to login after 2 seconds
                    setTimeout(() => {
                        navigate('/login');
                    }, 2000);
                }
            } catch (error) {
                console.error('Registration error:', error);
                
                if (error.response) {
                    // Server responded with error
                    const errorData = error.response.data;
                    
                    if (errorData.errors) {
                        // Handle validation errors from server
                        const serverErrors = {};
                        Object.keys(errorData.errors).forEach(key => {
                            serverErrors[key] = errorData.errors[key][0];
                        });
                        setErrors(serverErrors);
                    } else if (errorData.message) {
                        setApiError(errorData.message);
                    } else {
                        setApiError('Registration failed. Please try again.');
                    }
                } else if (error.request) {
                    // Request was made but no response
                    setApiError('Network error. Please check your connection.');
                } else {
                    // Something else happened
                    setApiError('An unexpected error occurred. Please try again.');
                }
            } finally {
                setLoading(false);
            }
        } else {
            setErrors(validationErrors);
        }
    };

    // User type options
    const userTypeOptions = [
        { value: 'user', label: 'User', icon: <Person sx={{ fontSize: '20px' }} /> },
        { value: 'admin', label: 'Admin', icon: <PersonAdd sx={{ fontSize: '20px' }} /> },
        { value: 'provider', label: 'Provider', icon: <AccountCircle sx={{ fontSize: '20px' }} /> }
    ];

    return (
        <Container
            maxWidth="sm"
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                py: 4
            }}
        >
            <Paper
                elevation={3}
                sx={{
                    p: { xs: 3, sm: 4 },
                    borderRadius: '12px',
                    width: '100%',
                    maxWidth: '500px'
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
                        User Registration
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: '#666',
                            fontSize: '0.95rem'
                        }}
                    >
                        Create your account to get started
                    </Typography>
                </Box>

                {apiError && (
                    <Alert severity="error" sx={{ mb: 2, borderRadius: '8px' }} onClose={() => setApiError('')}>
                        {apiError}
                    </Alert>
                )}

                {apiSuccess && (
                    <Alert severity="success" sx={{ mb: 2, borderRadius: '8px' }}>
                        {apiSuccess}
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Username Field */}
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            variant="subtitle2"
                            sx={{
                                fontWeight: 600,
                                color: '#333',
                                mb: 1
                            }}
                        >
                            Username
                            <Box component="span" sx={{ color: '#d32f2f', ml: 0.5 }}>
                                *
                            </Box>
                        </Typography>
                        <TextField
                            fullWidth
                            name="username"
                            placeholder="Enter Username"
                            value={formData.username}
                            onChange={handleChange}
                            error={!!errors.username}
                            helperText={errors.username}
                            disabled={loading}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Person sx={{ 
                                            color: errors.username ? '#d32f2f' : '#666' 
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

                    <Box sx={{ 
                        display: 'flex', 
                        gap: 2,
                        mb: 1 
                    }}>
                        {/* First Name Field */}
                        <Box sx={{ flex: 1 }}>
                            <Typography
                                variant="subtitle2"
                                sx={{
                                    fontWeight: 600,
                                    color: '#333',
                                    mb: 1
                                }}
                            >
                                First Name
                                <Box component="span" sx={{ color: '#d32f2f', ml: 0.5 }}>
                                    *
                                </Box>
                            </Typography>
                            <TextField
                                fullWidth
                                name="firstName"
                                placeholder="Enter First Name"
                                value={formData.firstName}
                                onChange={handleChange}
                                error={!!errors.firstName}
                                helperText={errors.firstName}
                                disabled={loading}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <AccountCircle sx={{ 
                                                color: errors.firstName ? '#d32f2f' : '#666' 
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

                        {/* Last Name Field */}
                        <Box sx={{ flex: 1 }}>
                            <Typography
                                variant="subtitle2"
                                sx={{
                                    fontWeight: 600,
                                    color: '#333',
                                    mb: 1
                                }}
                            >
                                Last Name
                                <Box component="span" sx={{ color: '#d32f2f', ml: 0.5 }}>
                                    *
                                </Box>
                            </Typography>
                            <TextField
                                fullWidth
                                name="lastName"
                                placeholder="Enter Last Name"
                                value={formData.lastName}
                                onChange={handleChange}
                                error={!!errors.lastName}
                                helperText={errors.lastName}
                                disabled={loading}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <AccountCircle sx={{ 
                                                color: errors.lastName ? '#d32f2f' : '#666' 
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
                    </Box>

                    {/* Email Field */}
                    <Box sx={{ mb: 1 }}>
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
                            type="email"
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

                    {/* User Type Selection Dropdown */}
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            variant="subtitle2"
                            sx={{
                                fontWeight: 600,
                                color: '#333',
                                mb: 1
                            }}
                        >
                            User Type
                            <Box component="span" sx={{ color: '#d32f2f', ml: 0.5 }}>
                                *
                            </Box>
                        </Typography>
                        <FormControl 
                            fullWidth 
                            size="small"
                            error={!!errors.userType}
                        >
                            <Select
                                name="userType"
                                value={formData.userType}
                                onChange={handleChange}
                                displayEmpty
                                disabled={loading}
                                sx={{
                                    borderRadius: '8px',
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.userType ? '#d32f2f' : '#e0e0e0',
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.userType ? '#d32f2f' : '#1a73e8',
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                        borderColor: errors.userType ? '#d32f2f' : '#1a73e8',
                                    }
                                }}
                            >
                                <MenuItem value="" disabled>
                                    <em>Select User Type</em>
                                </MenuItem>
                                {userTypeOptions.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            {option.icon}
                                            <span>{option.label}</span>
                                        </Box>
                                    </MenuItem>
                                ))}
                            </Select>
                            {errors.userType && (
                                <FormHelperText sx={{ fontSize: '0.75rem', marginLeft: 0 }}>
                                    {errors.userType}
                                </FormHelperText>
                            )}
                        </FormControl>
                    </Box>

                    {/* Two Column Layout for Password and Confirm Password */}
                    <Box sx={{ 
                        display: 'flex', 
                        gap: 2,
                        mb: 1 
                    }}>
                        {/* Password Field */}
                        <Box sx={{ flex: 1 }}>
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
                                type={showPassword ? 'text' : 'password'}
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
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                size="small"
                                                onClick={() => setShowPassword(!showPassword)}
                                                edge="end"
                                                disabled={loading}
                                            >
                                                {showPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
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

                        {/* Confirm Password Field */}
                        <Box sx={{ flex: 1 }}>
                            <Typography
                                variant="subtitle2"
                                sx={{
                                    fontWeight: 600,
                                    color: '#333',
                                    mb: 1
                                }}
                            >
                                Confirm Password
                                <Box component="span" sx={{ color: '#d32f2f', ml: 0.5 }}>
                                    *
                                </Box>
                            </Typography>
                            <TextField
                                fullWidth
                                name="confirmPassword"
                                type={showConfirmPassword ? 'text' : 'password'}
                                placeholder="Confirm Password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                error={!!errors.confirmPassword}
                                helperText={errors.confirmPassword}
                                disabled={loading}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Lock sx={{ 
                                                color: errors.confirmPassword ? '#d32f2f' : '#666' 
                                            }} />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                size="small"
                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                edge="end"
                                                disabled={loading}
                                            >
                                                {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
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
                    </Box>

                    {/* Terms and Conditions */}
                    <Box sx={{ mb: 1 }}>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    name="agreeToTerms"
                                    checked={formData.agreeToTerms}
                                    onChange={handleChange}
                                    size="small"
                                    disabled={loading}
                                    sx={{
                                        color: errors.agreeToTerms ? '#d32f2f' : '#1a73e8',
                                        '&.Mui-checked': {
                                            color: errors.agreeToTerms ? '#d32f2f' : '#1a73e8',
                                        },
                                    }}
                                />
                            }
                            label={
                                <Typography variant="body2" sx={{ color: errors.agreeToTerms ? '#d32f2f' : '#333' }}>
                                    I agree to the{' '}
                                    <Link href="/terms" sx={{ color: '#1a73e8', textDecoration: 'none', fontWeight: 500 }}>
                                        Terms of Service
                                    </Link>
                                    {' '}&{' '}
                                    <Link href="/privacy" sx={{ color: '#1a73e8', textDecoration: 'none', fontWeight: 500 }}>
                                        Privacy Policy
                                    </Link>
                                </Typography>
                            }
                            sx={{
                                alignItems: 'flex-start',
                            }}
                        />
                        {errors.agreeToTerms && (
                            <Typography variant="caption" color="error" sx={{ display: 'block', ml: 4 }}>
                                {errors.agreeToTerms}
                            </Typography>
                        )}
                    </Box>

                    {/* Create Account Button */}
                    <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        sx={{
                            mb: 2,
                            backgroundColor: '#1a73e8',
                            color: 'white',
                            borderRadius: '8px',
                            py: 1,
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
                        {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
                    </Button>

                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Already Have Account?
                            <Link
                                href="/login"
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
                                Sign In
                            </Link>
                        </Typography>
                    </Box>
                </form>
            </Paper>
        </Container>
    );
};

export default SimpleRegisterForm;