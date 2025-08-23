import "dotenv/config";
import db from "./prisma";
import path from "path";
import fs from "fs/promises";
import { Scene } from "../generated/prisma";


async function main(){
  console.log("seeding...");

  async function seedScene(filename: string, data: Omit<Scene, "id" | "imageUrl">){
    async function checkFileExistence(filename: string){
      const sceneImagePath = path.join(__dirname, `../../assets/${filename}`).normalize();
      await fs.access(sceneImagePath, fs.constants.R_OK);
    }

    await checkFileExistence(filename);
    await db.scene.create({
      data: {
        ...data,
        imageUrl: `/assets/${filename}`
      }
    });
  }

  await seedScene("fvn_and_games_in_ancient_rome.jpg", {
    title: "FVN AND GAMES IN ANCIENT ROME",
    answerX: 0.41513399894902786,
    answerY: 0.28688524590163933,
  });

  console.log("seeding done!");
}

main();