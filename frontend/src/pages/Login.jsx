
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
    Eye,
    EyeOff,
    ShieldCheck,
    LockKeyhole,
    X,
} from "lucide-react";

import { login } from "../redux/slices/authSlice";
import loginWall from "../assets/images/login-wall.png";
import companyLogo from "../assets/logos/company-logo.png";

const REMEMBERED_USER_KEY = "seltiger_remembered_user";

const Login = ({ onSSOLogin, showSnackbar = () => {} }) => {
    const dispatch = useDispatch();

    const [userId, setUserId] = useState("");
    const [pin, setPin] = useState("");
    const [showPin, setShowPin] = useState(false);
    const [rememberUser, setRememberUser] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [forgotPinOpen, setForgotPinOpen] = useState(false);

    const ssoLoginUrl = import.meta.env.VITE_SSO_LOGIN_URL;

    useEffect(() => {
        const rememberedUser = localStorage.getItem(REMEMBERED_USER_KEY);

        if (rememberedUser) {
            setUserId(rememberedUser);
            setRememberUser(true);
        }
    }, []);

    useEffect(() => {
        if (!forgotPinOpen) return undefined;

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setForgotPinOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, [forgotPinOpen]);

    const handlePinChange = (event) => {
        const value = event.target.value.replace(/\D/g, "").slice(0, 4);
        setPin(value);
        if (error) setError("");
    };

    const handleUserIdChange = (event) => {
        setUserId(event.target.value);
        if (error) setError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        const trimmedUserId = userId.trim();

        if (!trimmedUserId) {
            setError("Please enter your User ID.");
            return;
        }

        if (!/^\d{4}$/.test(pin)) {
            setError("Please enter your 4-digit PIN.");
            return;
        }

        setLoading(true);

        try {
            await dispatch(
                login({ userId: trimmedUserId, pin })
            ).unwrap();

            if (rememberUser) {
                localStorage.setItem(REMEMBERED_USER_KEY, trimmedUserId);
            } else {
                localStorage.removeItem(REMEMBERED_USER_KEY);
            }

            showSnackbar("Login successful.", "success");
        } catch (err) {
            const message =
                typeof err === "string"
                    ? err
                    : err?.message ||
                      "Unable to sign in. Please check your credentials.";

            setError(message);
            showSnackbar(message, "error");
        } finally {
            setLoading(false);
        }
    };

    const handleSSOLogin = () => {
        if (onSSOLogin) {
            onSSOLogin();
            return;
        }

        if (ssoLoginUrl) {
            window.location.assign(ssoLoginUrl);
            return;
        }

        showSnackbar("Single Sign-On is not configured.", "error");
    };

    return (
        <main
            className="
                relative isolate
                flex
                h-screen h-[100dvh]
                min-h-0
                w-full
                flex-col
                items-center
                overflow-x-hidden
                overflow-y-auto
                overscroll-y-contain
                bg-slate-950
                px-3 py-3
                sm:px-5 sm:py-4
                lg:px-6
            "
        >
            {/* Background */}
            <div className="pointer-events-none fixed inset-0 -z-10">
                <img
                    src={loginWall}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-slate-950/55" />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950/40 via-transparent to-slate-950/75" />
            </div>

            {/* Main content */}
            <div
                className="
                    mx-auto my-auto
                    flex
                    h-auto
                    min-h-[calc(100dvh-1.5rem)]
                    w-full
                    max-w-[440px]
                    shrink-0
                    flex-col
                    items-center
                    justify-center
                    gap-2
                    py-1
                    sm:min-h-[calc(100dvh-2rem)]
                    sm:gap-3
                    sm:py-1
                    max-[700px]:gap-2
                    max-[700px]:py-1
                "
            >
                {/* Brand */}
                <div className="flex w-full shrink-0 flex-col items-center text-center">
                    <img
                        src={companyLogo}
                        alt="Company Logo"
                        className="
                            h-auto
                            w-30
                            object-contain
                        "
                    />

                    <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-white/85 sm:text-xs">
                        DIGITAL TIGER APP
                    </p>
                </div>

                {/* Login card */}
                <section
                    className="
                        w-full min-w-0 shrink-0
                        rounded-2xl
                        border border-white/30
                        bg-white/95
                        p-[clamp(15px,2.2vh,22px)]
                        shadow-2xl shadow-black/30
                        backdrop-blur-xl
                    "
                >
                    {/* Header */}
                    <div className="mb-4 text-center">
                        <div className="mx-auto mb-2 flex size-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                            <LockKeyhole size={20} strokeWidth={2} />
                        </div>

                        <h1 className="text-xl font-bold tracking-tight text-slate-900">
                            Welcome Back
                        </h1>

                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                            Sign in to access your applications
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="w-full min-w-0 space-y-3">
                        {/* User ID */}
                        <div className="min-w-0">
                            <label
                                htmlFor="userId"
                                className="mb-1 block text-xs font-semibold text-slate-700"
                            >
                                User ID
                            </label>

                            <input
                                id="userId"
                                name="userId"
                                type="text"
                                autoComplete="username"
                                value={userId}
                                onChange={handleUserIdChange}
                                placeholder="Enter your User ID"
                                required
                                className="
                                    block h-10 w-full min-w-0
                                    rounded-lg border border-slate-300
                                    bg-white px-3
                                    text-sm text-slate-900
                                    outline-none transition
                                    placeholder:text-slate-400
                                    hover:border-slate-400
                                    focus:border-amber-500
                                    focus:ring-2 focus:ring-amber-500/20
                                "
                            />
                        </div>

                        {/* PIN */}
                        <div className="min-w-0">
                            <label
                                htmlFor="pin"
                                className="mb-1 block text-xs font-semibold text-slate-700"
                            >
                                4-Digit PIN
                            </label>

                            <div className="relative min-w-0">
                                <input
                                    id="pin"
                                    name="pin"
                                    type={showPin ? "text" : "password"}
                                    inputMode="numeric"
                                    autoComplete="current-password"
                                    value={pin}
                                    onChange={handlePinChange}
                                    placeholder="Enter your 4-digit PIN"
                                    maxLength={4}
                                    required
                                    className="
                                        block h-10 w-full min-w-0
                                        rounded-lg border border-slate-300
                                        bg-white px-3 pr-11
                                        text-sm tracking-[0.25em] text-slate-900
                                        outline-none transition
                                        placeholder:tracking-normal
                                        placeholder:text-slate-400
                                        hover:border-slate-400
                                        focus:border-amber-500
                                        focus:ring-2 focus:ring-amber-500/20
                                    "
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPin((value) => !value)}
                                    aria-label={showPin ? "Hide PIN" : "Show PIN"}
                                    className="
                                        absolute inset-y-0 right-0
                                        flex w-10 items-center justify-center
                                        rounded-r-lg text-slate-500
                                        transition hover:text-slate-800
                                        focus-visible:outline-none
                                        focus-visible:ring-2
                                        focus-visible:ring-inset
                                        focus-visible:ring-amber-500
                                    "
                                >
                                    {showPin ? (
                                        <EyeOff size={17} />
                                    ) : (
                                        <Eye size={17} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember / Forgot PIN */}
                        <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
                            <label className="inline-flex min-w-0 cursor-pointer items-center gap-2 text-slate-600">
                                <input
                                    type="checkbox"
                                    checked={rememberUser}
                                    onChange={(event) =>
                                        setRememberUser(event.target.checked)
                                    }
                                    className="size-3.5 shrink-0 rounded border-slate-300 accent-amber-600 focus:ring-amber-500"
                                />
                                <span>Remember User ID</span>
                            </label>

                            <button
                                type="button"
                                onClick={() => setForgotPinOpen(true)}
                                className="shrink-0 font-semibold text-amber-700 hover:text-amber-800 hover:underline"
                            >
                                Forgot PIN?
                            </button>
                        </div>

                        {/* Error */}
                        {error && (
                            <div
                                role="alert"
                                aria-live="polite"
                                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs leading-relaxed text-red-700"
                            >
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="
                                flex h-10 w-full items-center justify-center
                                rounded-lg bg-amber-600 px-4
                                text-sm font-bold text-white
                                shadow-md shadow-amber-600/20
                                transition hover:bg-amber-700
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-amber-500
                                focus-visible:ring-offset-2
                                disabled:cursor-not-allowed
                                disabled:opacity-60
                            "
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>

                        {/* Divider */}
                        <div className="relative flex items-center py-0.5">
                            <div className="h-px flex-1 bg-slate-200" />
                            <span className="px-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400">
                                Or continue with
                            </span>
                            <div className="h-px flex-1 bg-slate-200" />
                        </div>

                        {/* SSO */}
                        <button
                            type="button"
                            onClick={handleSSOLogin}
                            className="
                                flex h-10 w-full items-center justify-center gap-2
                                rounded-lg border border-slate-300
                                bg-white px-3
                                text-sm font-semibold text-slate-700
                                transition hover:border-amber-500 hover:bg-amber-50
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-amber-500
                                focus-visible:ring-offset-2
                            "
                        >
                            <ShieldCheck
                                size={17}
                                className="shrink-0 text-amber-700"
                            />
                            <span className="truncate">
                                Sign in with Single Sign-On
                            </span>
                        </button>
                    </form>
                </section>

                {/* Security footer */}
                <div className="w-full shrink-0 px-2 pt-1 text-center">
                    <div className="flex items-center justify-center gap-1.5 text-[10px] font-medium text-white/85">
                        <ShieldCheck size={13} className="shrink-0" />
                        <span>Secure Access • Authorized Users Only</span>
                    </div>

                    <p className="mt-0.5 text-[10px] text-white/65">
                        © {new Date().getFullYear()} SEL Tiger. All rights reserved.
                    </p>
                </div>
            </div>

            {/* Forgot PIN modal */}
            {forgotPinOpen && (
                <div
                    className="
                        fixed inset-0 z-50
                        grid place-items-center
                        overflow-y-auto
                        bg-slate-950/70
                        p-3 backdrop-blur-sm
                        sm:p-5
                    "
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setForgotPinOpen(false);
                        }
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="forgot-pin-title"
                        className="
                            relative my-auto
                            w-full max-w-md
                            rounded-2xl bg-white
                            p-5 shadow-2xl
                        "
                    >
                        <button
                            type="button"
                            onClick={() => setForgotPinOpen(false)}
                            aria-label="Close dialog"
                            className="
                                absolute right-3 top-3
                                flex size-9 items-center justify-center
                                rounded-full text-slate-500
                                transition hover:bg-slate-100
                                hover:text-slate-800
                            "
                        >
                            <X size={19} />
                        </button>

                        <div className="pr-8">
                            <h2
                                id="forgot-pin-title"
                                className="text-lg font-bold text-slate-900"
                            >
                                Forgot your PIN?
                            </h2>

                            <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                Please contact your system administrator to reset
                                your login PIN.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setForgotPinOpen(false)}
                            className="
                                mt-5 h-10 w-full rounded-lg
                                bg-amber-600 px-4
                                text-sm font-semibold text-white
                                transition hover:bg-amber-700
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-amber-500
                                focus-visible:ring-offset-2
                            "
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
