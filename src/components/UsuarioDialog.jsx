import React, { useState, useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

export default function UsuarioDialog({ open, onClose, onSave, usuario }) {
  const [nome, setNome] = useState('');

  useEffect(() => {
    setNome(usuario?.nome || '');
  }, [usuario]);

  const handleSave = () => {
    onSave({ ...usuario, nome });
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{usuario ? 'Editar Usuário' : 'Novo Usuário'}</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Nome"
          type="text"
          fullWidth
          value={nome}
          onChange={e => setNome(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSave} variant="contained">Gravar</Button>
      </DialogActions>
    </Dialog>
  );
}
