import React from 'react';
import { 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  Toolbar, 
  Typography, 
  Box, 
  Divider,
  Avatar
} from '@mui/material';
import { 
  LayoutDashboard, 
  Fuel, 
  Truck, 
  Users, 
  ShoppingCart, 
  BarChart3, 
  FileText, 
  Settings 
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 260;

interface NavItem {
  text: string;
  icon: React.ReactNode;
  path: string;
}

const navItems: NavItem[] = [
  { text: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
  { text: 'Petrol Pumps', icon: <Fuel size={20} />, path: '/pumps' },
  { text: 'Tanker Fleet', icon: <Truck size={20} />, path: '/tankers' },
  { text: 'Client Management', icon: <Users size={20} />, path: '/clients' },
  { text: 'Fuel Purchases', icon: <ShoppingCart size={20} />, path: '/purchases' },
  { text: 'Deliveries', icon: <Truck size={20} />, path: '/deliveries' },
  { text: 'Analytics', icon: <BarChart3 size={20} />, path: '/analytics' },
  { text: 'Reports', icon: <FileText size={20} />, path: '/reports' },
];

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { 
          width: drawerWidth, 
          boxSizing: 'border-box',
          backgroundColor: '#0f172a', // Dark slate
        },
      }}
    >
      <Toolbar sx={{ display: 'flex', alignItems: 'center', py: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2 }}>
          <Box sx={{ 
            width: 40, 
            height: 40, 
            bgcolor: '#4f46e5', 
            borderRadius: 2, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: 'white' 
          }}>
            <Fuel size={24} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'white', letterSpacing: -0.5 }}>
            FuelFlow Pro
          </Typography>
        </Box>
      </Toolbar>

      <Box sx={{ flex: 1, overflow: 'auto', mt: 1 }}>
        <List sx={{ px: 2, gap: 0.5, display: 'flex', flexDirection: 'column' }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <ListItem key={item.text} disablePadding>
                <ListItemButton 
                  onClick={() => navigate(item.path)}
                  selected={isActive}
                  sx={{
                    borderRadius: 2,
                    py: 1.5,
                    color: isActive ? 'white' : '#94a3b8',
                    transition: 'all 0.2s',
                    '&.Mui-selected': {
                      backgroundColor: '#4f46e5',
                      color: 'white',
                      '&:hover': {
                        backgroundColor: '#4338ca',
                      },
                      '& .MuiListItemIcon-root': {
                        color: 'white',
                      },
                    },
                    '&:hover': {
                      backgroundColor: isActive ? '#4338ca' : '#1e293b',
                      color: 'white',
                      '& .MuiListItemIcon-root': {
                        color: 'white',
                      },
                    },
                  }}
                >
                  <ListItemIcon sx={{ 
                    minWidth: 36, 
                    color: isActive ? 'white' : '#64748b',
                    transition: 'color 0.2s'
                  }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    sx={{ 
                      '& .MuiListItemText-primary': {
                        fontSize: '0.875rem', 
                        fontWeight: isActive ? 600 : 500 
                      }
                    }} 
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      <Box sx={{ p: 2, borderTop: '1px solid #1e293b' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 1 }}>
          <Avatar sx={{ width: 32, height: 32, bgcolor: '#1e293b', fontSize: '0.75rem', fontWeight: 700 }}>
            JD
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body2" noWrap sx={{ color: 'white', fontWeight: 600 }}>
              James Dalton
            </Typography>
            <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mt: -0.5 }}>
              Senior Admin
            </Typography>
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
