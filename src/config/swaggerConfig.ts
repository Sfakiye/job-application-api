import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Job Application API",
            version: "1.0.0",
            description: "Track companies, job applications and contacts during a job search.",
        },
        servers: [{ url: "http://localhost:3000/api/v1" }],
        components: {
            schemas: {
                Company: {
                    type: "object",
                    properties: {
                        id: { type: "string", example: "oNVbbz1XwYQ640azUmDh" },
                        name: { type: "string", example: "Shopify" },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                ErrorResponse: {
                    type: "object",
                    properties: {
                        success: { type: "boolean", example: false },
                        message: { type: "string", example: "Company not found." },
                    },
                },
            },
        },
    },
    apis: ["./src/api/v1/routes/*.ts"],
};

/**
 * OpenAPI specification generated from the route annotations.
 */
export const swaggerSpec = swaggerJsdoc(options);