import React from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import ProtectedRoute from "./ProtectedRoute";
import Loader from "../components/Loader";
const Layout = React.lazy(() => import("../components/Layout"));
const Dashboard = React.lazy(() => import("../pages/Dashboard"));

// Direct Keycloak authentication navigation
const RedirectToKeycloak = () => {
    React.useEffect(() => {
        window.location.replace("/api/auth/login");
    }, []);

    return <Loader />;
};

const ErrorElement = () => {
    return (
        <div className="flex min-h-screen items-center justify-center text-lg font-semibold text-slate-700">
            404! Page not found.
        </div>
    );
};

const router = createBrowserRouter([
    // Legacy login URL: never show Tiger-App login
    { path: "/login", element: <RedirectToKeycloak /> },
    {
        path: "/",
        element: <Layout />,
        errorElement: <ErrorElement />,
        children: [
            { index: true, element: <Navigate to="/dashboard" replace /> },
            { path: "dashboard", element: <ProtectedRoute><Dashboard /></ProtectedRoute> }
        ]
    }
], { basename: "/" });

const Router = () => {
    return (
        <React.Suspense fallback={<Loader />}>
            <RouterProvider router={router} />
        </React.Suspense>
    );
};

export default Router;
