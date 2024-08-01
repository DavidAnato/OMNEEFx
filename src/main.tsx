import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import Home from "./Pages/home.tsx";
import { About } from "./Pages/About.tsx";
import { basename } from "./constant.ts";

const basePath = "/" + basename;
const router = createBrowserRouter([
  {
    path: basePath,
    element: <Home />,
  },

  {
    path: basePath + "/about",
    element: <About />,
  },
]);
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
