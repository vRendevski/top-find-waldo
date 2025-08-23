import { type RouteObject } from "react-router";
import IndexPage from "./pages/IndexPage";
import SceneSelectPage from "./pages/SceneSelectPage";

const routes: RouteObject[] = [
  {
    path: "/",
    Component: IndexPage
  },
  {
    path: "/scenes",
    Component: SceneSelectPage
  }
];

export default routes;