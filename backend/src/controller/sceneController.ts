import { Request, Response, NextFunction } from "express";
import SceneService from "../service/SceneService";
import sceneSelect from "../select/sceneSelect";
import { EmptyRequestSchema } from "../types/empty";
import { GetSceneLeaderboardRequestSchema, GetSceneLeaderboardRequestParams} from "../types/sceneTypes.request";
import { GetSceneLeaderboardResponse, GetScenesResponseSchema, GetScenesResponse, GetSceneLeaderboardResponseSchema } from "../types/sceneTypes.response";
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