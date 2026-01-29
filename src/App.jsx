
import { Home } from "./components/Home/Home";
import Fruits from "./components/Fruits/Fruits";
import Dairy from "./components/Dairy/Dairy";
import SeaFood from "./components/SeaFood/SeaFood";
import AllProducts from "./components/AllProducts/AllProducts";
import Layout from "./components/Layout/Layout";

import { createHashRouter, RouterProvider } from "react-router-dom";

function App() {
  const router = createHashRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "fruits", element: <Fruits /> },
        { path: "dairy", element: <Dairy /> },
        { path: "seefood", element: <SeaFood /> },
        { path: "allproducts", element: <AllProducts /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
