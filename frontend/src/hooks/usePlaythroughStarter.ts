import { useMutation } from "@tanstack/react-query";
import PlaythroughService from "@/services/PlaythroughService";

export default function usePlaythroughStarter(){
  const { mutateAsync, error, isPending } = useMutation({
    mutationFn: ({ sceneId }: { sceneId: number }) => PlaythroughService.startPlaythrough(sceneId),
  });

  return [ mutateAsync, error, isPending ] as const;
}