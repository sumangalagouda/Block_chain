import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App, { UserPageWrapper, SchoolWrapper, AdminWrapper } from "./App";
import { AuthProvider } from "./CustomHooks/Context/AuthProvider";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import Signup from "./pages/SignUp/SignUp";
import VerifyCertificate from "./pages/VerifyCertificate/VerifyCertificate";
import SignUpSchoolPage from "./pages/SignUpSchoolPage/SignUpSchoolPage";
import AdminSignup from "./pages/AdminSignup/AdminSignup";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        { path: "/", element: <Signup /> },
        { path: "/verify", element: <VerifyCertificate /> },
        { path: "/school/signup", element: <SignUpSchoolPage /> },
        { path: "/admin/signup", element: <AdminSignup /> },
        { path: "/user/dashboard", element: <UserPageWrapper /> },
        { path: "/school/dashboard", element: <SchoolWrapper /> },
        { path: "/admin/dashboard", element: <AdminWrapper /> },
        { path: "*", element: <Navigate to="/" /> },
      ],
    },
  ],
  {
    // Opt into v7 future flags to silence warnings
    future: { v7_startTransition: true, v7_relativeSplatPath: true },
  }
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
