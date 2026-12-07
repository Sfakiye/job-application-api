import express, { Express } from "express";
import helmet from "helmet";
import cors from "cors";
import healthRoutes from "./api/v1/routes/healthRoutes";


const app: Express = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/api/v1/health", healthRoutes);

export default app;