import "dotenv/config";
import express from "express";
import apiRouter from "./src/router/apiRouter";
import errorMiddleware from "./src/middleware/errorMiddleware";
import path from "path";
import cron from "node-cron";
import playthroughExpiryCron from "./src/crons/playthroughExpiryCron";

const app = express();

const ASSETS_PATH = path.join(__dirname, "./src/assets");
app.use("/assets", express.static(ASSETS_PATH));

app.use(express.json());

app.use("/api/", apiRouter);

app.use(errorMiddleware);

cron.schedule("*/30 * * * *", playthroughExpiryCron)

const PORT = process.env.PORT ?? 8080;
app.listen(PORT);