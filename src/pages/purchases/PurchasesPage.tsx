import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Card, 
  CardContent, 
  Grid,
  TextField,
  MenuItem,
  InputAdornment,
  Divider,
  Paper,
  IconButton,
  Stack,
  Alert
} from '@mui/material';
import { 
  ShoppingCart, 
  ArrowRight, 
  Plus, 
  FileUp, 
  Calculator,
  History
} from 'lucide-react';
import { FuelType, TankerStatus } from '../../types';
import { mockTankers, mockPumps } from '../../utils/mockData';
import DataTable from '../../components/tables/DataTable';
import { GridColDef } from '@mui/x-data-grid';

const PurchasesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'form' | 'history'>('form');

  const purchaseHistory: any[] = [
    { id: 'PO-001', fuelType: 'Petrol', quantity: 10000, rate: 1.15, date: '2026-05-10', total: 11500, status: 'Received' },
    { id: 'PO-002', fuelType: 'Diesel', quantity: 5000, rate: 1.05, date: '2026-05-11', total: 5250, status: 'In Transit' },
  ];

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'Order ID', width: 120 },
    { field: 'date', headerName: 'Date', width: 130 },
    { field: 'fuelType', headerName: 'Fuel', width: 100 },
    { field: 'quantity', headerName: 'Qty (L)', width: 100 },
    { field: 'rate', headerName: 'Rate ($)', width: 100 },
    { field: 'total', headerName: 'Total Val', width: 130, renderCell: (params) => `$${params.value.toLocaleString()}` },
    { field: 'status', headerName: 'Status', width: 130 },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>Fuel Procurement</Typography>
          <Typography variant="body2" color="text.secondary">Order fuel for your stations and track inventory inflow.</Typography>
        </Box>
        <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, p: 0.5, border: '1px solid', borderColor: 'divider' }}>
          <Button 
            size="small" 
            variant={activeTab === 'form' ? 'contained' : 'text'} 
            onClick={() => setActiveTab('form')}
            sx={{ px: 2 }}
          >
            New Purchase
          </Button>
          <Button 
            size="small" 
            variant={activeTab === 'history' ? 'contained' : 'text'} 
            onClick={() => setActiveTab('history')}
            sx={{ px: 2 }}
          >
            History
          </Button>
        </Box>
      </Box>

      {activeTab === 'form' ? (
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <Card sx={{ borderRadius: 4 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Purchase Details</Typography>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField fullWidth select label="Fuel Type" defaultValue={FuelType.PETROL}>
                      <MenuItem value={FuelType.PETROL}>Petrol</MenuItem>
                      <MenuItem value={FuelType.DIESEL}>Diesel</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField 
                      fullWidth 
                      label="Quantity" 
                      type="number" 
                      slotProps={{ input: { endAdornment: <InputAdornment position="end">Liters</InputAdornment> } }} 
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField 
                      fullWidth 
                      label="Purchase Rate" 
                      type="number" 
                      slotProps={{ input: { startAdornment: <InputAdornment position="start">$</InputAdornment> } }} 
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField fullWidth label="Supplier Name" placeholder="Ex: Shell Petroleum" />
                  </Grid>
                  
                  <Grid size={{ xs: 12 }}>
                    <Divider sx={{ my: 2 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>LOGISTICS & DESTINATION</Typography>
                    </Divider>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField fullWidth select label="Assign Tanker" defaultValue="">
                      {mockTankers.filter(t => t.status === TankerStatus.FREE).map(t => (
                        <MenuItem key={t.id} value={t.id}>{t.tankerNumber} ({t.driverName})</MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField fullWidth select label="Destination Pump" defaultValue="">
                      {mockPumps.map(p => (
                        <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                </Grid>

                <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
                  <Button variant="contained" size="large" sx={{ py: 1.5, px: 4, fontWeight: 700 }}>
                    Place Order
                  </Button>
                  <Button variant="outlined" size="large" startIcon={<FileUp size={20} />}>
                    Upload Invoice
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <Card sx={{ bgcolor: 'background.paper', border: '2px dashed', borderColor: 'primary.light', borderRadius: 4 }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <Calculator size={24} color="#1a73e8" />
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>Cost Estimator</Typography>
                </Box>
                
                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>$0.00</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Transport Charges</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>$0.00</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Driver Base Pay</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>$0.00</Typography>
                  </Box>
                  <Divider />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>Estimated Total</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>$0.00</Typography>
                  </Box>
                </Stack>

                <Alert severity="info" sx={{ mt: 4, borderRadius: 2 }}>
                  Costs are calculated based on current market rates and distance.
                </Alert>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      ) : (
        <DataTable rows={purchaseHistory} columns={columns} />
      )}
    </Box>
  );
};

export default PurchasesPage;
