import db from "../db/prisma";
import { PlaythroughState } from "../generated/prisma";

export default async function playthroughExpiryCron(){
  const now = new Date();
  const update = await db.playthrough.updateMany({
    where: {
      state: PlaythroughState.ACTIVE,
      expiresAt: { lt: now }
    },
    data: {
      state: PlaythroughState.EXPIRED
    }
  });
  console.log(`expired ${update.count} playthroughs`);
}