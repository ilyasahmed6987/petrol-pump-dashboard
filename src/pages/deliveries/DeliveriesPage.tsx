import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Card, 
  CardContent, 
  Grid,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Divider,
  Paper,
  Stack
} from '@mui/material';
import { 
  Plus, 
  Eye, 
  Clock, 
  CheckCircle, 
  Truck, 
  DollarSign, 
  MoreHorizontal,
  ChevronRight,
  TrendingUp,
  CreditCard
} from 'lucide-react';
import DataTable from '../../components/tables/DataTable';
import { GridColDef } from '@mui/x-data-grid';
import { Delivery, DeliveryStatus, FuelType, PaymentMethod } from '../../types';

const mockDeliveries: any[] = [
  { 
    id: 'D-001', 
    clientName: 'Wilson Logistics', 
    fuelType: FuelType.PETROL, 
    quantity: 5000, 
    date: '2026-05-10', 
    rate: 1.25, 
    status: DeliveryStatus.DELIVERED,
    totalAmount: 6250,
    paymentStatus: 'Paid'
  },
  { 
    id: 'D-002', 
    clientName: 'Alpine Freight', 
    fuelType: FuelType.DIESEL, 
    quantity: 8000, 
    date: '2026-05-12', 
    rate: 1.10, 
    status: DeliveryStatus.ON_WAY,
    totalAmount: 8800,
    paymentStatus: 'Pending'
  },
];

const statusColors: Record<DeliveryStatus, any> = {
  [DeliveryStatus.FILLING_DEPU]: { color: 'warning', label: 'Filling Depu' },
  [DeliveryStatus.ON_WAY]: { color: 'info', label: 'On Way' },
  [DeliveryStatus.DELIVERED]: { color: 'success', label: 'Delivered' },
};

const DeliveriesPage: React.FC = () => {
  const [deliveries] = useState(mockDeliveries);
  const [openPayment, setOpenPayment] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState<any>(null);

  const handleOpenPayment = (delivery: any) => {
    setSelectedDelivery(delivery);
    setOpenPayment(true);
  };

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'clientName', headerName: 'Client', flex: 1.2 },
    { 
      field: 'fuelType', 
      headerName: 'Fuel', 
      width: 120,
      renderCell: (params) => (
        <Chip 
          label={params.value} 
          size="small" 
          variant="outlined" 
          color={params.value === FuelType.PETROL ? 'primary' : 'warning'} 
        />
      )
    },
    { field: 'quantity', headerName: 'Qty (L)', width: 100 },
    { 
      field: 'totalAmount', 
      headerName: 'Amount', 
      width: 120,
      renderCell: (params) => `$${params.value.toLocaleString()}`
    },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 150,
      renderCell: (params) => (
        <Chip 
          label={statusColors[params.value as DeliveryStatus].label} 
          color={statusColors[params.value as DeliveryStatus].color} 
          size="small"
        />
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button 
            size="small" 
            variant="outlined" 
            onClick={() => handleOpenPayment(params.row)}
            disabled={params.row.status !== DeliveryStatus.DELIVERED || params.row.paymentStatus === 'Paid'}
          >
            Payment
          </Button>
          <IconButton size="small"><Eye size={18} /></IconButton>
        </Box>
      )
    }
  ];

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>Delivery Management</Typography>
          <Typography variant="body2" color="text.secondary">Track active deliveries and manage client payments.</Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<Truck size={20} />}
          sx={{ fontWeight: 700 }}
        >
          Dispatch New Load
        </Button>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, borderRadius: 3 }}>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'info.lighter', color: 'info.main' }}>
              <Truck size={28} />
            </Box>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>5</Typography>
              <Typography variant="body2" color="text.secondary">Active Deliveries</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, borderRadius: 3 }}>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'success.lighter', color: 'success.main' }}>
              <CheckCircle size={28} />
            </Box>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>12</Typography>
              <Typography variant="body2" color="text.secondary">Delivered Today</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <DataTable rows={deliveries} columns={columns} />

      {/* Payment Form Dialog */}
      <Dialog open={openPayment} onClose={() => setOpenPayment(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
          <CreditCard size={24} color="#1a73e8" />
          Record Delivery Payment
        </DialogTitle>
        <DialogContent dividers>
          {selectedDelivery && (
            <Box sx={{ mb: 3, p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="caption" color="text.secondary">CLIENT</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{selectedDelivery.clientName}</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="caption" color="text.secondary">TOTAL AMOUNT</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    ${selectedDelivery.totalAmount.toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          )}

          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              <TextField fullWidth label="Payment Amount" type="number" placeholder="Enter amount received" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth select label="Payment Method" defaultValue={PaymentMethod.CASH}>
                {Object.values(PaymentMethod).map(m => (
                  <MenuItem key={m} value={m}>{m}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Payment Date" type="date" slotProps={{ inputLabel: { shrink: true } }} defaultValue={new Date().toISOString().split('T')[0]} />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField fullWidth label="Internal Notes" multiline rows={2} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2, px: 3 }}>
          <Button onClick={() => setOpenPayment(false)} color="inherit">Cancel</Button>
          <Button variant="contained" onClick={() => setOpenPayment(false)}>Confirm Payment</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DeliveriesPage;
