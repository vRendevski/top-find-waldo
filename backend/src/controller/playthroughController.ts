import createHttpError from "http-errors";
import { Request, Response, NextFunction } from "express";
import GameService from "../service/PlaythroughService";
import playthroughSelect from "../select/playthroughSelect";
import { StartGameRequestBody, PlayMoveRequestParams, PlayMoveRequestBody, SetUsernameRequestBody, StartGameRequestSchema, PlayMoveRequestSchema, SetUsernameRequestSchema, SetUsernameRequestParams } from "../models/playthroughs.request"
import { StartGameResponse, PlayMoveResponse, StartGameResponseSchema, PlayMoveResponseSchema } from "../models/playthroughs.response"
import validateWith from "../middleware/validationMiddleware";
import { EmptyResponseSchema } from "../models/empty";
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

  const WINNING_TOLERANCE = 0.03;
  if(Math.abs(x - playthrough.scene.answerX) < WINNING_TOLERANCE 
    && Math.abs(y - playthrough.scene.answerY) < WINNING_TOLERANCE) {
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