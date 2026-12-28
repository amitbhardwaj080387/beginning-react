import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";

import { Header } from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./components/About";
import Error from "./components/Error";
import RestaurentMenu from "./components/RestaurentMenu";
// import Grocery from "./components/Grocery";
import UserContext from "./utils/UserContext";
const AppLayout = ({ children }) => {
  const [userName, setUserName] = useState(null);
  useEffect(() => {
    // Make an api call and send username and password
    const data = {
      name: "Amit Bhardwaj",
    };
    setUserName(data.name);
  }, []);
  return (
    <UserContext.Provider value={{ loggedInUser: userName, setUserName }}>
      <div id="app">
        <Header />

        {children || <Outlet />}
      </div>
    </UserContext.Provider>
  );
};
/*
 * dynamic import
 * on demand load
 * lazy loading
 */
const Grocery = lazy(() => import("./components/Grocery"));
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: (
      <AppLayout>
        <Error />
      </AppLayout>
    ),
    children: [
      {
        path: "",
        element: <Body />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "grocery",
        element: (
          <Suspense fallback={<h1>Loading...</h1>}>
            <Grocery />
          </Suspense>
        ),
      },
      {
        path: "restaurents/:resId",
        element: <RestaurentMenu />,
      },
    ],
  },
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />); // when we render the object is converted into HTML
