import axios from "axios";
import { type GetScenesResponse, type GetSceneLeaderboardResponse} from "@/models/Scene";

const SceneService = {
  getScenes: async function(): Promise<GetScenesResponse> {
    const response = await axios.get("/api/scenes");
    return response.data;
  },

  getSceneLeaderboard: async function(sceneId: number | string): Promise<GetSceneLeaderboardResponse> {
    const response = await axios.get(`/api/scenes/${sceneId}/leaderboard`);
    console.log(response);
    return response.data;
  }
}

export default SceneService;