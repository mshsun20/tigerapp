
import React from "react";
import "../styles/login.css";

import {
    Eye,
    EyeOff,
    ShieldCheck,
    LockKeyhole,
    X,
} from "lucide-react";

import loginWall from "../assets/images/login-wall.png";
import companyLogo from "../assets/logos/company-logo.png";

import { useDispatch } from "react-redux";
import { login } from "../redux/slices/authSlice";
import { showSnackbar } from "../redux/slices/snackbarSlice";

const Login = ({ onSSOLogin }) => {
    const dispatch = useDispatch();

    const [employeeId, setEmployeeId] = React.useState("");
    const [pin, setPin] = React.useState("");

    const [showPin, setShowPin] = React.useState(false);
    const [rememberUser, setRememberUser] = React.useState(false);

    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState("");

    const [showForgot, setShowForgot] = React.useState(false);

    // Restore remembered User ID
    React.useEffect(() => {
        const savedUserId = localStorage.getItem("seltiger_remembered_user");

        if (savedUserId) {
            setEmployeeId(savedUserId);
            setRememberUser(true);
        }
    }, []);

    const handleEmployeeIdChange = (value) => {
        setEmployeeId(value);
        setError("");
    };

    const handlePinChange = (value) => {
        setPin(value.replace(/\D/g, "").slice(0, 4));
        setError("");
    };

    const submitLogin = async (e) => {
        e.preventDefault();

        setError("");

        const normalizedId = employeeId.trim();

        if (!normalizedId) {
            setError("Please enter your User ID.");
            return;
        }

        if (!/^\d{4}$/.test(pin)) {
            setError("PIN must contain exactly 4 digits.");
            return;
        }

        if (rememberUser) {
            localStorage.setItem("seltiger_remembered_user", normalizedId);
        } else {
            localStorage.removeItem("seltiger_remembered_user");
        }

        setLoading(true);

        try {
            const response = await dispatch(
                login({
                    username: normalizedId,
                    password: pin,
                    client: "chatapp",
                })
            );

            if (response?.type === "auth/login/fulfilled") {
                dispatch(
                    showSnackbar({
                        message: response?.payload?.message || "Login successful.",
                        type: "success",
                    })
                );
            } else {
                dispatch(
                    showSnackbar({
                        message: response?.payload || "Unable to login. Please try again.",
                        type: "error",
                    })
                );
            }
        } catch (err) {
            console.error("Login error:", err);

            dispatch(
                showSnackbar({
                    message: "Something went wrong. Please try again.",
                    type: "error",
                })
            );
        } finally {
            setLoading(false);
        }
    };

    const handleSSOLogin = () => {
        if (typeof onSSOLogin === "function") {
            onSSOLogin();
            return;
        }

        const ssoUrl = import.meta.env.VITE_SSO_LOGIN_URL;

        if (ssoUrl) {
            window.location.href = ssoUrl;
        } else {
            dispatch(
                showSnackbar({
                    message: "SSO login is not configured.",
                    type: "error",
                })
            );
        }
    };

    return (
        <main className="login-page">

            {/* Background Illustration */}
            <div className="login-background">
                <img
                    src={loginWall}
                    alt=""
                    className="login-wall-image"
                />
            </div>

            <div className="login-container">

                {/* Company Logo */}
                <div className="login-brand">
                    <img
                        src={companyLogo}
                        alt="Digital TIGER App"
                        className="login-logo"
                    />
                </div>

                {/* Login Card */}
                <section className="login-card">

                    {/* Card Header */}
                    <div className="login-card-header">

                        <div className="login-shield-icon">
                            <ShieldCheck size={23} strokeWidth={2} />
                        </div>

                        <h1>Admin Login</h1>

                        <p>
                            Welcome back! Please sign in to continue.
                        </p>

                    </div>

                    {/* Login Form */}
                    <form
                        className="login-form"
                        onSubmit={submitLogin}
                        noValidate
                    >

                        {/* User ID */}
                        <div className="login-field">

                            <label htmlFor="employeeId">
                                User ID
                            </label>

                            <div className="login-input-wrapper">

                                <input
                                    id="employeeId"
                                    type="text"
                                    value={employeeId}
                                    onChange={(e) =>
                                        handleEmployeeIdChange(e.target.value)
                                    }
                                    placeholder="Enter your User ID"
                                    autoComplete="username"
                                    autoFocus={false}
                                    disabled={loading}
                                />

                            </div>

                        </div>

                        {/* PIN */}
                        <div className="login-field">

                            <label htmlFor="pin">
                                PIN
                            </label>

                            <div className="login-input-wrapper">

                                <input
                                    id="pin"
                                    type={showPin ? "text" : "password"}
                                    inputMode="numeric"
                                    maxLength={4}
                                    value={pin}
                                    onChange={(e) =>
                                        handlePinChange(e.target.value)
                                    }
                                    placeholder="Enter your 4-digit PIN"
                                    autoComplete="current-password"
                                    disabled={loading}
                                />

                                <button
                                    type="button"
                                    className="pin-toggle"
                                    aria-label={
                                        showPin ? "Hide PIN" : "Show PIN"
                                    }
                                    onClick={() =>
                                        setShowPin((prev) => !prev)
                                    }
                                    tabIndex={0}
                                >
                                    {showPin ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>

                            </div>

                        </div>

                        {/* Remember User ID / Forgot PIN */}
                        <div className="login-options">

                            <label className="remember-option">

                                <input
                                    type="checkbox"
                                    checked={rememberUser}
                                    onChange={(e) =>
                                        setRememberUser(e.target.checked)
                                    }
                                    disabled={loading}
                                />

                                <span>
                                    Remember User ID
                                </span>

                            </label>

                            <button
                                type="button"
                                className="forgot-pin-link"
                                onClick={() => setShowForgot(true)}
                            >
                                Forgot PIN?
                            </button>

                        </div>

                        {/* Validation Error */}
                        {error && (
                            <div className="login-error">
                                {error}
                            </div>
                        )}

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="login-submit-button"
                            disabled={loading}
                        >

                            {loading ? (
                                <>
                                    <span className="login-spinner" />
                                    <span>Signing in...</span>
                                </>
                            ) : (
                                "Login"
                            )}

                        </button>

                        {/* Divider */}
                        <div className="login-divider">

                            <span />

                            <em>or</em>

                            <span />

                        </div>

                        {/* SSO Login */}
                        <button
                            type="button"
                            className="sso-login-button"
                            onClick={handleSSOLogin}
                            disabled={loading}
                        >

                            <ShieldCheck
                                size={19}
                                strokeWidth={2}
                            />

                            <span>Login with SSO</span>

                        </button>

                    </form>

                </section>

                {/* Security Footer */}
                <div className="login-security-footer">

                    <LockKeyhole size={13} />

                    <span>
                        Secure access. All activities are monitored and logged.
                    </span>

                </div>

            </div>

            {/* Forgot PIN Modal */}
            {showForgot && (

                <div
                    className="login-modal-backdrop"
                    onMouseDown={() => setShowForgot(false)}
                >

                    <div
                        className="login-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="forgot-pin-title"
                        onMouseDown={(e) => e.stopPropagation()}
                    >

                        <button
                            type="button"
                            className="login-modal-close"
                            onClick={() => setShowForgot(false)}
                            aria-label="Close"
                        >
                            <X size={20} />
                        </button>

                        <div className="login-modal-icon">
                            <ShieldCheck size={25} />
                        </div>

                        <h2 id="forgot-pin-title">
                            Forgot PIN?
                        </h2>

                        <p>
                            Please contact your administrator or support
                            team to reset your User ID PIN.
                        </p>

                        <button
                            type="button"
                            className="login-modal-button"
                            onClick={() => setShowForgot(false)}
                        >
                            Close
                        </button>

                    </div>

                </div>

            )}

        </main>
    );
};

export default Login;
