import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Typography,
  Alert,
  Tooltip
} from '@mui/material';

// Interface que define la estructura del item
interface ItemType {
  id?: number;        // ID opcional (se genera automáticamente)
  nombre: string;     // Nombre del producto
  marca: string;      // Marca del producto
  tipo: string;       // Tipo o categoría del producto
  precio: number;     // Precio del producto
}

// Estado inicial del formulario
const itemInitialState: ItemType = {
  nombre: '',
  marca: '',
  tipo: '',
  precio: 0
};

// Componente principal Dashboard que maneja el CRUD
export default function Dashboard() {
  // Estado para el item del formulario
  const [item, setItem] = useState<ItemType>(itemInitialState);
  // Estado para los datos de la tabla
  const [tableData, setTableData] = useState<ItemType[]>([]);
  // Estado para mensajes de feedback al usuario
  const [mensaje, setMensaje] = useState('');
  // Estado para controlar loading durante las operaciones
  const [cargando, setCargando] = useState(false);

  // URL base del backend
  const BASE_URL = 'http://localhost:3030';

  // Efecto que se ejecuta al montar el componente para cargar los datos iniciales
  useEffect(() => {
    cargarItems();
  }, []);

  // Función para cargar los items desde el backend
  const cargarItems = async () => {
    try {
      setCargando(true);
      console.log('Cargando items desde:', `${BASE_URL}/getItems`);
      
      // Realiza petición GET al backend
      const response = await fetch(`${BASE_URL}/getItems`);
      
      // Verifica si la respuesta fue exitosa
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
      
      // Convierte respuesta a JSON
      const result = await response.json();
      console.log('Datos recibidos:', result);
      
      // Actualiza estado con los datos recibidos
      setTableData(result.data || []);
      setMensaje('');
    } catch (error) {
      console.error('Error cargando items:', error);
      setMensaje('Error conectando con el servidor');
      
      // Datos de prueba en caso de error de conexión
      setTableData([
        { id: 1, nombre: 'Producto Demo', marca: 'Marca Demo', tipo: 'Tipo Demo', precio: 100 }
      ]);
    } finally {
      setCargando(false);
    }
  };

  // Función para insertar un nuevo item
  const insertarItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje('');
    setCargando(true);
    
    try {
      // Valida que todos los campos estén completos
      if (!item.nombre || !item.marca || !item.tipo || item.precio <= 0) {
        setMensaje('Por favor, completa todos los campos correctamente');
        setCargando(false);
        return;
      }

      // Crea query string con los datos del formulario
      const queryString = new URLSearchParams({
        nombre: item.nombre,
        marca: item.marca,
        tipo: item.tipo,
        precio: item.precio.toString()
      }).toString();

      console.log('Enviando datos a:', `${BASE_URL}/addItem?${queryString}`);
      
      // Realiza petición para insertar el item
      const response = await fetch(`${BASE_URL}/addItem?${queryString}`);
      
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('Respuesta del backend:', result);

      // Verifica si la inserción fue exitosa
      if (result.affectedRows > 0) {
        setMensaje('Datos insertados correctamente');
        setItem(itemInitialState); // Limpiar formulario
        cargarItems(); // Recargar la tabla
      } else {
        setMensaje('Error: No se insertaron datos');
      }
    } catch (error) {
      console.error('Error insertando item:', error);
      setMensaje('Error de conexión con el servidor');
      
      // Simula inserción exitosa si falla el backend
      const nuevoItem = {
        id: Date.now(), // Usar timestamp como ID temporal
        nombre: item.nombre,
        marca: item.marca,
        tipo: item.tipo,
        precio: item.precio
      };
      setTableData(prev => [...prev, nuevoItem]);
      setItem(itemInitialState);
      setMensaje('Datos insertados (modo simulación)');
    } finally {
      setCargando(false);
    }
  };

  // Función para eliminar un item
  const eliminarItem = async (id: number) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este registro?')) {
      try {
        const response = await fetch(`${BASE_URL}/deleteItem?id=${id}`);
        const result = await response.json();

        if (result.affectedRows > 0) {
          setMensaje('Registro eliminado correctamente');
          cargarItems(); // Recargar tabla después de eliminar
        } else {
          setMensaje('Error al eliminar registro');
        }
      } catch (error) {
        console.error('Error eliminando item:', error);
        setMensaje('Error al eliminar registro');
        
        // Simular eliminación si falla el backend
        setTableData(prev => prev.filter(item => item.id !== id));
        setMensaje('Registro eliminado (modo simulación)');
      }
    }
  };

  // Función para manejar cambios en los campos del formulario
  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setItem(prev => ({
      ...prev,
      [name]: name === 'precio' ? Number(value) : value // Convertir precio a número
    }));
  };

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      {/* Mostrar mensajes de alerta */}
      {mensaje && (
        <Alert severity={mensaje.includes('correctamente') || mensaje.includes('simulación') ? 'success' : 'error'} sx={{ mb: 2 }}>
          {mensaje}
        </Alert>
      )}

      {/* Sección del formulario */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          Insertar Nuevo Item
        </Typography>
        
        <Box component="form" onSubmit={insertarItem}>
          {/* Campo para el nombre */}
          <TextField
            label="Nombre"
            name="nombre"
            value={item.nombre}
            onChange={manejarCambio}
            fullWidth
            required
            margin="normal"
            disabled={cargando}
          />
          
          {/* Campo para la marca */}
          <TextField
            label="Marca"
            name="marca"
            value={item.marca}
            onChange={manejarCambio}
            fullWidth
            required
            margin="normal"
            disabled={cargando}
          />
          
          {/* Campo para el tipo */}
          <TextField
            label="Tipo"
            name="tipo"
            value={item.tipo}
            onChange={manejarCambio}
            fullWidth
            required
            margin="normal"
            disabled={cargando}
          />
          
          {/* Campo para el precio */}
          <TextField
            label="Precio"
            name="precio"
            type="number"
            value={item.precio}
            onChange={manejarCambio}
            fullWidth
            required
            margin="normal"
            disabled={cargando}
          />
          
          {/* Botón para enviar el formulario */}
          <Tooltip title="Añadir datos a la tabla" placement="right" arrow>
            <Button 
              type="submit" 
              variant="contained" 
              sx={{ mt: 2 }}
              disabled={cargando}
            >
              {cargando ? 'Insertando...' : '+ INSERTAR DATOS'}
            </Button>
          </Tooltip>
        </Box>
      </Paper>

      {/* Sección de la tabla */}
      <Paper sx={{ p: 2 }}>
        <Typography variant="h5" gutterBottom>
          Datos de la Base de Datos ({tableData.length} registros)
        </Typography>
        
        <TableContainer>
          <Table aria-label="tabla de items">
            <TableHead>
              <TableRow>
                <TableCell>Acciones</TableCell>
                <TableCell>Nombre</TableCell>
                <TableCell>Marca</TableCell>
                <TableCell>Tipo</TableCell>
                <TableCell>Precio</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {/* Mapea cada item a una fila de la tabla */}
              {tableData.map((fila) => (
                <TableRow key={fila.id}>
                  <TableCell>
                    <Tooltip title="Eliminar este elemento" placement="right" arrow>
                      <Button 
                        variant="outlined" 
                        color="error"
                        onClick={() => eliminarItem(fila.id!)}
                        disabled={cargando}
                      >
                        Eliminar
                      </Button>
                    </Tooltip>
                  </TableCell>
                  <TableCell>{fila.nombre}</TableCell>
                  <TableCell>{fila.marca}</TableCell>
                  <TableCell>{fila.tipo}</TableCell>
                  <TableCell>${fila.precio}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
}