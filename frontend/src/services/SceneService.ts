import axios from "axios";
import { type GetScenesResponse } from "@/models/Scene";

const SceneService = {
  getScenes: async function(): Promise<GetScenesResponse> {
    const response = await axios.get("/api/scenes");
    return response.data;
  }
}

export default SceneService;