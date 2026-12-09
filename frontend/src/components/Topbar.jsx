
import React from "react";
import { NavLink } from "react-router";
import { LogOut } from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import companyLogo from "../assets/logos/company-logo.png";
import { topNavItems } from "../data/navItems";

import { logout } from "../redux/slices/authSlice";
import { showSnackbar } from "../redux/slices/snackbarSlice";

const Topbar = () => {
    const dispatch = useDispatch();
    const { user, logoutLoading } = useSelector((state) => state.auth);
    const displayName = user?.name || user?.username || user?.email || "User";
    const userAvatar = displayName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase();

    const handleLogout = async () => {
        try {
            await dispatch(logout()).unwrap();
        } catch (error) {
            dispatch(showSnackbar({ message: typeof error === "string" ? error : "Unable to log out. Please try again.", type: "error" }));
        }
    };

    return (
        <div className="nav-topbar">
            <div className="nav-top-wrapper">
                <NavLink to="/dashboard" className="nav-top-logo">
                    <img src={companyLogo} alt="SEL Tiger" />
                </NavLink>
                <div className="nav-top-items">
                    {topNavItems?.map((item) => (
                        <NavLink
                            key={item.id}
                            to={item.url}
                            className={({ isActive }) => `nav-top-item ${isActive ? "active" : ""}`}
                            title={item.label}
                        >
                            {item.icon && (<item.icon className="nav-top-icon" />)}
                        </NavLink>
                    ))}
                    <div className="nav-top-item-avatar">
                        <NavLink to="/profile" className="avatar-icon" title={displayName}>
                            {userAvatar}
                        </NavLink>
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={logoutLoading}
                        className="nav-top-item"
                        title="Logout"
                        aria-label="Logout"
                    >
                        <LogOut className="nav-top-icon"/>
                    </button>

                </div>
            </div>
        </div>
    );
};

export default React.memo(Topbar);