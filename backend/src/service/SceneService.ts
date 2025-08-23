import db from "../db/prisma";
import { Prisma } from "../generated/prisma";
import playthroughSelect from "../select/playthroughSelect";
import { PlaythroughState } from "../generated/prisma";

class SceneService{
  async getAllScenes<S extends Prisma.SceneSelect>(select: S){
    return await db.scene.findMany({
      select
    });
  }

  async getSceneLeaderboard(id: number) {
    const LEADERBOARD_SIZE = 10;
    return await db.playthrough.findMany({
      take: LEADERBOARD_SIZE,
      where: {
        sceneId: id,
        state: PlaythroughState.FINISHED,
      },
      select: playthroughSelect.public,
      orderBy: {
        duration: 'asc'
      },
      
    });
  }
}

export default new SceneService();