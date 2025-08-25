import { useState } from "react";
import usePlayFeedback from "@/hooks/usePlayFeedback";
import SceneCanvasSelection from "@/components/SceneCanvasSelection";
import type { PlayMoveResponsne } from "@/models/Playthrough";

interface SceneCanvasSelectionCircle {
  x: number,
  y: number,
  xNorm: number,
  yNorm: number,
  radius: number
}

function normalizeClick(e: React.MouseEvent<HTMLImageElement>): SceneCanvasSelectionCircle {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX;
  const y = e.clientY;
  return {
    x,
    y,
    xNorm: (x - rect.x) / rect.width,
    yNorm: (y - rect.y) / rect.height,
    radius: rect.width * 0.03
  }
}

interface SceneCanvasProps {
  imageUrl: string,
  playMove: (x: number, y: number) => Promise<PlayMoveResponsne>
}

export default function SceneCanvas({ imageUrl, playMove }: SceneCanvasProps) {
  const { showIncorrect } = usePlayFeedback();
  const [ selectionCircle, setSelectionCircle ] = useState<SceneCanvasSelectionCircle | null>(null);

  async function onConfirmClick(){
    if(!selectionCircle) return;
    const { winner } = await playMove(selectionCircle.xNorm, selectionCircle.yNorm);
    if(!winner) showIncorrect();
  }

  return (
    <>
      <img 
        src={imageUrl} 
        alt="" 
        className="h-full w-full object-fill" 
        onClick={(e) => setSelectionCircle(normalizeClick(e))}
      />
      { selectionCircle && 
        <SceneCanvasSelection
          x={selectionCircle.x}
          y={selectionCircle.y}
          radius={selectionCircle.radius}
          onConfirmClick={onConfirmClick}
      /> }
    </>
  );
}