import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Card, 
  CardContent, 
  Grid,
  IconButton,
  Tooltip,
  Paper,
  InputBase,
  Chip
} from '@mui/material';
import { 
  Plus, 
  Search, 
  Filter, 
  UserPlus, 
  Phone, 
  Mail, 
  CreditCard, 
  ExternalLink,
  Edit,
  Trash2
} from 'lucide-react';
import DataTable from '../../components/tables/DataTable';
import { GridColDef } from '@mui/x-data-grid';
import { Client } from '../../types';

const mockClients: Client[] = [
  { id: '1', name: 'James Wilson', companyName: 'Wilson Logistics', phoneNumber: '555-0101', address: '123 Industrial Way', creditLimit: 50000, outstandingAmount: 12500 },
  { id: '2', name: 'Sarah Connor', companyName: 'Cyberdyne Transport', phoneNumber: '555-0202', address: '456 Tech Park', creditLimit: 100000, outstandingAmount: 45000 },
  { id: '3', name: 'Thomas Mueller', companyName: 'Alpine Freight', phoneNumber: '555-0303', address: '789 Mountain Rd', creditLimit: 75000, outstandingAmount: 0 },
];

const ClientsPage: React.FC = () => {
  const [clients] = useState<Client[]>(mockClients);

  const columns: GridColDef[] = [
    { 
      field: 'name', 
      headerName: 'Client Details', 
      flex: 1.5,
      renderCell: (params) => (
        <Box sx={{ py: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 700 }}>{params.value}</Typography>
          <Typography variant="caption" color="text.secondary">{params.row.companyName}</Typography>
        </Box>
      )
    },
    { field: 'phoneNumber', headerName: 'Phone', flex: 1 },
    { 
      field: 'creditLimit', 
      headerName: 'Credit Limit', 
      flex: 1,
      renderCell: (params) => `$${params.value.toLocaleString()}`
    },
    { 
      field: 'outstandingAmount', 
      headerName: 'Balance', 
      flex: 1,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ color: params.value > 0 ? 'error.main' : 'success.main', fontWeight: 700 }}>
          ${params.value.toLocaleString()}
        </Typography>
      )
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 0.8,
      renderCell: (params) => {
        const usage = (params.row.outstandingAmount / params.row.creditLimit) * 100;
        return (
          <Chip 
            label={usage > 80 ? 'Near Limit' : 'Healthy'} 
            color={usage > 80 ? 'warning' : 'success'} 
            size="small" 
            variant="outlined"
          />
        );
      }
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      renderCell: () => (
        <Box>
          <Tooltip title="Edit"><IconButton size="small"><Edit size={18} /></IconButton></Tooltip>
          <Tooltip title="View Transaction"><IconButton size="small"><ExternalLink size={18} /></IconButton></Tooltip>
          <Tooltip title="Delete"><IconButton size="small" color="error"><Trash2 size={18} /></IconButton></Tooltip>
        </Box>
      )
    }
  ];

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>Client Management</Typography>
          <Typography variant="body2" color="text.secondary">Manage your B2B clients, credit limits, and outstanding balances.</Typography>
        </Box>
        <Button 
          variant="contained" 
          startIcon={<UserPlus size={20} />}
          sx={{ fontWeight: 700 }}
        >
          Add New Client
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card variant="outlined" sx={{ border: '1px solid', borderColor: 'divider' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Active Clients</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, mt: 1 }}>{clients.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card variant="outlined" sx={{ border: '1px solid', borderColor: 'divider' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Outstanding</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, mt: 1, color: 'error.main' }}>
                ${clients.reduce((acc, curr) => acc + curr.outstandingAmount, 0).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <DataTable rows={clients} columns={columns} />
    </Box>
  );
};

export default ClientsPage;
