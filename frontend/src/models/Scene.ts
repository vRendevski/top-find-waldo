export interface Scene {
  id: number,
  title: string,
  imageUrl: string
}

export type GetScenesResponse = Scene[];

export type GetSceneLeaderboardResponse = {
  id: string,
  startedAt: Date,
  endedAt: Date,
  duration: number,
  username: string
}[];