import { useParams } from "react-router";
import useSceneLeaderboard from "@/hooks/useSceneLeaderboard";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell
} from "@/components/ui/table"
import ErrorState from "@/components/ErrorState";
import LoadingState from "@/components/LoadingState";
import { formatMinuteSecond } from "@/utils/formatTime";

export default function SceneLeaderboardsPage(){
  const { sceneId } = useParams();
  const [ leaderboard, error, loading ] = useSceneLeaderboard(sceneId as string);

  if(error){
    return <ErrorState />;
  }

  if(loading) {
    return <LoadingState />;
  }

  return (
    <main className="h-screen flex flex-col gap-4 justify-center items-center">
      <section className="max-w-6xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Place</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Username</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            { leaderboard && leaderboard.map((leaderboardItem, index) => (
              <TableRow key={leaderboardItem.id}>
                <TableCell>{index+1}</TableCell>
                <TableCell>{formatMinuteSecond(leaderboardItem.duration)}</TableCell>
                <TableCell>{leaderboardItem.username}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
    </main>
  );
}