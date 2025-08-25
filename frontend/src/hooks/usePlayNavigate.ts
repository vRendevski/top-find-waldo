import { useCallback } from "react";
import { useNavigate } from "react-router";

export default function usePlayNavigate(sceneId?: number){
  const navigate = useNavigate();

  const goToLeaderboards = useCallback(() => {
    navigate(`/scenes/${sceneId}/leaderboards`);
  }, [sceneId, navigate]);

  return { goToLeaderboards };
}