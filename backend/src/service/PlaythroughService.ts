import db from "../db/prisma";
import { Playthrough, Prisma } from "../generated/prisma";

class PlaythroughService{
  async createPlaythough(level: number){
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1);

    return await db.playthrough.create({
      data: {
        sceneId: level,
        expiresAt
      }
    });
  }

  async deletePlaythroughById(id: string){
    await db.playthrough.delete({
      where: { id }
    })
  }

  async getPlaythroughById<S extends Prisma.PlaythroughSelect>(id: string, select: S){
    return await db.playthrough.findUnique({
      where: { id },
      select
    })
  }

  async updatePlaythroughById<S extends Partial<Playthrough>>(id: string, data: S){
    await db.playthrough.update({
      where: { id },
      data
    })
  }
}

export default new PlaythroughService();