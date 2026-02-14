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
    CircularProgress,
} from '@mui/material';
import { Email, ArrowBack } from '@mui/icons-material';
import logo from '../../assets/logo.webp';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setEmail(e.target.value);
        if (error) setError('');
    };

    const validateEmail = () => {
        if (!email.trim()) {
            setError('Email is required');
            return false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            setError('Please enter a valid email');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateEmail()) return;
        
        setLoading(true);
        
        try {
            // Add your forgot password API call here
            console.log('Reset password for email:', email);
            
            // Simulate API call
            setTimeout(() => {
                setSuccess(true);
                setLoading(false);
            }, 1500);
            
        } catch (error) {
            setError('Something went wrong. Please try again.');
            setLoading(false);
        }
    };

    const handleBackToLogin = () => {
        // Add navigation back to login
        window.location.href = '/login';
    };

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
                    p: 4,
                    borderRadius: '12px',
                    width: '100%',
                    maxWidth: '400px',
                    position: 'relative'
                }}
            >
                {/* Back Button */}
                <Button
                    onClick={handleBackToLogin}
                    sx={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        minWidth: 'auto',
                        p: 1,
                        color: '#666',
                        '&:hover': {
                            backgroundColor: 'rgba(0,0,0,0.04)'
                        }
                    }}
                >
                    <ArrowBack sx={{ fontSize: 20 }} />
                </Button>

                <Box sx={{ textAlign: 'center', mb: 3 }}>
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
                        Forgot Password?
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: '#666',
                            fontSize: '0.95rem',
                            px: 2
                        }}
                    >
                        {!success 
                            ? "Enter your email address and we'll send you a link to reset your password."
                            : "We've sent a password reset link to your email address."
                        }
                    </Typography>
                </Box>

                {success ? (
                    <Box sx={{ textAlign: 'center' }}>
                        <Alert 
                            severity="success" 
                            sx={{ 
                                mb: 3,
                                borderRadius: '8px',
                                '& .MuiAlert-message': {
                                    width: '100%',
                                    textAlign: 'center'
                                }
                            }}
                        >
                            Reset link sent successfully!
                        </Alert>
                        
                        <Typography 
                            variant="body2" 
                            color="text.secondary"
                            sx={{ mb: 2 }}
                        >
                            Didn't receive the email? Check your spam folder or try again.
                        </Typography>
                        
                        <Button
                            fullWidth
                            variant="outlined"
                            onClick={() => setSuccess(false)}
                            sx={{
                                mt: 1,
                                mb: 2,
                                color: '#1a73e8',
                                borderColor: '#1a73e8',
                                borderRadius: '8px',
                                py: 1.1,
                                fontWeight: 600,
                                textTransform: 'none',
                                fontSize: '1rem',
                                '&:hover': {
                                    borderColor: '#0d62d9',
                                    backgroundColor: 'rgba(26,115,232,0.04)'
                                }
                            }}
                        >
                            Try Again
                        </Button>
                        
                        <Button
                            fullWidth
                            variant="contained"
                            onClick={handleBackToLogin}
                            sx={{
                                mt: 1,
                                backgroundColor: '#1a73e8',
                                color: 'white',
                                borderRadius: '8px',
                                py: 1.1,
                                fontWeight: 600,
                                textTransform: 'none',
                                fontSize: '1rem',
                                '&:hover': {
                                    backgroundColor: '#0d62d9',
                                }
                            }}
                        >
                            Back to Login
                        </Button>
                    </Box>
                ) : (
                    <form onSubmit={handleSubmit}>
                        {/* Email Field */}
                        <Box sx={{ mb: 3 }}>
                            <Typography
                                variant="subtitle2"
                                sx={{
                                    fontWeight: 600,
                                    color: '#333',
                                    mb: 1
                                }}
                            >
                                Email Address
                                <Box component="span" sx={{ color: '#d32f2f', ml: 0.5 }}>
                                    *
                                </Box>
                            </Typography>
                            <TextField
                                fullWidth
                                name="email"
                                placeholder="Enter your registered email"
                                value={email}
                                onChange={handleChange}
                                error={!!error}
                                helperText={error}
                                disabled={loading}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Email sx={{ 
                                                color: error ? '#d32f2f' : '#666' 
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

                        {/* Send Reset Link Button */}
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
                                py: 1.1,
                                fontWeight: 600,
                                textTransform: 'none',
                                fontSize: '1rem',
                                '&:hover': {
                                    backgroundColor: '#0d62d9',
                                },
                                '&:disabled': {
                                    backgroundColor: '#ccc'
                                }
                            }}
                        >
                            {loading ? (
                                <CircularProgress size={24} sx={{ color: 'white' }} />
                            ) : (
                                'Send Reset Link'
                            )}
                        </Button>

                        {/* Back to Login Link */}
                        <Box sx={{ textAlign: 'center', mt: 2 }}>
                            <Link
                                href="/login"
                                sx={{
                                    color: '#666',
                                    textDecoration: 'none',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 0.5,
                                    '&:hover': {
                                        color: '#1a73e8',
                                        textDecoration: 'underline',
                                    },
                                }}
                            >
                                <ArrowBack sx={{ fontSize: 16 }} />
                                Back to Login
                            </Link>
                        </Box>
                    </form>
                )}
            </Paper>
        </Container>
    );
};

export default ForgotPassword;