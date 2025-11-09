# MiInventarioExpress

Proyecto de ejemplo para la Tarea Unidad 2 - Aplicaciones Web

## Tecnologías
- Node.js, Express
- MongoDB (Mongoose)
- Multer (upload de imágenes)
- express-session + connect-mongo
- bcrypt
- Handlebars (hbs)
- Socket.io

## Instalación
1. Clonar el proyecto o descomprimir el ZIP.
2. Ejecutar `npm install`.
3. Asegurarse que MongoDB esté corriendo en `mongodb://localhost:27017/inventario` o modificar la URL en `app.js`.
4. Crear carpeta `uploads/` en la raíz si no existe.
5. Ejecutar `npm run dev` (requiere nodemon) o `npm start`.
6. Abrir `http://localhost:3000`.

## Usuario de prueba
El proyecto no incluye creación automática de usuarios. Crear un usuario manualmente en la colección `usuarios` de MongoDB con contraseña encriptada con bcrypt, o extiende el proyecto para registrar usuarios.

## Contenido
- `app.js` - configuración principal y socket.io
- `models/` - modelos Mongoose (Producto, Usuario)
- `routes/` - rutas de productos, auth y chat
- `controllers/` - lógica de negocio
- `middlewares/` - configuración de multer
- `views/` - plantillas Handlebars
- `public/` - archivos estáticos
