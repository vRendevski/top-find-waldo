import { Button } from "./ui/button";

interface SceneCanvasSelectionProps {
  x: number,
  y: number,
  radius: number,
  onConfirmClick: () => void
}

export default function SceneCanvasSelection({ x, y, radius, onConfirmClick }: SceneCanvasSelectionProps){
  return (
    <div className="absolute" style={{ left: x, top: y }} >
      <div className="border-4 border-red-500 rounded-full -translate-1/2" style={{ width: radius, height: radius }} />
      <Button className="-translate-1/2 text-white bg-red-500 hover:bg-red-500 active:bg-red-700 hover:cursor-pointer" onClick={onConfirmClick}>Confirm</Button>
    </div>
  );
}