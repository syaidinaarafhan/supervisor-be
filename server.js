import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./src/config/database.js";
import evaluationRoute from "./src/routes/evaluation.route.js";
import { swaggerDocs, swaggerUi } from "./src/swagger.js";


dotenv.config();

const app = express();
app.use(cors());

app.use(cors({
    origin: "http://localhost:3001",
    methods: "GET,POST,PUT,DELETE",
}));

app.use(express.json());

app.use("/api", evaluationRoute);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

sequelize.authenticate()
  .then(() => console.log("✅ Database connected!"))
  .catch(err => console.error("❌ DB connection error:", err));

app.get("/", (req, res) => {
  res.send("test ada woiiiiiiiii");
});
 
const PORT = process.env.PORT || 2002;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
app.listen(PORT, () => console.log(`API documentation available at http://localhost:${PORT}/api-docs`));

