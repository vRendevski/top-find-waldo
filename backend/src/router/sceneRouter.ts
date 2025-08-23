import { Router } from "express";
import { getScenes, getSceneWithLeaderboard } from "../controller/sceneController";

const sceneRouter = Router();

sceneRouter.get("/", getScenes);
sceneRouter.get("/:id/leaderboard", getSceneWithLeaderboard);

export default sceneRouter;