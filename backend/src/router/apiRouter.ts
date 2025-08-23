import { Router } from "express";
import sceneRouter from "./sceneRouter";
import playthroughRouter from "./playthroughRouter";

const apiRouter = Router();

apiRouter.use("/scenes", sceneRouter);
apiRouter.use("/playthroughs", playthroughRouter);

export default apiRouter;