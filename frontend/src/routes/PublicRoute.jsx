
import React from "react";
import { Navigate } from "react-router";
import { useSelector } from "react-redux";

import Loader from "../components/Loader";

const PublicRoute = ({ children }) => {
    const { status, isAuthenticated } = useSelector((state) => state.auth);

    if (status === "idle" || status === "checking") return <Loader />;
    if (status === "error") return null;
    if (isAuthenticated) return <Navigate to="/dashboard" replace />;

    return children;
};

export default React.memo(PublicRoute);
