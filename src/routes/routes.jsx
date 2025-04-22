import { createBrowserRouter } from "react-router";
import Roots from "../Roots/Roots";
import Home from "../pages/Home";
import MyBooking from "../pages/MyBooking";
import Blogs from "../pages/Blogs";
import ErrorPage from "../pages/ErrorPage";
import LawyerDetails from "../pages/LawyerDetails";
import LawyerDetailsURLError from "../components/LawyerDetailsURLError/LawyerDetailsURLError";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: () => fetch("/lawyersData.json"),
        Component: Home,
      },
      {
        path: "my-booking",
        loader: () => fetch("/lawyersData.json"),
        Component: MyBooking,
      },
      {
        path: "blogs",
        loader: () => fetch("/blogs.json"),
        Component: Blogs,
      },
      {
        path: "/lawyer-details/:id",
        errorElement: <LawyerDetailsURLError></LawyerDetailsURLError>,
        loader: () => fetch("/lawyersData.json"),
        Component: LawyerDetails,
      },
    ],
  },
]);
