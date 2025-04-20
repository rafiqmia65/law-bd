import { createBrowserRouter } from "react-router";
import Roots from "../Roots/Roots";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";
import MyBooking from "../pages/MyBooking";
import Blogs from "../pages/Blogs";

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
      {
        path: "/my-booking",
        Component: MyBooking,
      },
      {
        path: "/blogs",
        Component: Blogs,
      },
    ],
  },
]);
