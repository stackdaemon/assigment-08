import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import App from "../Pages/Apps";
import Installation from "../Pages/Installation";
import CardsDetails from "../Pages/CardsDetails";
import Error404 from "../Pages/Error404";


const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
    errorElement:<Error404></Error404>,
    children:[
      {
        index:true,
        element:<Home></Home>,
    
      },
      {
        path:'/home',
        element:<Home></Home>,
      },
      {
        path:'/apps',
        element:<App></App>
      },
      {
        path:'/installation',
        element:<Installation></Installation>
      },
      {
        path:'/cardsDetails/:id',
        element:<CardsDetails></CardsDetails>
      },
      {
        path:"*",
        element:<Error404></Error404>
      }
    ]
  
  },
]);
export default router;