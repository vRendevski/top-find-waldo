import axios from "axios";
import { type StartPlaythroughResponse, type PlayMoveResponsne} from "@/models/Playthrough";

const PlaythroughService = {
  startPlaythrough: async function(sceneId: number): Promise<StartPlaythroughResponse> {
    const response = await axios.post("/api/playthroughs", { sceneId });
    return response.data;
  },

  playMove: async function(playthroughId: string, x: number, y: number): Promise<PlayMoveResponsne> {
    const response = await axios.post(`/api/playthroughs/${playthroughId}/clicks`, { x, y });
    return response.data;
  },

  setUsername: async function(playthroughId: string, username: string): Promise<void> {
    await axios.patch(`/api/playthroughs/${playthroughId}/`, { username });
  }
}

export default PlaythroughService;