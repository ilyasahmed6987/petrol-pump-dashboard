import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Grid, 
  Card, 
  CardContent, 
  Chip, 
  Avatar,
  IconButton,
  Tooltip,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem
} from '@mui/material';
import { Plus, Edit, Trash2, Truck, User as UserIcon, Fuel, MapPin, Search } from 'lucide-react';
import { mockTankers } from '../../utils/mockData';
import { Tanker, TankerStatus, FuelType } from '../../types';

const statusColors: Record<TankerStatus, any> = {
  [TankerStatus.FREE]: { color: 'success', icon: <Chip label="Free" color="success" size="small" /> },
  [TankerStatus.FILLING_DEPU]: { color: 'warning', icon: <Chip label="Filling Depu" color="warning" size="small" /> },
  [TankerStatus.ON_WAY]: { color: 'info', icon: <Chip label="On Way" color="info" size="small" /> },
  [TankerStatus.DELIVERED]: { color: 'primary', icon: <Chip label="Delivered" color="primary" size="small" /> },
};

const TankersPage: React.FC = () => {
  const [tankers, setTankers] = useState<Tanker[]>(mockTankers);
  const [open, setOpen] = useState(false);

  return (
    <Box>
      {/* Header section with accent */}
      <Box sx={{ mb: 6 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary' }}>Tanker Fleet Management</Typography>
          <Button 
            variant="contained" 
            startIcon={<Plus size={20} />}
            onClick={() => setOpen(true)}
            sx={{ px: 3, py: 1 }}
          >
            Add New Tanker
          </Button>
        </Box>
        <Typography variant="body1" color="text.secondary">
          Monitor your fleet's real-time operational status and delivery distribution.
        </Typography>
      </Box>

      {/* Analytics Summary */}
      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card variant="outlined" sx={{ bgcolor: 'background.paper' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>Capacity Distribution</Typography>
              <Typography variant="caption" color="primary" sx={{ fontWeight: 700 }}>LIVE UPDATES</Typography>
            </Box>
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase' }}>PETROL TOTAL</Typography>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>85,000L</Typography>
                    <LinearProgress variant="determinate" value={70} sx={{ height: 6, borderRadius: 3, bgcolor: '#f1f5f9', '& .MuiLinearProgress-bar': { bgcolor: '#4f46e5' } }} />
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase' }}>DIESEL TOTAL</Typography>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>120,500L</Typography>
                    <LinearProgress variant="determinate" value={45} sx={{ height: 6, borderRadius: 3, bgcolor: '#f1f5f9', '& .MuiLinearProgress-bar': { bgcolor: '#f59e0b' } }} />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
            <Card variant="outlined" sx={{ flex: 1, display: 'flex', alignItems: 'center', p: 3 }}>
              <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2 }}>
                <Truck size={24} />
              </Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>{tankers.filter(t => t.status === TankerStatus.FREE).length}</Typography>
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>TANKERS AVAILABLE</Typography>
              </Box>
            </Card>
            <Card variant="outlined" sx={{ flex: 1, display: 'flex', alignItems: 'center', p: 3 }}>
              <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2 }}>
                <MapPin size={24} />
              </Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>{tankers.filter(t => t.status === TankerStatus.ON_WAY).length}</Typography>
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>ACTIVE DELIVERIES</Typography>
              </Box>
            </Card>
          </Box>
        </Grid>
      </Grid>

      <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 3 }}>INDIVIDUAL TANKER UNITS</Typography>

      <Grid container spacing={3}>
        {tankers.map((tanker) => {
          const statusConfig = statusColors[tanker.status];
          return (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={tanker.id}>
              <Card sx={{ height: '100%', border: '1px solid', borderColor: 'divider', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                    <Box sx={{ 
                      width: 40, 
                      height: 40, 
                      borderRadius: 1.5, 
                      bgcolor: tanker.fuelType === FuelType.PETROL ? '#e0e7ff' : '#fef3c7',
                      color: tanker.fuelType === FuelType.PETROL ? '#4338ca' : '#b45309',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Truck size={20} />
                    </Box>
                    <Box sx={{ 
                      bgcolor: `${statusConfig.color}.lighter`, 
                      color: `${statusConfig.color}.dark`,
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1,
                      fontSize: 10,
                      fontWeight: 800,
                      textTransform: 'uppercase'
                    }}>
                      {tanker.status.replace('_', ' ')}
                    </Box>
                  </Box>
                  
                  <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: -0.5 }}>{tanker.tankerNumber}</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 3 }}>
                    {tanker.capacity.toLocaleString()}L {tanker.fuelType} Capacity
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                    <Avatar sx={{ width: 24, height: 24, bgcolor: '#f1f5f9', color: '#64748b', fontSize: 10, fontWeight: 700 }}>
                      {tanker.driverName.split(' ').map(n => n[0]).join('')}
                    </Avatar>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{tanker.driverName}</Typography>
                  </Box>

                  <Box sx={{ pt: 2, borderTop: '1px solid', borderColor: '#f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Button size="small" variant="text" sx={{ color: 'text.secondary', fontSize: 11, fontWeight: 700 }}>TRACK UNIT</Button>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <IconButton size="small" sx={{ color: 'text.secondary' }}><Edit size={16} /></IconButton>
                      <IconButton size="small" color="error"><Trash2 size={16} /></IconButton>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Add Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Add New Tanker</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={3} sx={{ mt: 0.5 }}>
            <Grid size={{ xs: 12 }}>
              <TextField fullWidth label="Tanker Number" placeholder="e.g. TN-1234" />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField fullWidth label="Driver Name" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Capacity (L)" type="number" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth select label="Fuel Type" defaultValue={FuelType.PETROL}>
                <MenuItem value={FuelType.PETROL}>Petrol</MenuItem>
                <MenuItem value={FuelType.DIESEL}>Diesel</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField fullWidth select label="Initial Status" defaultValue={TankerStatus.FREE}>
                {Object.values(TankerStatus).map(status => (
                  <MenuItem key={status} value={status}>{status}</MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2, px: 3 }}>
          <Button onClick={() => setOpen(false)} color="inherit">Cancel</Button>
          <Button variant="contained" onClick={() => setOpen(false)}>Add Tanker</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TankersPage;
