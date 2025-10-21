# API de Experiencias Profesionales

API RESTful desarrollada con **Express.js** y **MongoDB Atlas** para gestionar las experiencias profesionales de una hoja de vida.

## 🚀 Tecnologías
- Node.js + Express
- MongoDB Atlas
- Swagger
- Render.com

## 🔧 Configuración local
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tuusuario/api-experiencias.git
   cd api-experiencias
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Crear archivo `.env` con:
   ```
   MONGO_URI=tu_cadena_de_conexion_de_mongodb
   PORT=3000
   ```
4. Ejecutar:
   ```bash
   npm run dev
   ```
5. Visitar:
   - API: http://localhost:3000/api/experiencias
   - Swagger: http://localhost:3000/api-docs

## 🌐 Despliegue en Render
- Subir este proyecto a GitHub.
- Crear un **Web Service** en Render.
- Agregar variable de entorno `MONGO_URI` con la conexión Atlas.

## 🔗 Conectar con tu sitio Netlify
En tu archivo `experiencia.html`, reemplaza:
```js
const response = await fetch('https://mihojadevida-api.onrender.com/api/experiencias');
```