import React from 'react';
import { 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  LinearProgress,
  IconButton,
  Button,
  Avatar,
  Divider,
  Paper
} from '@mui/material';
import { 
  TrendingUp, 
  Droplet, 
  DollarSign, 
  Truck, 
  Clock, 
  AlertTriangle,
  MoreVertical,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingCart
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { mockDashboardStats, mockActivities } from '../../utils/mockData';

const COLORS = ['#1a73e8', '#f50057', '#00c853', '#ff9100'];

const StatCard = ({ title, value, subValue, icon, color, trend, progress }: any) => (
  <Card sx={{ height: '100%', border: '1px solid', borderColor: 'divider' }}>
    <CardContent sx={{ p: 2.5 }}>
      <Typography 
        variant="caption" 
        sx={{ 
          display: 'block', 
          color: color === 'error.main' ? 'error.main' : 'text.secondary', 
          fontWeight: 800, 
          textTransform: 'uppercase', 
          letterSpacing: '0.05em',
          mb: 0.5
        }}
      >
        {title}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary' }}>
          {value}
        </Typography>
        {typeof value === 'string' && value.includes('Liters') && (
          <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>Liters</Typography>
        )}
      </Box>
      
      {progress !== undefined ? (
        <Box sx={{ mt: 2 }}>
          <LinearProgress 
            variant="determinate" 
            value={progress} 
            sx={{ 
              height: 6, 
              borderRadius: 3, 
              bgcolor: 'divider',
              '& .MuiLinearProgress-bar': { borderRadius: 3, bgcolor: '#4f46e5' }
            }} 
          />
        </Box>
      ) : trend ? (
        <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.5, color: trend > 0 ? 'emerald.600' : 'error.main' }}>
          {trend > 0 ? <ArrowUpRight size={14} color="#059669" /> : <ArrowDownRight size={14} />}
          <Typography variant="caption" sx={{ fontWeight: 700, color: trend > 0 ? '#059669' : 'error.main' }}>
            {trend > 0 ? '+' : ''}{trend}% from last month
          </Typography>
        </Box>
      ) : subValue ? (
        <Typography variant="caption" sx={{ mt: 1.5, display: 'block', color: 'text.secondary', fontWeight: 500, fontStyle: 'italic' }}>
          {subValue}
        </Typography>
      ) : null}
    </CardContent>
  </Card>
);

const Dashboard: React.FC = () => {
  return (
    <Box>
      <Grid container spacing={3}>
        {/* Stat Cards */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Total Fuel Sales" 
            value={`$${mockDashboardStats.totalSales.toLocaleString()}`} 
            color="primary.main"
            trend={12.5}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Petrol Inventory" 
            value={`${mockDashboardStats.totalPetrolStock.toLocaleString()}`} 
            progress={65}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Active Tankers" 
            value="3" 
            subValue="1 In Depot (Filling)"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard 
            title="Pending Recoveries" 
            value={`$${mockDashboardStats.pendingRecoveries.toLocaleString()}`} 
            color="error.main"
            trend={-2.4}
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ height: 460 }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6 }}>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>Fuel Delivery Trends</Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button size="small" variant="outlined" sx={{ borderRadius: 1.5, px: 2, py: 0.5, border: '1px solid', borderColor: '#e2e8f0', color: 'text.secondary' }}>Diesel</Button>
                  <Button size="small" variant="contained" sx={{ borderRadius: 1.5, px: 2, py: 0.5, bgcolor: '#eef2ff', color: '#4338ca', '&:hover': { bgcolor: '#e0e7ff' }, boxShadow: 'none' }}>Petrol</Button>
                </Box>
              </Box>
              <Box sx={{ height: 320, width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockDashboardStats.monthlyRevenue}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="month" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: '#94a3b8' }}
                      dy={10}
                    />
                    <YAxis 
                      hide={true}
                    />
                    <Tooltip 
                      contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#4f46e5" 
                      fillOpacity={1} 
                      fill="url(#colorRevenue)" 
                      strokeWidth={4}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, height: '100%' }}>
            {/* Tanker Dispatch Status */}
            <Card sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>Tanker Dispatch Status</Typography>
              </Box>
              <CardContent sx={{ flex: 1, p: 2 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {[
                    { id: '04', status: 'DONE', driver: 'Rahul K.', details: '12,000L Diesel', loc: 'Metro Station X', color: 'success' },
                    { id: '01', status: 'TRANSIT', driver: 'Sam L.', details: 'ETA 14:30', loc: 'Airport Depot', color: 'warning' },
                    { id: '03', status: 'IDLE', driver: 'Maintenace', details: 'Scheduled', loc: 'North Pump', color: 'info' }
                  ].map((tanker, i) => (
                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2, opacity: tanker.status === 'IDLE' ? 0.6 : 1 }}>
                      <Box sx={{ 
                        width: 40, 
                        height: 40, 
                        borderRadius: 2, 
                        bgcolor: `${tanker.color}.lighter`, 
                        border: '1px solid',
                        borderColor: `${tanker.color}.light`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Typography variant="caption" sx={{ fontSize: 8, fontWeight: 800, color: `${tanker.color}.dark`, lineHeight: 1 }}>TK</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 900, color: `${tanker.color}.dark`, lineHeight: 1 }}>{tanker.id}</Typography>
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" sx={{ fontWeight: 800, display: 'block', color: 'text.primary' }}>
                          {tanker.status === 'DONE' ? 'Delivered: ' : tanker.status === 'TRANSIT' ? 'En Route: ' : 'Standby: '} {tanker.loc}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                          Driver: {tanker.driver} • {tanker.details}
                        </Typography>
                      </Box>
                      <Box sx={{ 
                        bgcolor: `${tanker.color}.lighter`, 
                        color: `${tanker.color}.dark`,
                        px: 1,
                        py: 0.25,
                        borderRadius: 1,
                        fontSize: 9,
                        fontWeight: 800
                      }}>
                        {tanker.status}
                      </Box>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>

            {/* Low Stock Alert Card */}
            <Card sx={{ bgcolor: '#ea580c', color: 'white', position: 'relative' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.8 }}>
                    Low Stock Alert
                  </Typography>
                  <AlertTriangle size={20} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>Highway Pump 02</Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>Diesel capacity {'<'} 15% (850L remaining)</Typography>
              </CardContent>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
