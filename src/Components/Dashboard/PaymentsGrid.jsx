import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  IconButton,
  alpha
} from '@mui/material';
import {
  Download as DownloadIcon,
  Visibility as VisibilityIcon,
  Receipt as ReceiptIcon
} from '@mui/icons-material';

export const PaymentsGrid = ({ payments = [], onViewInvoice, onDownload, onFilter }) => {
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'paid': return '#10b981';
      case 'pending': return '#f59e0b';
      case 'failed': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
          Payments
        </Typography>
        <Button
          variant="outlined"
          onClick={onFilter}
          sx={{
            borderRadius: 3,
            textTransform: 'none',
            borderColor: '#e2e8f0',
            color: '#475569',
            '&:hover': {
              borderColor: '#4361ee',
              bgcolor: alpha('#4361ee', 0.04),
              color: '#4361ee'
            }
          }}
        >
          Filter
        </Button>
      </Box>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          border: '1px solid #e2e8f0',
          overflow: 'hidden'
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: alpha('#f8fafc', 0.8) }}>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Invoice ID</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Booking ID</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Service</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Date</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Amount</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Payment Method</TableCell>
                <TableCell sx={{ fontWeight: 700, color: '#0f172a' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {payments.map((payment) => (
                <TableRow
                  key={payment.id}
                  hover
                  sx={{
                    '&:hover': { bgcolor: alpha('#4361ee', 0.02) }
                  }}
                >
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#4361ee' }}>
                      {payment.id}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#64748b' }}>
                      {payment.bookingId}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500, color: '#1e293b' }}>
                      {payment.service}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#64748b' }}>
                      {payment.date}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#0f172a' }}>
                      {payment.amount}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={payment.status}
                      size="small"
                      sx={{
                        bgcolor: alpha(getStatusColor(payment.status), 0.1),
                        color: getStatusColor(payment.status),
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        height: 26
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#64748b' }}>
                      {payment.paymentMethod}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton
                        size="small"
                        onClick={() => onViewInvoice?.(payment)}
                        sx={{
                          color: '#4361ee',
                          bgcolor: alpha('#4361ee', 0.1),
                          '&:hover': { bgcolor: alpha('#4361ee', 0.2) }
                        }}
                      >
                        <ReceiptIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => onDownload?.(payment)}
                        sx={{
                          color: '#10b981',
                          bgcolor: alpha('#10b981', 0.1),
                          '&:hover': { bgcolor: alpha('#10b981', 0.2) }
                        }}
                      >
                        <DownloadIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};