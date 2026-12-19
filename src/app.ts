import express, { Express } from "express";
import helmet from "helmet";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swaggerConfig";
import healthRoutes from "./api/v1/routes/healthRoutes";
import applicationRoutes from "./api/v1/routes/applicationRoutes";
import companyRoutes from "./api/v1/routes/companyRoutes";
import contactRoutes from "./api/v1/routes/contactRoutes";
import { notFoundHandler, errorHandler } from "./api/v1/middleware/errorHandler";

const app: Express = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/applications", applicationRoutes);
app.use("/api/v1/companies", companyRoutes);
app.use("/api/v1/contacts", contactRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(notFoundHandler);
app.use(errorHandler);

export default app;