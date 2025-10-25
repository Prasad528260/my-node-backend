import express from "express";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { port } from "../config.js";
import swaggerModelValidator from 'swagger-model-validator';
const router = express.Router();
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Todo API",
            version: "1.0.0",
            description: "Todo API",
        },
    },
    tags: [
        { name: "todos" ,description: "Todo API"},
        { name: "users" ,description: "User API"},
    ],
    servers: [
        {
            url: `http://localhost:${port}`,
            description: "developement Server",
        },
    ],
    components: {
        securitySchemes: {
            Bearer: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
                description: "JWT Authorization header using the Bearer scheme",
            },
            ApiKeyAuth: {
                type: "apiKey",
                in: "header",
                name: "x-api-key",
                description: "API Key Authorization header",
            },
        },
    },
    apis: ["./src/routes/*.js"],
};
const swaggerSpec = swaggerJSDoc(options);
swaggerModelValidator(swaggerSpec);
router.get("/json", (req, res) => {
    res.json(swaggerSpec);
});
router.use("/", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
export default router;
