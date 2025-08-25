import { createContext, useContext, useState } from "react"
import { type Scene } from "@/models/Scene"

interface SelectedSceneProviderProps {
  children: React.ReactNode
}

interface SelectedSceneProviderState {
  selectedScene: Scene | null,
  setSelectedScene: (data: Scene) => void
}

const SelectedSceneContext = createContext<SelectedSceneProviderState | undefined>(undefined);

export default function SelectedSceneProvider({ children }: SelectedSceneProviderProps){
  const [ selectedScene, setSelectedScene ] = useState<Scene | null>(null);

  return (
    <SelectedSceneContext.Provider value={{ selectedScene, setSelectedScene }} >
      { children }
    </SelectedSceneContext.Provider>
  );
}

export function useSelectedSceneContext(){
  const context = useContext(SelectedSceneContext);

  if(context === undefined){
    throw new Error("useScene must be used within a SceneProvider");
  }

  return context;
}
