import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/Home";
import RootLayout from "../layouts/RootLayout";
import Nasr from "../pages/Nasr";
import Nazm from "../pages/Nazm";
import Artical from "../pages/Article";
import Forum from "../pages/Forum";
import SingUp from "../pages/SingUp";
import SingIn from "../pages/SingIn";
import AddBook from "../pages/AddBook";
import AddAuthor from "../pages/AddAuthor";
import Profile from "../pages/Profile";

const routers = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/nasr",
        element: <Nasr />,
      },
      {
        path: "/nazm",
        element: <Nazm />,
      },
      {
        path: "/maqolalar",
        element: <Artical />,
      },
      {
        path: "/forum",
        element: <Forum />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
    ],
  },
  {
    path: "/sign-up",
    element: <SingUp />,
  },
  {
    path: "/sign-in",
    element: <SingIn />,
  },
  {
    path: "/addBook",
    element: <AddBook />,
  },
  {
    path: "/addAuthor",
    element: <AddAuthor />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },

  {
    path: "*",
    element: <h2>Not found</h2>,
  },
]);
export default routers;
