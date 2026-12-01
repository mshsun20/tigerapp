import React from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import PublicRoute from "./PublicRoute";
import ProtectedRoute from "./ProtectedRoute";
import Loader from "../components/Loader";
const Layout = React.lazy(() => import("../components/Layout"));
const Login = React.lazy(() => import("../pages/Login"));
const ChangePassword = React.lazy(() => import("../pages/ChangePassword"));
// const Profile = React.lazy(() => import("../pages/profile/Profile"));
const Dashboard = React.lazy(() => import("../pages/Dashboard"));

const router = createBrowserRouter([
    { path: "/login", element: <PublicRoute><Login /></PublicRoute> },
    {
        path: "/",
        element: <Layout />,
        errorElement: <div>404! Page not found.</div>,
        children: [
            { index: true, element: <Navigate to="/dashboard" replace /> },
            // { path: "/profile", element: <ProtectedRoute><Profile /></ProtectedRoute> },
            { path: "/change-password", element: <ProtectedRoute allowPasswordChange={true}><ChangePassword /></ProtectedRoute> },
            { path: "/dashboard", element: <ProtectedRoute><Dashboard /></ProtectedRoute> },
        ]
    },
], { basename: "/" })

const Router = () => {
  return (
    <React.Suspense fallback={<Loader />}>
        <RouterProvider router={router} />
    </React.Suspense>
  )
}

export default Router