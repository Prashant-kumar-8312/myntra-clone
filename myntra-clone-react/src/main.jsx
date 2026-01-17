import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './routes/App.jsx'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Bag from './routes/Bag.jsx'
import { Provider } from 'react-redux'  
import Home from './routes/Home.jsx'
import myntrastore from './Store/index.js'

const router = createBrowserRouter([
  {
    path:"/",
    element:<App/>,

    children:[
      {path:"/", element:<Home /> },
      {
        path:"/bag" ,
        element:<Bag/>,
      },
      
    ],
    
  },
]);

  
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <Provider  store={myntrastore}>
    <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
