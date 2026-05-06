import * as React from "react";
import App from "./App";
import Allabout from "./Allabout/Allabout";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  
} from "react-router-dom";
import Download from "./home/Download";
import Allcontact from "./contact/Allcontact";
import Allprivacy from "./privacy/Allprivacy";
import Allprouduts from "./products/Allprouduts";
import Allsingleproduct from "./singleproduct/Allsingleproduct";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
  },
  {
    path: "Allabout",
    element: <Allabout/>,
  },
  {
    path: "download",
    element: <Download/>,
  },
  {
    path: "contact",
    element: <Allcontact/>,
  },
  {
    path: "privacy",
    element: <Allprivacy/>,
  },
  {
    path: "products",
    element: <Allprouduts/>,
  },
  {
    path: "singleproduct/:id",
    element: <Allsingleproduct/>,
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
