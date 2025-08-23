import createHttpError from "http-errors";
import { Request, Response, NextFunction } from "express";
import GameService from "../service/PlaythroughService";
import playthroughSelect from "../select/playthroughSelect";
import { StartGameRequestBody, PlayMoveRequestParams, PlayMoveRequestBody, SetUsernameRequestBody, StartGameRequestSchema, PlayMoveRequestSchema, SetUsernameRequestSchema, SetUsernameRequestParams } from "../types/playthroughTypes.request"
import { StartGameResponse, PlayMoveResponse, StartGameResponseSchema, PlayMoveResponseSchema } from "../types/playthroughTypes.response"
import validateWith from "../middleware/validationMiddleware";
import { EmptyResponseSchema } from "../types/empty";
import { PlaythroughState } from "../generated/prisma";

const startGame = validateWith(StartGameRequestSchema, StartGameResponseSchema, async function (
  req: Request<{}, {}, StartGameRequestBody>, 
  res: Response<StartGameResponse>, 
  next: NextFunction
) 
{
  const { sceneId } = req.body;
  const playthrough = await GameService.createPlaythough(sceneId);
  return { id: playthrough.id };
})

const playMove = validateWith(PlayMoveRequestSchema, PlayMoveResponseSchema, async function (
  req: Request<PlayMoveRequestParams, {}, PlayMoveRequestBody>,
  res: Response<PlayMoveResponse>,
  next: NextFunction
)
{
  const { playthroughId } = req.params;
  const { x, y } = req.body;
  const playthrough = await GameService.getPlaythroughById(playthroughId, playthroughSelect.withScene);
  if(!playthrough) {
    throw createHttpError(400, "Bad id");
  }

  if(playthrough.state !== PlaythroughState.ACTIVE){
    throw createHttpError(400, "Playthrough not active");
  }

  const distance = Math.floor(
    Math.hypot(
      playthrough.scene.answerX - x, 
      playthrough.scene.answerY - y
    )
  );

  const WINNING_DISTANCE = 30;

  if(distance > WINNING_DISTANCE) {
    return { winner: false };
  }

  const state = PlaythroughState.FINISHED;
  const endedAt = new Date();
  const duration = endedAt.getTime() - playthrough.startedAt.getTime();
  await GameService.updatePlaythroughById(playthroughId, { state, endedAt, duration })
  return { winner: true };
})

const setUsername = validateWith(SetUsernameRequestSchema, EmptyResponseSchema, async function (
  req: Request<SetUsernameRequestParams, {}, SetUsernameRequestBody>,
  res: Response,
  next: NextFunction
)
{
  const { playthroughId} = req.params;
  const { username } = req.body;
  const playthrough = await GameService.getPlaythroughById(playthroughId, playthroughSelect.normal);
  if(!playthrough){
    throw createHttpError(400, "Bad id");
  }

  if(playthrough.state !== PlaythroughState.FINISHED){
    throw createHttpError(400, "Playthrough not finished");
  }

  await GameService.updatePlaythroughById(playthroughId, { username });
})

export {
  startGame,
  playMove,
  setUsername
}