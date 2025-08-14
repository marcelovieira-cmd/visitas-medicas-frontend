import axios from 'axios';

const API_URL = 'http://localhost:3000/usuarios';

export async function listarUsuarios() {
  const res = await axios.get(API_URL);
  return res.data.data || [];
}

export async function upsertUsuario(usuario) {
  const res = await axios.post(`${API_URL}/upsert`, usuario);
  return res.data;
}

export async function deleteUsuario(usuarioId) {
  const res = await axios.delete(`${API_URL}/${usuarioId}`);
  return res.data;
}
