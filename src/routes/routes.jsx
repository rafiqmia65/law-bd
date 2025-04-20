import { createBrowserRouter } from "react-router";
import Roots from "../Roots/Roots";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    errorElement: ErrorPage,
    children: [
      {
        index: true,
        Component: Home,
      },
    ],
  },
]);
