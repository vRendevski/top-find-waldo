import { Request, Response, NextFunction } from "express";
import SceneService from "../service/SceneService";
import sceneSelect from "../select/sceneSelect";
import { EmptyRequestSchema } from "../models/empty";
import { GetSceneLeaderboardRequestSchema, GetSceneLeaderboardRequestParams} from "../models/scenes.request";
import { GetSceneLeaderboardResponse, GetScenesResponseSchema, GetScenesResponse, GetSceneLeaderboardResponseSchema } from "../models/scenes.response";
import validateWith from "../middleware/validationMiddleware";

const getScenes = validateWith(EmptyRequestSchema, GetScenesResponseSchema, async function (
  req: Request, 
  res: Response<GetScenesResponse>, 
  next: NextFunction
)
{
  return await SceneService.getAllScenes(sceneSelect.public);
})

const getSceneWithLeaderboard = validateWith(GetSceneLeaderboardRequestSchema, GetSceneLeaderboardResponseSchema, async function (
  req: Request<GetSceneLeaderboardRequestParams>, 
  res: Response<GetSceneLeaderboardResponse>, 
  next: NextFunction
)
{
  const { id } = req.params;
  return await SceneService.getSceneLeaderboard(id);
})

export {
  getScenes,
  getSceneWithLeaderboard
}