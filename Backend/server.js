import express from "express";
import { connectDB } from "./services/config.js";
import { ENV } from "./services/ENV.js";
import userRoutes from "./routes/userRoutes.js"; 
import cors from "cors";

const app = express();
app.use(express.json());


connectDB();

const allowedOrigins = ["http://localhost:5173"]; // <- must match your frontend


app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

app.use("/api", userRoutes); 

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.listen(ENV.PORT, () => {
    console.log(`Server running on http://localhost:${ENV.PORT}`);
});
