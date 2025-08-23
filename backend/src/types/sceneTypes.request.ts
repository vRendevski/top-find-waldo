import * as z from "zod";

export const GetSceneLeaderboardRequestSchema = z.object({
  params: z.object({
    id: z.string().transform((str) => parseInt(str))
  })
});

export type GetSceneLeaderboardRequestParams = z.infer<typeof GetSceneLeaderboardRequestSchema>["params"];