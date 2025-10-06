import { createBrowserRouter } from "react-router";
import Root from "../Roots/Roots";
import Errorpage from "../../pages/ErrorPage/Errorpage";
import Home from "../../pages/Home/Home";
import About from "../../pages/About/About";
import Blog from "../../pages/Blog/Blog";
import ProductDetails from "../../pages/ProductDetails/ProductDetails";
import CartProducts from "../../pages/CartProducts/CartProducts";
import ContactPage from "../../pages/ContactPage/ContactPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Errorpage></Errorpage>,
    children: [
      {
        index: true,
        loader: () => fetch("products.json"),
        path: "/",
        Component: Home,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/blog",
        Component: Blog,
      },
      {
        path: "/contact",
        Component: ContactPage,
      },
      {
        path: "/productDetails/:id",
        loader: () => fetch("products.json"),
        Component: ProductDetails,
      },
      {
        path: "cartProducts",
        loader: () => fetch("products.json"),
        Component: CartProducts,
      },
    ],
  },
]);
