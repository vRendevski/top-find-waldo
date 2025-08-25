import { useSelectedSceneContext } from "@/contexts/SceneProvider"
import usePlaythrough from "@/hooks/usePlaythrough";
import ErrorState from "@/components/ErrorState";
import LoadingState from "@/components/LoadingState";
import Stopwatch from "@/components/Stopwatch";
import SceneCanvas from "@/components/SceneCanvas";
import VictoryModal from "@/components/VictoryModal";
import { Toaster } from "@/components/ui/sonner";

export default function PlayPage(){
  const { selectedScene } = useSelectedSceneContext();
  const { hasWon, playMove, setUsername, loading, error } = usePlaythrough(selectedScene?.id);

  if(!selectedScene || error ){
    return <ErrorState />;
  }

  if(loading){
    return <LoadingState />;
  }

  return (
    <main className="h-screen relative">
      <Stopwatch format="MinuteSecond" speed={1000} className="text-center text-3xl" />
      <SceneCanvas imageUrl={selectedScene.imageUrl} playMove={playMove} />
      { hasWon && <VictoryModal sceneId={selectedScene.id} savePlayerName={setUsername}/> }
      <Toaster/>
    </main>
  );
}