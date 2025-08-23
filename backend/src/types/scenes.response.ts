import * as z from "zod";

export const GetScenesResponseSchema = z.array(
  z.strictObject({
    id: z.number(),
    title: z.string(),
    imageUrl: z.string()
  })
);

export type GetScenesResponse = z.infer<typeof GetScenesResponseSchema>;

export const GetSceneLeaderboardResponseSchema = z.array(
  z.strictObject({
    id: z.string(),
    startedAt: z.date(),
    endedAt: z.date(),
    duration: z.number(),
    username: z.string()
  })
)

export type GetSceneLeaderboardResponse = z.infer<typeof GetSceneLeaderboardResponseSchema>;