export interface Scene {
  id: number,
  title: string,
  imageUrl: string
}

export type GetScenesResponse = Scene[];