import express from "express";
import swaggerUi from "swagger-ui-express";
import yaml from "yamljs";

const app = express();
const port = 3000;

const swaggerDocument = yaml.load("user-management-openapi.yaml"); // Updated based on specification you want to see.

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(port, () => {
  console.log(`Swagger UI available at http://localhost:${port}/api-docs`);
});
