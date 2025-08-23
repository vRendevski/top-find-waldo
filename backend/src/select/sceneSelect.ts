import { Prisma } from '../generated/prisma';
import playthroughSelect from './playthroughSelect';

const sceneSelect = {
  normal: {
    id: true,
    title: true,
    imageUrl: true,
    answerX: true,
    answerY: true,
  } satisfies Prisma.SceneSelect,
  public: {
    id: true,
    title: true,
    imageUrl: true,
  } satisfies Prisma.SceneSelect,
  publicWithPlaythroughs: {
    id: true,
    title: true,
    imageUrl: true,
    playthroughs: true
  } satisfies Prisma.SceneSelect
}

export default sceneSelect;