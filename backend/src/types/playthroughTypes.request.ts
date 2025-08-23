import * as z from "zod";

export const StartGameRequestSchema = z.object({
  body: z.object({
    sceneId: z.number().int().positive()
  })
})

export type StartGameRequestBody = z.infer<typeof StartGameRequestSchema>["body"];

export const PlayMoveRequestSchema = z.object({
  params: z.object({
    playthroughId: z.string(),
  }),
  body: z.object({
    x: z.number().int(),
    y: z.number().int()
  })
})

export type PlayMoveRequestParams = z.infer<typeof PlayMoveRequestSchema>["params"];
export type PlayMoveRequestBody = z.infer<typeof PlayMoveRequestSchema>["body"];

export const SetUsernameRequestSchema = z.object({
  params: z.object({
    playthroughId: z.string(),
  }),
  body: z.object({
    username: z.string()
      .min(3, { error: "Username must be at least 3 characters long" })
  })
})

export type SetUsernameRequestParams = z.infer<typeof SetUsernameRequestSchema>["params"];
export type SetUsernameRequestBody = z.infer<typeof SetUsernameRequestSchema>["body"];