import express from "express";
import cors from "cors";
import employeesRoutes from "./routes/employees.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/employees", employeesRoutes);

export default app;