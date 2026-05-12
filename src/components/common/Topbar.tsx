import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  IconButton, 
  Typography, 
  Box, 
  Avatar, 
  Menu, 
  MenuItem, 
  Tooltip,
  Badge,
  Divider,
  InputBase,
  Paper
} from '@mui/material';
import { 
  Menu as MenuIcon, 
  Sun, 
  Moon, 
  Bell, 
  User as UserIcon,
  LogOut,
  ChevronDown,
  Settings,
  Search
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

const Topbar: React.FC = () => {
  const { mode, toggleMode, user, logout } = useAppStore();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    logout();
  };

  return (
    <AppBar 
      position="fixed" 
      elevation={0}
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: mode === 'light' ? 'background.paper' : '#0f172a',
        color: 'text.primary',
        borderBottom: '1px solid',
        borderColor: 'divider'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', height: 64, px: { xs: 2, sm: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          
          <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1.2 }}>
              Operational Overview
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              May 12, 2026 • System status: Optimal
            </Typography>
          </Box>

          <Paper
            elevation={0}
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              width: 320,
              bgcolor: mode === 'light' ? '#f1f5f9' : '#1e293b',
              borderRadius: '20px',
              px: 2,
              height: 40,
              ml: 2,
              border: '1px solid transparent',
              '&:focus-within': {
                border: '1px solid',
                borderColor: 'primary.main',
                bgcolor: 'background.paper'
              }
            }}
          >
            <Search size={18} color="#94a3b8" />
            <InputBase
              placeholder="Search tankers, invoices..."
              sx={{ ml: 1, flex: 1, fontSize: '0.875rem' }}
            />
          </Paper>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title={mode === 'light' ? "Dark Mode" : "Light Mode"}>
            <IconButton onClick={toggleMode} color="inherit" sx={{ p: 1.25 }}>
              {mode === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </IconButton>
          </Tooltip>

          <IconButton color="inherit" sx={{ p: 1.25 }}>
            <Badge 
              variant="dot" 
              color="error"
              sx={{ '& .MuiBadge-badge': { top: 4, right: 4, border: '2px solid white' } }}
            >
              <Bell size={20} />
            </Badge>
          </IconButton>

          <Divider orientation="vertical" flexItem sx={{ mx: 1.5, height: 24, alignSelf: 'center' }} />

          <Box 
            onClick={handleMenu}
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5, 
              cursor: 'pointer',
              ml: 1,
              p: 0.5,
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.04)'
              }
            }}
          >
            <Avatar 
              sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontWeight: 700, fontSize: '0.875rem' }}
              src={user?.avatar}
            >
              {user?.name?.charAt(0) || <UserIcon size={18} />}
            </Avatar>
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <Typography variant="subtitle2" sx={{ lineHeight: 1, fontWeight: 700 }}>
                {user?.name || 'James Dalton'}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                {user?.role || 'Senior Admin'}
              </Typography>
            </Box>
            <ChevronDown size={14} color="#64748b" />
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            slotProps={{
              paper: {
                sx: { 
                  width: 200, 
                  mt: 1.5, 
                  borderRadius: 3, 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)' 
                }
              }
            }}
          >
            <MenuItem onClick={handleClose} sx={{ py: 1, gap: 1.5, fontSize: '0.875rem' }}>
              <UserIcon size={18} /> Profile
            </MenuItem>
            <MenuItem onClick={handleClose} sx={{ py: 1, gap: 1.5, fontSize: '0.875rem' }}>
              <Settings size={18} /> Settings
            </MenuItem>
            <Divider sx={{ my: 1 }} />
            <MenuItem onClick={handleLogout} sx={{ py: 1, gap: 1.5, fontSize: '0.875rem', color: 'error.main' }}>
              <LogOut size={18} /> Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
