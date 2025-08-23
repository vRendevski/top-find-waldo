import sceneSelect from "./sceneSelect";
import { Prisma } from '../generated/prisma'

const playthroughSelect = {
  normal: {
    id: true,
    state: true,
    startedAt: true,
    endedAt: true,
    expiresAt: true,
    duration: true,
    username: true,
  } satisfies Prisma.PlaythroughSelect,
  public: {
    id: true,
    startedAt: true,
    endedAt: true,
    duration: true,
    username: true
  } satisfies Prisma.PlaythroughSelect,
  withScene: {
    id: true,
    state: true,
    startedAt: true,
    endedAt: true,
    expiresAt: true,
    duration: true,
    username: true,
    scene: {
      select: sceneSelect.normal 
    }
  } satisfies Prisma.PlaythroughSelect
}

export default playthroughSelect;