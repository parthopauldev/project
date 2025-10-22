import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home";
import Service from "../Pages/Service";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import Profile from "../Pages/Profile";
import ServiceCardDetails from "../Components/serviceLayout/ServiceCardDetails";
import Loader from './../Pages/Loader';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        index: true,
        element:<Home></Home>
      },
      {
        path: '/service',
        element:<Service></Service>
      },
      {
        path: '/service/:id',
        element: <ServiceCardDetails></ServiceCardDetails>,
        loader: () => fetch('/petData.json'),
        hydrateFallbackElement:<Loader></Loader>
      },
      {
        path: '/login',
        element:<Login></Login>
      },
      {
        path: '/signup',
        element:<Signup></Signup>
      },
      {
        path: '/profile',
        element:<Profile></Profile>
      }
    ]
  },
]);
export default router