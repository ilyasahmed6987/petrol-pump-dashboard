import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Chip, 
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Tooltip,
  LinearProgress
} from '@mui/material';
import { Plus, Edit, Trash2, Eye, MapPin, Phone, User as UserIcon } from 'lucide-react';
import DataTable from '../../components/tables/DataTable';
import { mockPumps } from '../../utils/mockData';
import { PetrolPump } from '../../types';
import { GridColDef } from '@mui/x-data-grid';

const PumpsPage: React.FC = () => {
  const [pumps, setPumps] = useState<PetrolPump[]>(mockPumps);
  const [open, setOpen] = useState(false);
  const [currentPump, setCurrentPump] = useState<Partial<PetrolPump> | null>(null);

  const handleOpen = (pump: PetrolPump | null = null) => {
    setCurrentPump(pump || {
      name: '',
      location: '',
      petrolCapacity: 0,
      dieselCapacity: 0,
      currentPetrolStock: 0,
      currentDieselStock: 0,
      managerName: '',
      contactNumber: ''
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentPump(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this petrol pump?')) {
      setPumps(pumps.filter(p => p.id !== id));
    }
  };

  const columns: GridColDef[] = [
    { 
      field: 'name', 
      headerName: 'Pump Name', 
      flex: 1.5,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', flexDirection: 'column', py: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 700 }}>{params.value}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <MapPin size={12} color="#64748b" />
            <Typography variant="caption" color="text.secondary">{params.row.location}</Typography>
          </Box>
        </Box>
      )
    },
    { 
      field: 'stock', 
      headerName: 'Stock Status', 
      flex: 2,
      renderCell: (params) => {
        const pPercent = (params.row.currentPetrolStock / params.row.petrolCapacity) * 100;
        const dPercent = (params.row.currentDieselStock / params.row.dieselCapacity) * 100;
        return (
          <Box sx={{ width: '100%', py: 1 }}>
            <Box sx={{ mb: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography sx={{ fontSize: "10px", fontWeight: 700 }}>PETROL</Typography>
                <Typography sx={{ fontSize: "10px", color: pPercent < 20 ? 'error.main' : 'text.secondary' }}>
                  {params.row.currentPetrolStock} / {params.row.petrolCapacity}L
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={pPercent} 
                color={pPercent < 20 ? 'error' : 'primary'} 
                sx={{ height: 4, borderRadius: 2 }}
              />
            </Box>
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography sx={{ fontSize: "10px", fontWeight: 700 }}>DIESEL</Typography>
                <Typography sx={{ fontSize: "10px", color: dPercent < 20 ? 'error.main' : 'text.secondary' }}>
                  {params.row.currentDieselStock} / {params.row.dieselCapacity}L
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={dPercent} 
                color={dPercent < 20 ? 'error' : 'warning'} 
                sx={{ height: 4, borderRadius: 2 }}
              />
            </Box>
          </Box>
        );
      }
    },
    { 
      field: 'managerName', 
      headerName: 'Manager', 
      flex: 1,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <UserIcon size={16} />
          <Typography variant="body2">{params.value}</Typography>
        </Box>
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <Tooltip title="View Details">
            <IconButton size="small"><Eye size={18} /></IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={() => handleOpen(params.row)}><Edit size={18} /></IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton size="small" color="error" onClick={() => handleDelete(params.row.id)}><Trash2 size={18} /></IconButton>
          </Tooltip>
        </Box>
      )
    }
  ];

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>Petrol Pump Management</Typography>
          <Typography variant="body2" color="text.secondary">Manage your pump network and monitor stock levels in real-time.</Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<Plus size={20} />}
          onClick={() => handleOpen()}
          sx={{ fontWeight: 700 }}
        >
          Add New Pump
        </Button>
      </Box>

      {/* Low Stock Alerts Summary */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{ p: 2, bgcolor: 'error.lighter', borderRadius: 3, border: '1px solid', borderColor: 'error.light' }}>
            <Typography variant="h6" sx={{ color: 'error.dark', fontWeight: 700 }}>2 Alerts</Typography>
            <Typography variant="body2" sx={{ color: 'error.main' }}>Pumps with critical stock level (&lt;20%)</Typography>
          </Box>
        </Grid>
      </Grid>

      <DataTable rows={pumps} columns={columns} />

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>
          {currentPump?.id ? 'Edit Petrol Pump' : 'Add New Petrol Pump'}
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={3} sx={{ mt: 0.5 }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Pump Name" defaultValue={currentPump?.name} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Location" defaultValue={currentPump?.location} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Petrol Capacity (L)" type="number" defaultValue={currentPump?.petrolCapacity} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Diesel Capacity (L)" type="number" defaultValue={currentPump?.dieselCapacity} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Manager Name" defaultValue={currentPump?.managerName} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField fullWidth label="Contact Number" defaultValue={currentPump?.contactNumber} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2, px: 3 }}>
          <Button onClick={handleClose} color="inherit">Cancel</Button>
          <Button variant="contained" onClick={handleClose}>Save Changes</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PumpsPage;
