const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

// DATOS EN MEMORIA
let datos = [
  { id: 1, nombre: 'Producto Demo', marca: 'Marca Demo', tipo: 'Tipo Demo', precio: 100 }
];
let nextId = 2;

// Endpoint raíz
app.get('/', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Backend funcionando',
    timestamp: new Date().toISOString()
  });
});

// Login
app.get('/login', (req, res) => {
  const { user, password } = req.query;
  
  if (user === 'yoel' && password === '1234') {
    res.json({ 
      success: true, 
      nombre: 'Yoel', 
      rol: 'administrador' 
    });
  } else {
    res.json({ success: false });
  }
});

// Obtener items
app.get('/getItems', (req, res) => {
  console.log('📦 Enviando', datos.length, 'items');
  res.json({ data: datos });
});

// Insertar item
app.get('/addItem', (req, res) => {
  const { nombre, marca, tipo, precio } = req.query;
  
  const nuevoItem = {
    id: nextId++,
    nombre: nombre || 'Sin nombre',
    marca: marca || 'Sin marca',
    tipo: tipo || 'Sin tipo',
    precio: Number(precio) || 0
  };
  
  datos.push(nuevoItem);
  
  console.log('✅ Item insertado:', nuevoItem);
  res.json({ affectedRows: 1, item: nuevoItem });
});

// Eliminar item
app.get('/deleteItem', (req, res) => {
  const id = Number(req.query.id);
  const initialLength = datos.length;
  
  datos = datos.filter(item => item.id !== id);
  const affectedRows = initialLength - datos.length;
  
  console.log('🗑️ Item eliminado ID:', id, 'Filas afectadas:', affectedRows);
  res.json({ affectedRows });
});

// Test
app.get('/test', (req, res) => {
  res.json({ status: 'OK', message: 'Todo funciona' });
});

app.listen(3030, () => {
  console.log('🚀 BACKEND FUNCIONANDO: http://localhost:3030');
});
