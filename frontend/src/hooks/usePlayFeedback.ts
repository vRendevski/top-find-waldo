import { useCallback } from "react";
import { toast } from "sonner";

export default function usePlayFeedback(){
  const showIncorrect = useCallback(() => {
    toast("Incorrect!", {
      description: "Keep going. You are close!",
      position: "bottom-center",
    })
  }, []);

  return { showIncorrect };
}