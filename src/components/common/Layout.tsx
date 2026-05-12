import React from 'react';
import { Box, Toolbar, Container, Paper, Typography, Button } from '@mui/material';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Outlet } from 'react-router-dom';

const Layout: React.FC = () => {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Topbar />
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { sm: `calc(100% - 260px)` },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Toolbar /> {/* Spacer for Topbar */}
        <Container maxWidth="xl" sx={{ mt: 4, mb: 4, flex: 1 }}>
          <Outlet />
        </Container>
        
        {/* Professional Polish Footer */}
        <Paper 
          component="footer" 
          square 
          elevation={0}
          sx={{ 
            height: 56, 
            px: 4, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            borderTop: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ 
                width: 8, 
                height: 8, 
                borderRadius: '50%', 
                bgcolor: 'success.main',
                animation: 'pulse 2s infinite'
              }} />
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                Server Status: Live (us-east-1)
              </Typography>
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ borderLeft: '1px solid', borderColor: 'divider', pl: 4 }}>
              Last Backup: 12:45 PM
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button size="small" variant="outlined" sx={{ fontSize: '0.75rem', py: 0.5 }}>
              Download PDF Report
            </Button>
            <Button size="small" variant="contained" sx={{ fontSize: '0.75rem', py: 0.5, fontWeight: 700 }}>
              Create New Order
            </Button>
          </Box>
        </Paper>
      </Box>
      <style>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
      `}</style>
    </Box>
  );
};

export default Layout;
