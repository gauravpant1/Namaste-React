import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./components/Error";
import RestaurantMenu from "./components/RestaurantMenu";
import { lazy, Suspense } from "react";
import UserContext from "../utils/UserContext.js";
import {Provider} from "react-redux";
import appStore from "../utils/appStore.js";
import Cart from "./components/Cart";

const Grocery = lazy(() => import("./components/Grocery.js"));



const AppLayout = () => {
    const [userName, setUserName] = useState();

useEffect(() => {
  const data = {
    user: "Gaurav Pant",
  };

  const {user} = data;

  setUserName(user);
}, []);

  return (
    <Provider store={appStore}>
    <UserContext.Provider value = {{loggedInUser : userName, setUserName}}>
    <div className="app">
        <Header />
        <Outlet />
    </div>
     </UserContext.Provider>
     </Provider>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/grocery",
        element: (
          <Suspense fallback={<h2>Loadinggggg</h2>}>
            <Grocery />
          </Suspense>
        ),
      },
      {
        path: "/restaurants/:resId",
        element: <RestaurantMenu />,
      },
      {
        path:"/cart",
        element:<Cart/>
      }
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
