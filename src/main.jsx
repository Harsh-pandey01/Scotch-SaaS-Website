import { createRoot } from "react-dom/client";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router";
import Product from "./pages/Product";
import Home from "./pages/HomePage/Home";
import Pricing from "./pages/Pricing";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/product",
        element: <Product />,
        children: [
          {
            path: ":productname",
            element: <Pricing />,
          },
        ],
      },
    ],
  },
]);

createRoot(document.querySelector("#root")).render(
  <RouterProvider router={router} />
);
