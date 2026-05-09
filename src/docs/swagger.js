const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
const PORT = process.env.PORT || 4000;

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Wedding CMS API",
      version: "1.0.0",
      description: "API documentation for Wedding Landing Page CMS"
    },
    servers: [
      {
        url: `http://localhost:${PORT}/api/v1`
      }
    ]
  },

  apis: ["./src/modules/**/*.js"]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  swaggerSpec
};