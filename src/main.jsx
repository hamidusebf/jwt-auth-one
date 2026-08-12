// import React from "react";
// import ReactDOM from "react-dom/client";
// import "./index.css";

// import { ChakraProvider } from "@chakra-ui/react";
// import { RouterProvider } from "react-router";
// import { router } from "./routes/index.jsx";

// import {
//   useQuery,
//   useMutation,
//   useQueryClient,
//   QueryClient,
//   QueryClientProvider,
// } from "@tanstack/react-query";

// // create a client:
// const queryClient = new QueryClient();

// ReactDOM.createRoot(document.getElementById("root")).render(
//   // <React.StrictMode>
//     <QueryClientProvider client={queryClient}>
//       <ChakraProvider>
//         <RouterProvider router={router}></RouterProvider>
//       </ChakraProvider>
//     </QueryClientProvider>
//   // </React.StrictMode>,
// );




//// github:

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import { Router, RouterProvider } from "react-router";
import { router } from "./routes/index.jsx";
import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
  Query,
} from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ChakraProvider>
        <RouterProvider router={router} />
      </ChakraProvider>
    </QueryClientProvider>
  </StrictMode>
);
