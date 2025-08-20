-- CreateTable
CREATE TABLE "public"."Scene" (
    "id" SERIAL NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "answerX" INTEGER NOT NULL,
    "answerY" INTEGER NOT NULL,

    CONSTRAINT "Scene_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Playthrough" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL DEFAULT 'Anonymous',
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),
    "sceneId" INTEGER NOT NULL,

    CONSTRAINT "Playthrough_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Scene_imageUrl_key" ON "public"."Scene"("imageUrl");

-- AddForeignKey
ALTER TABLE "public"."Playthrough" ADD CONSTRAINT "Playthrough_sceneId_fkey" FOREIGN KEY ("sceneId") REFERENCES "public"."Scene"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
