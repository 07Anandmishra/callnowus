import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Avatar,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Stack,
  alpha,
  IconButton
} from '@mui/material';
import {
  BookOnline as BookingIcon,
  Payment as PaymentIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Schedule as ScheduleIcon,
  Store as StoreIcon,
  Star as StarIcon,
  ArrowForward as ArrowForwardIcon,
  FilterList as FilterIcon,
  Download as DownloadIcon,
  MoreVert as MoreVertIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

const DashboardContent = ({ statsData, bookingsData, upcomingBookings, storeItems, isMobile, getStatusColor }) => {
  // Function to render stats icon safely
  const renderStatIcon = (icon, color) => {
    if (!icon) return null;
    
    // Clone the icon with proper styling
    return React.cloneElement(icon, {
      sx: {
        color: color,
        fontSize: { xs: 28, sm: 32, md: 36 }
      }
    });
  };

  return (
    <>
      <Box sx={{
        mb: 2,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', sm: 'center' },
        gap: 2
      }}>
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: '#0f172a',
              fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 0.5
            }}
          >
            Welcome back, John! 👋
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Here's what's happening with your business today.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<FilterIcon />}
            sx={{
              borderRadius: 2.5,
              textTransform: 'none',
              borderColor: '#e2e8f0',
              color: '#475569',
              bgcolor: 'white',
              px: 2,
              '&:hover': {
                borderColor: '#4361ee',
                bgcolor: alpha('#4361ee', 0.04),
                color: '#4361ee'
              }
            }}
          >
            Last 30 Days
          </Button>
          <Button
            variant="contained"
            size="small"
            startIcon={<DownloadIcon />}
            sx={{
              borderRadius: 2.5,
              textTransform: 'none',
              bgcolor: '#4361ee',
              px: 2,
              boxShadow: '0 4px 10px rgba(67,97,238,0.2)',
              '&:hover': {
                bgcolor: '#3651d4',
                boxShadow: '0 6px 15px rgba(67,97,238,0.3)'
              }
            }}
          >
            Download Report
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        {statsData.map((stat, index) => (
          <Grid item xs={12} md={3} key={index}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 4,
                background: `linear-gradient(145deg, ${alpha(stat.color, 0.05)} 0%, ${alpha(stat.color, 0.02)} 100%)`,
                backdropFilter: 'blur(10px)',
                border: '1px solid',
                borderColor: alpha(stat.color, 0.1),
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: `linear-gradient(90deg, ${stat.color}, ${alpha(stat.color, 0.5)})`,
                },
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: `0 20px 30px -10px ${alpha(stat.color, 0.2)}`,
                  borderColor: alpha(stat.color, 0.3),
                }
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: alpha('#1e293b', 0.7),
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      fontSize: '0.75rem',
                      mb: 1
                    }}
                  >
                    {stat.title}
                  </Typography>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      color: '#0f172a',
                      mb: 1,
                      fontSize: { xs: '1.75rem', sm: '2rem', md: '2.25rem' },
                      lineHeight: 1.2
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap' }}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5,
                        bgcolor: stat.trend === 'up' ? alpha('#10b981', 0.1) : alpha('#ef4444', 0.1),
                        px: 1,
                        py: 0.5,
                        borderRadius: 2
                      }}
                    >
                      {stat.trend === 'up' ? (
                        <TrendingUpIcon sx={{ color: '#10b981', fontSize: 16 }} />
                      ) : (
                        <TrendingDownIcon sx={{ color: '#ef4444', fontSize: 16 }} />
                      )}
                      <Typography
                        variant="caption"
                        sx={{
                          color: stat.trend === 'up' ? '#10b981' : '#ef4444',
                          fontWeight: 700
                        }}
                      >
                        {stat.change}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6), ml: 0.5 }}>
                      vs last month
                    </Typography>
                  </Box>
                </Box>
                <Box
                  sx={{
                    bgcolor: alpha(stat.color, 0.12),
                    p: 1.5,
                    borderRadius: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ml: 2,
                    boxShadow: `0 8px 16px -8px ${alpha(stat.color, 0.2)}`,
                    border: '1px solid',
                    borderColor: alpha(stat.color, 0.1)
                  }}
                >
                  {stat.icon && renderStatIcon(stat.icon, stat.color)}
                </Box>
              </Box>

              <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Box
                    key={i}
                    sx={{
                      flex: 1,
                      height: 4,
                      borderRadius: 2,
                      bgcolor: i <= 3 ? stat.color : alpha(stat.color, 0.1),
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        height: 6,
                        bgcolor: stat.color
                      }
                    }}
                  />
                ))}
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid size={{xs:12,md:8}}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 4,
              bgcolor: 'white',
              border: '1px solid #e2e8f0',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
                borderColor: alpha('#4361ee', 0.2)
              }
            }}
          >
            <Box sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' },
              mb: 3,
              gap: 2
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    bgcolor: alpha('#4361ee', 0.1),
                    p: 1,
                    borderRadius: 2,
                    display: { xs: 'none', sm: 'flex' }
                  }}
                >
                  <BookingIcon sx={{ color: '#4361ee', fontSize: 24 }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a' }}>
                    Recent Bookings
                  </Typography>
                  <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6), display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#10b981', display: 'inline-block' }} />
                    You have {bookingsData.length} new bookings this week
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<FilterIcon />}
                  sx={{
                    borderRadius: 3,
                    textTransform: 'none',
                    borderColor: '#e2e8f0',
                    color: '#475569',
                    bgcolor: 'white',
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
                  size="small"
                  startIcon={<DownloadIcon />}
                  sx={{
                    borderRadius: 3,
                    textTransform: 'none',
                    bgcolor: '#4361ee',
                    boxShadow: '0 4px 10px rgba(67,97,238,0.2)',
                    '&:hover': {
                      bgcolor: '#3651d4',
                      boxShadow: '0 6px 15px rgba(67,97,238,0.3)'
                    }
                  }}
                >
                  Export
                </Button>
              </Box>
            </Box>

            <TableContainer sx={{
              flex: 1,
              overflowX: 'auto',
              '&::-webkit-scrollbar': {
                height: 6,
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: '#e2e8f0',
                borderRadius: 3,
              }
            }}>
              <Table size={isMobile ? 'small' : 'medium'}>
                <TableHead>
                  <TableRow sx={{
                    bgcolor: alpha('#f8fafc', 0.8),
                    '& th': {
                      borderBottom: '2px solid',
                      borderColor: alpha('#4361ee', 0.1),
                      py: 2
                    }
                  }}>
                    <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Booking ID</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Service</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Amount</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Payment</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {bookingsData.map((booking, index) => (
                    <TableRow
                      key={booking.id}
                      hover
                      sx={{
                        '&:last-child td, &:last-child th': { border: 0 },
                        '&:hover': {
                          bgcolor: alpha('#4361ee', 0.02),
                        },
                        transition: 'all 0.2s ease',
                        animation: `fadeIn 0.5s ease ${index * 0.1}s`,
                        '@keyframes fadeIn': {
                          '0%': { opacity: 0, transform: 'translateY(10px)' },
                          '100%': { opacity: 1, transform: 'translateY(0)' }
                        }
                      }}
                    >
                      <TableCell>
                        <Typography variant="body2" sx={{
                          fontWeight: 700,
                          color: '#4361ee',
                          fontFamily: 'monospace',
                          bgcolor: alpha('#4361ee', 0.04),
                          px: 1.5,
                          py: 0.5,
                          borderRadius: 2,
                          display: 'inline-block'
                        }}>
                          {booking.id}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 500, color: '#1e293b' }}>
                          {booking.service}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ color: alpha('#1e293b', 0.7) }}>
                          {booking.date}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={booking.status}
                          size="small"
                          sx={{
                            bgcolor: alpha(getStatusColor(booking.status), 0.12),
                            color: getStatusColor(booking.status),
                            fontWeight: 700,
                            borderRadius: 2,
                            fontSize: '0.7rem',
                            height: 26,
                            border: '1px solid',
                            borderColor: alpha(getStatusColor(booking.status), 0.2),
                            '&:hover': {
                              bgcolor: alpha(getStatusColor(booking.status), 0.2),
                            }
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{
                          fontWeight: 700,
                          color: '#0f172a',
                          fontSize: '0.9rem'
                        }}>
                          {booking.amount}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              bgcolor: getStatusColor(booking.payment),
                              opacity: 0.8
                            }}
                          />
                          <Typography variant="caption" sx={{
                            color: getStatusColor(booking.payment),
                            fontWeight: 600
                          }}>
                            {booking.payment}
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Box sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mt: 3,
              pt: 2,
              borderTop: '1px solid',
              borderColor: alpha('#e2e8f0', 0.8)
            }}>
              <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6) }}>
                Showing 5 of 24 bookings
              </Typography>
              <Button
                endIcon={<ArrowForwardIcon />}
                sx={{
                  textTransform: 'none',
                  color: '#4361ee',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  '&:hover': {
                    bgcolor: alpha('#4361ee', 0.04),
                    gap: 1
                  }
                }}
              >
                View All Bookings
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{xs:12,md:4}}>
          <Stack spacing={3}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 3 },
                borderRadius: 4,
                bgcolor: 'white',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
                  borderColor: alpha('#4361ee', 0.2)
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box sx={{ bgcolor: alpha('#4361ee', 0.1), p: 1, borderRadius: 2 }}>
                    <ScheduleIcon sx={{ color: '#4361ee', fontSize: 22 }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a' }}>
                    Today's Schedule
                  </Typography>
                </Box>
                <Chip
                  label="3 Tasks"
                  size="small"
                  sx={{
                    bgcolor: alpha('#4361ee', 0.1),
                    color: '#4361ee',
                    fontWeight: 700,
                    borderRadius: 1.5,
                    fontSize: '0.7rem',
                    height: 24
                  }}
                />
              </Box>

              {upcomingBookings.map((booking, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    py: 2,
                    borderBottom: index < upcomingBookings.length - 1 ? '1px dashed' : 'none',
                    borderColor: alpha('#e2e8f0', 0.8),
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      bgcolor: alpha('#4361ee', 0.02),
                      transform: 'translateX(4px)',
                      borderRadius: 2,
                      px: 1,
                      mx: -1
                    }
                  }}
                >
                  <Box
                    sx={{
                      minWidth: { xs: 65, sm: 75 },
                      textAlign: 'center',
                      p: 1,
                      borderRadius: 2.5,
                      bgcolor: booking.status === 'confirmed'
                        ? alpha('#4361ee', 0.1)
                        : alpha('#f59e0b', 0.1),
                      border: '1px solid',
                      borderColor: booking.status === 'confirmed'
                        ? alpha('#4361ee', 0.2)
                        : alpha('#f59e0b', 0.2)
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 800,
                        color: booking.status === 'confirmed' ? '#4361ee' : '#f59e0b',
                        fontSize: '0.7rem'
                      }}
                    >
                      {booking.time}
                    </Typography>
                  </Box>

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        color: '#0f172a',
                        fontSize: { xs: '0.8rem', sm: '0.9rem' },
                        mb: 0.3
                      }}
                    >
                      {booking.service}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Avatar
                        sx={{
                          width: 18,
                          height: 18,
                          bgcolor: alpha('#4361ee', 0.2),
                          fontSize: '0.6rem',
                          fontWeight: 700,
                          color: '#4361ee'
                        }}
                      >
                        {booking.provider.split(' ').map(n => n[0]).join('')}
                      </Avatar>
                      <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.6), fontSize: { xs: '0.65rem', sm: '0.7rem' } }}>
                        {booking.provider}
                      </Typography>
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      bgcolor: booking.status === 'confirmed'
                        ? alpha('#4361ee', 0.1)
                        : alpha('#f59e0b', 0.1),
                      px: 1,
                      py: 0.5,
                      borderRadius: 1.5,
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        color: booking.status === 'confirmed' ? '#4361ee' : '#f59e0b',
                        fontWeight: 700,
                        fontSize: '0.65rem',
                        textTransform: 'uppercase'
                      }}
                    >
                      {booking.status}
                    </Typography>
                  </Box>
                </Box>
              ))}

              <Button
                fullWidth
                variant="outlined"
                size={isMobile ? 'small' : 'medium'}
                sx={{
                  mt: 3,
                  borderRadius: 3,
                  textTransform: 'none',
                  borderColor: '#e2e8f0',
                  color: '#475569',
                  bgcolor: 'white',
                  py: 1,
                  '&:hover': {
                    borderColor: '#4361ee',
                    bgcolor: alpha('#4361ee', 0.04),
                    color: '#4361ee'
                  }
                }}
              >
                View Full Schedule
              </Button>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 3 },
                borderRadius: 4,
                bgcolor: 'white',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 8px 30px rgba(0,0,0,0.04)',
                  borderColor: alpha('#4361ee', 0.2)
                }
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box sx={{ bgcolor: alpha('#f72585', 0.1), p: 1, borderRadius: 2 }}>
                    <StoreIcon sx={{ color: '#f72585', fontSize: 22 }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a' }}>
                    Popular in Store
                  </Typography>
                </Box>
                <IconButton
                  size="small"
                  sx={{
                    color: '#64748b',
                    bgcolor: alpha('#f1f5f9', 0.8),
                    '&:hover': {
                      bgcolor: alpha('#4361ee', 0.1),
                      color: '#4361ee'
                    }
                  }}
                >
                  <MoreVertIcon fontSize="small" />
                </IconButton>
              </Box>

              <Grid container spacing={2}>
                {storeItems.map((item, index) => (
                  <Grid item xs={12} key={index}>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        p: 1.5,
                        borderRadius: 3,
                        bgcolor: alpha('#f8fafc', 0.7),
                        border: '1px solid',
                        borderColor: alpha('#e2e8f0', 0.6),
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          bgcolor: 'white',
                          borderColor: alpha('#4361ee', 0.3),
                          transform: 'translateX(4px)',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                        }
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 2.5,
                            bgcolor: index === 0 ? alpha('#4361ee', 0.1) : index === 1 ? alpha('#f72585', 0.1) : alpha('#4cc9f0', 0.1),
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.5rem'
                          }}
                        >
                          {index === 0 && '🔧'}
                          {index === 1 && '💡'}
                          {index === 2 && '🔩'}
                        </Box>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 700, color: '#0f172a', fontSize: { xs: '0.85rem', sm: '0.9rem' } }}>
                            {item.name}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.3 }}>
                            <Typography variant="caption" sx={{
                              fontWeight: 800,
                              color: '#4361ee',
                              bgcolor: alpha('#4361ee', 0.1),
                              px: 0.8,
                              py: 0.3,
                              borderRadius: 1,
                              fontSize: { xs: '0.65rem', sm: '0.7rem' }
                            }}>
                              {item.price}
                            </Typography>
                            <Typography variant="caption" sx={{ color: alpha('#1e293b', 0.5), fontSize: { xs: '0.65rem', sm: '0.7rem' } }}>
                              {item.orders} sold
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                          <StarIcon sx={{ fontSize: 14, color: '#ffb703' }} />
                          <Typography variant="caption" sx={{ fontWeight: 700, color: '#1e293b' }}>
                            {item.rating}
                          </Typography>
                        </Box>
                        <Button
                          size="small"
                          variant="text"
                          sx={{
                            minWidth: 'auto',
                            px: 1.5,
                            py: 0.5,
                            borderRadius: 2,
                            fontSize: '0.65rem',
                            fontWeight: 700,
                            color: '#4361ee',
                            bgcolor: alpha('#4361ee', 0.08),
                            '&:hover': {
                              bgcolor: alpha('#4361ee', 0.15)
                            }
                          }}
                        >
                          Buy
                        </Button>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Button
                fullWidth
                variant="contained"
                size={isMobile ? 'small' : 'medium'}
                sx={{
                  mt: 3,
                  borderRadius: 3,
                  textTransform: 'none',
                  bgcolor: '#f72585',
                  py: 1,
                  boxShadow: '0 4px 10px rgba(247,37,133,0.2)',
                  '&:hover': {
                    bgcolor: '#d61e6b',
                    boxShadow: '0 6px 15px rgba(247,37,133,0.3)'
                  }
                }}
              >
                Visit Store →
              </Button>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 3 },
                borderRadius: 4,
                background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                color: 'white',
                border: 'none',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  top: -20,
                  right: -20,
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                  bgcolor: alpha('#4361ee', 0.2),
                  filter: 'blur(30px)'
                }}
              />

              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, position: 'relative' }}>
                Quick Actions
              </Typography>

              <Grid container spacing={2} sx={{ position: 'relative' }}>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                      color: '#ffffff',
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                      bgcolor: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: 2.5,
                      py: 1,
                      '&:hover': {
                        borderColor: 'rgba(255, 255, 255, 0.4)',
                        bgcolor: 'rgba(255, 255, 255, 0.1)'
                      }
                    }}
                    startIcon={<BookingIcon />}
                  >
                    Book Now
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                      color: '#ffffff',
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                      bgcolor: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: 2.5,
                      py: 1,
                      '&:hover': {
                        borderColor: 'rgba(255, 255, 255, 0.4)',
                        bgcolor: 'rgba(255, 255, 255, 0.1)'
                      }
                    }}
                    startIcon={<PaymentIcon />}
                  >
                    Pay Now
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                      color: '#ffffff',
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                      bgcolor: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: 2.5,
                      py: 1,
                      '&:hover': {
                        borderColor: 'rgba(255, 255, 255, 0.4)',
                        bgcolor: 'rgba(255, 255, 255, 0.1)'
                      }
                    }}
                    startIcon={<ScheduleIcon />}
                  >
                    Schedule
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                      color: '#ffffff',
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                      bgcolor: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: 2.5,
                      py: 1,
                      '&:hover': {
                        borderColor: 'rgba(255, 255, 255, 0.4)',
                        bgcolor: 'rgba(255, 255, 255, 0.1)'
                      }
                    }}
                    startIcon={<SupportAgentIcon />}
                  >
                    Support
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </Stack>
        </Grid>
      </Grid>
    </>
  );
};

export default DashboardContent;