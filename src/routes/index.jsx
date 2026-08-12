import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "../layout/MainLayout";
import Register from "../pages/Register";
import { Text } from "@chakra-ui/react";
import Login from "../pages/Login";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Text color={"white"}>Hello world!</Text>
        
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "product",
        element: <Text color={"white"}>Product page!</Text>,
      }

    ],
  },
]);





// github project link source:
//https://github.com/abhishek61067/jwt-authentication-oauth-2
