import { type RouteObject } from "react-router";
import IndexPage from "./pages/IndexPage";

const routes: RouteObject[] = [
  {
    path: "/",
    Component: IndexPage
  },
];

export default routes;