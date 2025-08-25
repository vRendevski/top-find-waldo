import { type Scene } from "@/models/Scene";
import useScenes from "@/hooks/useScenes";
import SceneSelectPreviewCard from "@/components/SceneSelectPreviewCard";
import { useSelectedSceneContext } from "@/contexts/SceneProvider";
import { useNavigate } from "react-router";
import ErrorState from "@/components/ErrorState";
import LoadingState from "@/components/LoadingState";

export default function SceneSelectPage(){
  const [ scenes, error, loading ] = useScenes();
  const { setSelectedScene } = useSelectedSceneContext();
  const navigate = useNavigate();

  function selectScene(scene: Scene) {
    setSelectedScene({ ...scene });
    navigate(`/play/${scene.id}`);
  }

  if(error) {
    return <ErrorState />;
  }

  if(loading) {
    return <LoadingState />;
  }

  return (
    <main className="h-screen flex flex-col justify-center items-center">
      { scenes && ( 
          <>
          <h1 className="text-3xl">Choose a level:</h1>
          <div className="w-full max-w-6xl mt-2">
            <section className="grid grid-cols-[repeat(auto-fit,_300px)] justify-center gap-6">
              {scenes.map(scene => (
                <SceneSelectPreviewCard key={scene.id} title={scene.title} imageUrl={scene.imageUrl} onClick={() => selectScene(scene)} />
              ))}
            </section>
          </div>
          </>
        )} 
    </main>
  );
}