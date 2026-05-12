import React from 'react';
import { 
  DataGrid, 
  GridColDef, 
  GridToolbarContainer, 
  GridToolbarExport, 
  GridToolbarQuickFilter 
} from '@mui/x-data-grid';
import { Box, Paper } from '@mui/material';

interface DataTableProps {
  rows: any[];
  columns: GridColDef[];
  loading?: boolean;
}

const CustomToolbar = () => {
  return (
    <GridToolbarContainer sx={{ p: 2, display: 'flex', justifyContent: 'space-between' }}>
      <Box sx={{ 
        width: 300,
        '& .MuiInputBase-root': {
          borderRadius: 2,
          px: 1
        }
      }}>
        <GridToolbarQuickFilter />
      </Box>
      <GridToolbarExport />
    </GridToolbarContainer>
  );
};

const DataTable: React.FC<DataTableProps> = ({ rows, columns, loading }) => {
  return (
    <Paper sx={{ width: '100%', borderRadius: 3, overflow: 'hidden' }}>
      <Box sx={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          loading={loading}
          disableRowSelectionOnClick
          slots={{
            toolbar: CustomToolbar,
          }}
          sx={{
            border: 'none',
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: 'background.default',
              color: 'text.secondary',
              fontWeight: 700,
              fontSize: '0.8rem',
              textTransform: 'uppercase',
            },
            '& .MuiDataGrid-cell': {
              borderBottom: '1px solid',
              borderColor: 'divider',
            },
            '& .MuiDataGrid-footerContainer': {
              borderTop: 'none',
            },
          }}
        />
      </Box>
    </Paper>
  );
};

export default DataTable;
