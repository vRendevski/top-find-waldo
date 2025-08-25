import { useMutation } from "@tanstack/react-query";
import PlaythroughService from "@/services/PlaythroughService";

export default function usePlayMoveMutation(){
  const { mutateAsync, error, isPending } = useMutation({
    mutationFn: ({ id, x, y }: {id: string, x: number, y: number}) => PlaythroughService.playMove(id, x, y)
  });

  return [ mutateAsync, error, isPending ] as const;
}