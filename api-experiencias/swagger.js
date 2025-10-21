const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Experiencias Profesionales',
      version: '1.0.0',
      description: 'API CRUD para gestionar experiencias profesionales en una hoja de vida',
    },
    servers: [
      {
        url: process.env.RENDER_EXTERNAL_URL || 'http://localhost:3000',
      },
    ],
  },
  apis: ['./routes/experiencias.js'],
};

const specs = swaggerJSDoc(options);
module.exports = { swaggerUi, specs };