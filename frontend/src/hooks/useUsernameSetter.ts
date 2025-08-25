import { useMutation } from "@tanstack/react-query";
import PlaythroughService from "@/services/PlaythroughService";

export default function useUsernameSetter(){
  const { mutateAsync, error } = useMutation({
    mutationFn: ({ id, username }: { id: string, username: string }) => PlaythroughService.setUsername(id, username)
  });

  return [ mutateAsync, error ] as const;
}