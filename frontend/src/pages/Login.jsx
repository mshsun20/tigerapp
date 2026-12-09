import React from "react";
import { ShieldCheck, LoaderCircle, RefreshCw } from "lucide-react";
import axiosInstance from "../config/axiosInstance";
import loginWall from "../assets/images/login-wall.png";
import companyLogo from "../assets/logos/company-logo.png";

const Login = () => {
    const [redirecting, setRedirecting] = React.useState(false);
    const [error, setError] = React.useState("");

    const redirectStarted = React.useRef(false);

    const startSSOLogin = React.useCallback(() => {
        if (redirectStarted.current) return;

        redirectStarted.current = true;
        setRedirecting(true);
        setError("");

        const apiBaseUrl = axiosInstance.defaults.baseURL || "/api";
        const normalizedBaseUrl = apiBaseUrl.replace(/\/+$/, "");
        const loginUrl = `${normalizedBaseUrl}/auth/login`;

        try {
            window.location.assign(loginUrl);
        } catch (err) {
            redirectStarted.current = false;
            setRedirecting(false);
            setError(err?.message || "Unable to start Single Sign-On.");
        }
    }, []);

    React.useEffect(() => {
        startSSOLogin();
    }, [startSSOLogin]);

    return (
        <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-8">
            {/* Background */}
            <div className="pointer-events-none fixed inset-0 -z-10">
                <img
                    src={loginWall}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-slate-950/65" />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950/30 via-transparent to-slate-950/80" />
            </div>

            {/* Login card */}
            <section className="
                w-full max-w-md
                rounded-2xl border border-white/20
                bg-white/95 p-7
                text-center shadow-2xl
                backdrop-blur-xl sm:p-9
            ">
                {/* Logo */}
                <div className="
                    flex flex-col items-center
                ">
                    <img
                        src={companyLogo}
                        alt="SEL Tiger"
                        className="
                            h-auto w-32 object-contain
                        "
                    />

                    <p className="
                        mt-2 text-[11px] font-bold
                        tracking-[0.22em]
                        text-slate-600
                    ">
                        DIGITAL TIGER APP
                    </p>
                </div>

                {/* Icon */}
                <div className="
                    mx-auto mt-8 flex size-14
                    items-center justify-center
                    rounded-2xl bg-amber-100
                    text-amber-700
                ">
                    <ShieldCheck size={28} />
                </div>

                <h1 className="
                    mt-5 text-2xl font-bold
                    tracking-tight text-slate-900
                ">
                    Secure Sign-In
                </h1>

                <p className="
                    mx-auto mt-2 max-w-sm
                    text-sm leading-relaxed
                    text-slate-600
                ">
                    You are being redirected to
                    Shyam Group Single Sign-On
                    to securely access Tiger-App.
                </p>

                {/* Redirect status */}
                <div className="
                    mt-7 flex items-center
                    justify-center gap-2
                    text-sm font-semibold
                    text-amber-700
                ">
                    {redirecting ? (
                        <>
                            <LoaderCircle
                                size={18}
                                className="animate-spin"
                            />
                            <span>Redirecting to secure login...</span>
                        </>
                    ) : (
                        <span>Ready to sign in</span>
                    )}
                </div>

                {/* Error */}
                {error && (
                    <div
                        role="alert"
                        className="
                            mt-5 rounded-lg
                            border border-red-200
                            bg-red-50 px-3 py-2
                            text-sm text-red-700
                        "
                    >
                        {error}
                    </div>
                )}

                {/* Manual retry */}
                <button
                    type="button"
                    onClick={() => {
                        redirectStarted.current = false;
                        startSSOLogin();
                    }}
                    className="
                        mt-7 flex h-11 w-full
                        items-center justify-center
                        gap-2 rounded-lg
                        bg-amber-600 px-4
                        text-sm font-bold text-white
                        shadow-md shadow-amber-600/20
                        transition hover:bg-amber-700
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-amber-500
                        focus-visible:ring-offset-2
                    "
                >
                    <RefreshCw size={16} />
                    Continue to Sign In
                </button>

                <div className="
                    mt-6 flex items-center
                    justify-center gap-1.5
                    text-[11px] font-medium
                    text-slate-500
                ">
                    <ShieldCheck size={14} />
                    Authorized Users Only
                </div>

                <p className="
                    mt-2 text-[10px] text-slate-400
                ">
                    © {new Date().getFullYear()} SEL Tiger.
                    All rights reserved.
                </p>
            </section>
        </main>
    );
};

export default Login;
