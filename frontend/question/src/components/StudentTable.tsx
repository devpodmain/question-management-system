import { DataGrid } from '@mui/x-data-grid';
import { IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

interface Student {
  id: number | string;
  registration_number: string;
  name: string;
  category: string;
  // Add other fields if necessary
}

interface StudentTableProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

export default function StudentTable({ students, onEdit, onDelete }: StudentTableProps) {
  const columns = [
    { field: 'registration_number', headerName: 'Register Number', flex: 1 },
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'category', headerName: 'Category', flex: 0.5 },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 0.5,
      sortable: false,
      renderCell: (params: { row: Student }) => (
        <>
          <IconButton color="primary" onClick={() => onEdit(params.row)}><EditIcon /></IconButton>
          <IconButton color="error" onClick={() => onDelete(params.row)}><DeleteIcon /></IconButton>
        </>
      ),
    },
  ];
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={students}
        columns={columns}
        getRowId={row => row.id}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        pageSizeOptions={[10]}
        disableRowSelectionOnClick
        
      />
    </div>
  );
} 