import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import colorRoutes from "./routes/colorRoutes";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/", colorRoutes);

app.listen(process.env.PORT, () => console.log("Backend running on http://localhost:3001"));
