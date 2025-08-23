import "dotenv/config";
import express from "express";
import apiRouter from "./src/router/apiRouter";
import errorMiddleware from "./src/middleware/errorMiddleware";
import path from "path";

const app = express();

const ASSETS_PATH = path.join(__dirname, "./src/assets");
app.use("/assets", express.static(ASSETS_PATH));

app.use(express.json());

app.use("/api/", apiRouter);

app.use(errorMiddleware);

const PORT = process.env.PORT ?? 8080;
app.listen(PORT);