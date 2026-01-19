const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

// IMPORTACIÓN DE LA CAPA DE DATOS MODULAR
const db = require('./data/database'); 

app.use(cors());
app.use(express.json());
app.use(express.static('pages'));

// --- API ENDPOINTS ---

// Obtener catálogo
app.get('/api/productos', (req, res) => {
    res.json(db.productos);
});

// Obtener detalle por ID
app.get('/api/productos/:id', (req, res) => {
    const idParam = parseInt(req.params.id);
    const producto = db.productos.find(p => p.id_producto === idParam);
    producto ? res.json(producto) : res.status(404).json({ error: "No encontrado" });
});

// Login
app.post('/api/usuarios/login', (req, res) => {
    const { correo, password } = req.body;
    const usuario = db.usuarios.find(u => u.correo === correo && u.clave === password);
    usuario ? res.json({ rol: usuario.rol, email: usuario.correo }) : res.status(401).json({ error: "Inválido" });
});

// Endpoint Administrativo para actualizar stock
app.put('/api/admin/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = db.productos.findIndex(p => p.id_producto === id);
    if (index !== -1) {
        db.productos[index] = { ...db.productos[index], ...req.body };
        res.json({ mensaje: "Actualizado", producto: db.productos[index] });
    } else {
        res.status(404).json({ error: "No encontrado" });
    }
});

app.listen(3000, () => {
    console.log("🚀 Servidor Modular con DB externa iniciado en http://localhost:3000");
});