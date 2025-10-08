import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import App from "../Pages/App";
import Installation from "../Pages/Installation";
import CardsDetails from "../Pages/CardsDetails";


const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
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
        path:'/app',
        element:<App></App>
      },
      {
        path:'/installation',
        element:<Installation></Installation>
      },
      {
        path:'/cardsDetails/:id',
        element:<CardsDetails></CardsDetails>
      }
    ]
  
  },
]);
export default router;