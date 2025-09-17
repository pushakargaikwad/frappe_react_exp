import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import GLTFExample from "./pages/GLTFExample.tsx";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        {
          path: "gltfexample",
          element: <GLTFExample />,
        },
        // {
        //   path: "tasks",
        //   element: <Tasks />,
        // },
      ],
    },
  ],
  {
    basename: import.meta.env.VITE_BASE_PATH,
  },
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
