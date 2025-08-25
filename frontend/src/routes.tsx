import { type RouteObject } from "react-router";
import IndexPage from "./pages/IndexPage";
import SceneSelectPage from "./pages/SceneSelectPage";
import PlayPage from "./pages/PlayPage";
import SceneLeaderboardsPage from "./pages/SceneLeaderboardsPage";

const routes: RouteObject[] = [
  {
    path: "/",
    Component: IndexPage
  },
  {
    path: "/scenes",
    Component: SceneSelectPage,
  },
  {
    path: "/scenes/:sceneId/leaderboards",
    Component: SceneLeaderboardsPage
  },
  {
    path: "/play/:sceneId",
    Component: PlayPage
  },
];

export default routes;