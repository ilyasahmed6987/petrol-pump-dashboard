import React from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Grid, 
  Card, 
  CardContent, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  ListItemSecondaryAction,
  IconButton,
  Divider,
  Paper,
  Stack
} from '@mui/material';
import { 
  FileText, 
  Download, 
  Printer, 
  Calendar, 
  ChevronRight, 
  BarChart3, 
  Settings,
  Filter
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { mockPumps } from '../../utils/mockData';

const ReportsPage: React.FC = () => {
  const generatePDF = (title: string) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text('FuelFlow PRO - Reports', 14, 22);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);
    doc.text(`Report Type: ${title}`, 14, 36);
    
    doc.setDrawColor(200);
    doc.line(14, 42, 196, 42);
    
    // Content based on title
    if (title === 'Stock Report') {
      const body = mockPumps.map(p => [
        p.name,
        p.location,
        `${p.currentPetrolStock} / ${p.petrolCapacity}L`,
        `${p.currentDieselStock} / ${p.dieselCapacity}L`
      ]);
      
      autoTable(doc, {
        startY: 50,
        head: [['Pump Name', 'Location', 'Petrol Stock', 'Diesel Stock']],
        body: body,
      });
    } else {
      doc.text("Sample data for " + title, 14, 50);
    }
    
    doc.save(`FuelFlow_${title.replace(' ', '_')}.pdf`);
  };

  const reportTypes = [
    { title: 'Inventory Analytics', description: 'Real-time fuel levels across all stations', icon: <BarChart3 size={20}/>, color: '#4f46e5' },
    { title: 'Revenue Report', description: 'Financial summary and transaction logs', icon: <FileText size={20}/>, color: '#10b981' },
    { title: 'Compliance Logs', description: 'Outstanding balances and credit audits', icon: <FileText size={20}/>, color: '#ef4444' },
    { title: 'Logistics Overview', description: 'Fleet performance and delivery logs', icon: <Calendar size={20}/>, color: '#f59e0b' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 6 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>Reporting Center</Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="outlined" startIcon={<Calendar size={18} />}>Custom Range</Button>
            <Button variant="contained" startIcon={<Printer size={18} />}>System Print</Button>
          </Box>
        </Box>
        <Typography variant="body1" color="text.secondary">
          Export institutional data into cryptographically signed PDF documents.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card variant="outlined" sx={{ borderRadius: 4, overflow: 'hidden' }}>
            <Box sx={{ bgcolor: '#f8fafc', p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>AVAILABLE REPORT TYPES</Typography>
            </Box>
            <CardContent sx={{ p: 0 }}>
              <List sx={{ p: 0 }}>
                {reportTypes.map((report, index) => (
                  <React.Fragment key={report.title}>
                    <ListItem 
                      sx={{ 
                        py: 3, 
                        px: 4,
                        transition: 'background-color 0.2s',
                        '&:hover': { bgcolor: 'rgba(79, 70, 229, 0.03)', cursor: 'pointer' }
                      }}
                      onClick={() => generatePDF(report.title)}
                    >
                      <ListItemIcon sx={{ minWidth: 60 }}>
                        <Box sx={{ 
                          width: 44,
                          height: 44,
                          borderRadius: 2, 
                          bgcolor: `${report.color}10`, 
                          color: report.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          {report.icon}
                        </Box>
                      </ListItemIcon>
                      <ListItemText 
                        primary={<Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{report.title}</Typography>}
                        secondary={<Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>{report.description}</Typography>}
                      />
                      <ListItemSecondaryAction>
                        <Button 
                          size="small"
                          startIcon={<Download size={14} />}
                          sx={{ 
                            fontWeight: 700, 
                            fontSize: 10,
                            bgcolor: '#f1f5f9',
                            color: 'text.primary',
                            '&:hover': { bgcolor: '#e2e8f0' }
                          }}
                        >
                          DOWNLOAD
                        </Button>
                      </ListItemSecondaryAction>
                    </ListItem>
                    {index < reportTypes.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Stack spacing={3}>
            <Card variant="outlined">
              <CardContent sx={{ p: 3 }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Generated</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 1 }}>1,284</Typography>
                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main' }} />
                  <Typography variant="caption" color="text.secondary">Storage: 84% Available</Typography>
                </Box>
              </CardContent>
            </Card>

            <Card variant="outlined">
              <CardContent sx={{ p: 3 }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Server Status</Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, mt: 1 }}>CONNECTED</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>Last Sync: Just now</Typography>
              </CardContent>
            </Card>
            
            <Card sx={{ bgcolor: '#4f46e5', color: 'white', borderRadius: 4, position: 'relative', overflow: 'hidden' }}>
              <Box sx={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.1)' }} />
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>Auto-Report</Typography>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 3 }}>
                  Institutional audits are queued every Monday at 04:00 UTC.
                </Typography>
                <Button variant="contained" disableElevation sx={{ bgcolor: 'white', color: '#4f46e5', fontWeight: 800, borderRadius: 2, '&:hover': { bgcolor: '#f8fafc' } }}>
                  Settings
                </Button>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ReportsPage;
