import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import CartPage from './shop/CartPage.jsx';






import 'swiper/css';

// Bootstrap CSS and JS
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

// Fonts and Icons
import "./assets/css/icofont.min.css";
import './assets/css/animate.css';
import './assets/css/style.min.css';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Home from './home/home.jsx';
import Blog from './blog/blog.jsx'; // Renamed to PascalCase
import Shop from './shop/Shop.jsx';
import SingleProduct from './shop/SingleProduct.jsx';
import Login from "./auth/Login";
import About from "./contect/about";
import Help from "./phone/help.jsx"
 

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/blog",
        element: <Blog />
      },
      {
        path: "/shop",
        element: <Shop/>
      },
      {
        path: "shop/:id",
        element: <SingleProduct/>
      },
      {
        path: "/cart-page",
        element: <CartPage /> // ✅ This needs to be active
      },
      {
         path: "/login",
          element: <Login />
      },
      {
        path: "/About",
        element: <About/>
      },
      {
        path:"/help",
        element:<Help/>
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
 