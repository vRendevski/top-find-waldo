import { Router } from 'express';
import { startGame, playMove, setUsername } from "../controller/playthroughController";

const playthroughRouter = Router();

playthroughRouter.post("/", startGame);
playthroughRouter.post("/:playthroughId/clicks", playMove);
playthroughRouter.patch("/:playthroughId/", setUsername);

export default playthroughRouter;