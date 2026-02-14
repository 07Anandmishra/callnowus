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
    IconButton
} from '@mui/material';
import {
    Person,
    Lock,
    Email,
    AccountCircle,
    Visibility,
    VisibilityOff
} from '@mui/icons-material';
import logo from '../../assets/logo.webp';

const SimpleRegisterForm = () => {
    const [formData, setFormData] = useState({
        username: '',
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreeToTerms: false,
    });
    
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
        
      
        
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validateForm();
        
        if (Object.keys(validationErrors).length === 0) {
            console.log('Registration data:', formData);
            // Add your registration API call here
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
                height: '100vh',
                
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

                <form onSubmit={handleSubmit}>
               

                    <Box sx={{ 
                        display: 'flex', 
                        gap: 2,
                        mb: 2 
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

                    {/* Two Column Layout for Password and Confirm Password */}
                    <Box sx={{ 
                        display: 'flex', 
                        mb: 2 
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

                    </Box>


                    <Box sx={{ mb: 2 }}>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    name="agreeToTerms"
                                    checked={formData.agreeToTerms}
                                    onChange={handleChange}
                                    size="small"
                                    sx={{
                                        color: errors.agreeToTerms ? '#d32f2f' : '#1a73e8',
                                        '&.Mui-checked': {
                                            color: errors.agreeToTerms ? '#d32f2f' : '#1a73e8',
                                            padding:'0px 5px'
                                        },
                                    }}
                                />
                            }
                            label={
                                <Typography variant="body2" sx={{ color: errors.agreeToTerms ? '#d32f2f' : '#333',mt:1 }}>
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
                                '& .MuiFormControlLabel-label': {
                                 
                                }
                            }}
                        />
                        {errors.agreeToTerms && (
                            <Typography variant="caption" color="error" sx={{ display: 'block', mt: 0.5, ml: 4 }}>
                                {errors.agreeToTerms}
                            </Typography>
                        )}
                    </Box>

                    {/* Create Account Button */}
                    <Button
                        fullWidth
                        type="submit"
                        variant="contained"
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
                        }}
                    >
                        Create Account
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