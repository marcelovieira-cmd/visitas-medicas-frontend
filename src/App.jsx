import React, { useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, Box, Stack } from '@mui/material';
import UsuarioDialog from './components/UsuarioDialog';
import { listarUsuarios, upsertUsuario, deleteUsuario } from './services/api';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

// opção 1 (recomendado)
import Stack from '@mui/material/Stack';


function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [usuarioEdit, setUsuarioEdit] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchUsuarios = async () => {
    setLoading(true);
    const data = await listarUsuarios();
    setUsuarios(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const handleNovo = () => {
    setUsuarioEdit(null);
    setDialogOpen(true);
  };

  const handleEdit = (usuario) => {
    setUsuarioEdit(usuario);
    setDialogOpen(true);
  };

  const handleDelete = async (usuarioId) => {
    await deleteUsuario(usuarioId);
    fetchUsuarios();
  };

  const handleSave = async (usuario) => {
    await upsertUsuario(usuario);
    setDialogOpen(false);
    fetchUsuarios();
  };

  const columns = [
    /* Deixe o ID com largura mínima e flex para não quebrar em telas pequenas */
    { field: 'usuarioId', headerName: 'ID', minWidth: 220, flex: 1 },
    { field: 'nome', headerName: 'Nome', flex: 1.2 },
    {
      field: 'actions',
      headerName: 'Ações',
      sortable: false,
      filterable: false,
      minWidth: 180,
      align: 'left',
      headerAlign: 'left',
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" startIcon={<EditIcon />} onClick={() => handleEdit(params.row)}>
            Editar
          </Button>
          <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => handleDelete(params.row.usuarioId)}>
            Excluir
          </Button>
        </Stack>
      ),
    },
  ];
  return (
  <Box
    component="main"
    sx={{
      minHeight: '100dvh',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      px: { xs: 2, sm: 3, md: 4 },
      py: { xs: 2, sm: 3 },
      bgcolor: '#f5f5f5',
    }}
  >
    {/* Cabeçalho responsivo */}
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      alignItems={{ xs: 'stretch', sm: 'center' }}
      justifyContent="space-between"
      spacing={2}
    >
      <Box
        component="h2"
        sx={{ m: 0, fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' } }}
      >
        Usuários
      </Box>

      <Button
        variant="contained"
        onClick={handleNovo}
        sx={{ alignSelf: { xs: 'stretch', sm: 'center' }, minHeight: 40 }}
      >
        Novo Usuário
      </Button>
    </Stack>

    {/* Conteúdo com DataGrid preenchendo o restante */}
    <Box
      sx={{
        flex: 1,
        minHeight: 0,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#fff',
        borderRadius: 2,
        boxShadow: 2,
        overflow: 'hidden',
      }}
    >
      <DataGrid
        rows={usuarios}
        columns={columns}
        getRowId={(row) => row.usuarioId}
        loading={loading}
        disableRowSelectionOnClick
        style={{ height: '100%', width: '100%' }}
        autoPageSize
        pagination
        sx={{
          '& .MuiDataGrid-cell': { py: { xs: 1, sm: 1.25 } },
          '& .MuiDataGrid-columnHeader': {
            fontWeight: 700,
            fontSize: { xs: 13, sm: 14, md: 16 },
          },
          fontSize: { xs: 13, sm: 14, md: 16 },
        }}
      />
    </Box>

    <UsuarioDialog
      open={dialogOpen}
      onClose={() => setDialogOpen(false)}
      onSave={handleSave}
      usuario={usuarioEdit}
    />
  </Box>
);
