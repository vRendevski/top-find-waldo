import { useCallback, useEffect, useState } from "react";
import usePlaythroughStarter from "@/hooks/usePlaythroughStarter";
import usePlayMoveMutation from "@/hooks/usePlayMoveMutation";
import useUsernameSetter from "@/hooks/useUsernameSetter";

interface UsePlaythroughState {
  id: string | null,
  hasWon: boolean,
  loading: boolean,
  error: Error | null,
}

const initialState: UsePlaythroughState = {
  id: null,
  hasWon: false,
  loading: true,
  error: null
};

export default function usePlaythrough(sceneId?: number){
  const [ state, setState ] = useState<UsePlaythroughState>(initialState);

  const [ startPlaythrough ] = usePlaythroughStarter();
  const [ playMoveMutation ] = usePlayMoveMutation();
  const [ setUsernameMutation ] = useUsernameSetter();

  useEffect(() => {
    async function initializePlaythrough(){
      if(!sceneId) return;

      try{
        const response = await startPlaythrough({ sceneId });
        setState(prev => ({ ...prev, id: response.id, loading: false }));
      }
      catch(err) {
        setState(prev => ({ ...prev, error: err as Error, loading: false }));
      }
    }
    initializePlaythrough();
  }, [sceneId, startPlaythrough]);

  const playMove = useCallback(async (x: number, y: number) => {
    if(state.loading) return { winner: false };

    try {
      const { winner } = await playMoveMutation({ id: state.id as string, x, y });
      setState(prev => ({ ...prev, hasWon: winner }));
      return { winner };
    }
    catch(err){
      setState(prev => ({ ...prev, error: err as Error }));
    }

    return { winner: false };
  }, [state, playMoveMutation])

  const setUsername = useCallback(async (username: string) => {
    if(state.loading) return;

    try {
      await setUsernameMutation({ id: state.id as string, username });
    }
    catch(err){
      setState(prev => ({ ...prev, error: err as Error }));
    }
  }, [state, setUsernameMutation]);

  return { ...state, playMove, setUsername };
}