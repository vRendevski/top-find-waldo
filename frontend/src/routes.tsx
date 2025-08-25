import { type RouteObject } from "react-router";
import IndexPage from "./pages/IndexPage";
import SceneSelectPage from "./pages/SceneSelectPage";
import PlayPage from "./pages/PlayPage";

const routes: RouteObject[] = [
  {
    path: "/",
    Component: IndexPage
  },
  {
    path: "/scenes",
    Component: SceneSelectPage
  },
  {
    path: "/play/:sceneId",
    Component: PlayPage
  }
];

export default routes;