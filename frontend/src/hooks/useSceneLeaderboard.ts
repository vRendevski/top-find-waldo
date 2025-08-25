import { useQuery } from "@tanstack/react-query"
import SceneService from "@/services/SceneService"

export default function useSceneLeaderboard(sceneId: number | string) {
  const { data, error, isPending } = useQuery({
    queryKey: ["sceneLeaderboards", sceneId],
    queryFn: () => SceneService.getSceneLeaderboard(sceneId)
  });

  return [ data, error, isPending ] as const;
}