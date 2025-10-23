import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home";
import Service from "../Pages/Service";
import Login from "../Pages/Login";
import Profile from "../Pages/Profile";
import ServiceCardDetails from "../Components/serviceLayout/ServiceCardDetails";
import Loader from './../Pages/Loader';
import PrivateRoute from "../Provider/privateRoute";
import Register from "../Pages/Register";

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
        element:<PrivateRoute> <Service></Service></PrivateRoute>
         
      },
      {
        path: '/service/:id',
        element:<PrivateRoute>  <ServiceCardDetails></ServiceCardDetails></PrivateRoute>
        ,
        loader: () => fetch('/petData.json'),
        hydrateFallbackElement:<Loader></Loader>
      },
      {
        path: '/login',
        element:<Login></Login>
      },
      {
        path: '/register',
        element:<Register></Register>
      },
      {
        path: '/profile',
        element:<PrivateRoute> <Profile></Profile></PrivateRoute>
        
      }
    ]
  },
]);
export default router