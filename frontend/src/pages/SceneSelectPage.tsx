import useFetch from "@/hooks/useFetch";
import { type ErrorResponse } from "../types/error.response";
import { type GetScenesResponse } from "../types/scenes.response";
import LevelPreviewCard from "../components/LevelPreviewCard";

export default function SceneSelectPage(){
  const [ scenes, error, loading ] = useFetch('/api/scenes') as [GetScenesResponse, ErrorResponse, boolean]

  function selectScene(sceneId: number) {
    return sceneId;
  }

  return (
    <main className="h-screen flex flex-col justify-center items-center">
      { loading && <h1 className="text-5xl">Please wait...</h1> }
      { error && <h1 className="text-5xl">{ error.error }</h1>}
      { scenes && ( 
          <>
          <h1 className="text-3xl">Choose a level:</h1>
          <div className="w-full max-w-6xl mt-2">
            <section className="grid grid-cols-[repeat(auto-fit,_300px)] justify-center gap-6">
              {scenes.map(scene => (
                <LevelPreviewCard key={scene.id} title={scene.title} imageUrl={scene.imageUrl} onClick={() => selectScene(scene.id)} />
              ))}
            </section>
          </div>
          </>
        )} 
    </main>
  );
}