import { useQuery } from "@tanstack/react-query";
import SceneService from "@/services/SceneService";

export default function useScenes(){
  const { data, error, isPending } = useQuery({ 
    queryKey: ["scenes"], 
    queryFn: SceneService.getScenes
  });

  return [ data, error, isPending ] as const;
}