const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Avaliações - Demo',
      version: '1.0.0',
      description: 'API para módulo de avaliações e notas (demo)'
    },
    servers: [{ url: process.env.BASE_URL || 'http://localhost:4000' }]
  },
  apis: ['./routes/*.js']
};

module.exports = swaggerJSDoc(options);
