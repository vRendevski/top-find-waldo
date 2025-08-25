import {
  Card,
  CardFooter,
  CardTitle,
  CardContent,
} from "@/components/ui/card"

interface LevelPreviewCardProps {
  title: string,
  imageUrl: string,
  onClick: () => void 
}

export default function SceneSelectPreviewCard({ title, imageUrl, onClick }: LevelPreviewCardProps){
  return (
    <Card className="pt-0 hover:cursor-pointer hover:border-white/75 transition-colors duration-300" onClick={onClick}>
      <CardContent className="px-0">
        <img src={imageUrl} alt="" className="object-contain"/>
      </CardContent>
      <CardFooter className="px-2">
        <CardTitle>{title}</CardTitle>
      </CardFooter>
    </Card>
  );
}