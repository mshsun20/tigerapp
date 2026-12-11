import React from "react";
import { useSelector } from "react-redux";
import Loader from "../components/Loader";

const ProtectedRoute = ({ children }) => {
    const { status, isAuthenticated } = useSelector((state) => state.auth);
    React.useEffect(() => {
        if (status === "unauthenticated") {
            window.location.replace("/api/auth/login");
        }
    }, [status]);

    if (status === "idle" || status === "checking" || status === "unauthenticated") return <Loader />;
    if (status === "error") return null;
    if (!isAuthenticated) return <Loader />;
    
    return children;
};

export default React.memo(ProtectedRoute);
