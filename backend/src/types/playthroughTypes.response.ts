import * as z from "zod";

export const StartGameResponseSchema = z.strictObject({
  id: z.string()
})

export type StartGameResponse = z.infer<typeof StartGameResponseSchema>;

export const PlayMoveResponseSchema = z.strictObject({
  winner: z.boolean()
})

export type PlayMoveResponse = z.infer<typeof PlayMoveResponseSchema>;