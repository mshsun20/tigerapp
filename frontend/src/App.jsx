import React from "react";
import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import Router from "./routes/Router";
import Loader from "./components/Loader";
import Snackbar from "./components/Snackbar";
import { checkAuth } from "./redux/slices/authSlice";
import CustomFavIcon from "./assets/favicon1.ico";

const App = () => {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);

  /*
  =====================================================
  INITIAL SESSION VALIDATION
  =====================================================
  */
  React.useEffect(() => {
    let link = document.querySelector("link[rel~='icon']");

    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }

    link.href = CustomFavIcon;
  }, []);

  React.useEffect(() => {
    if (status === "idle") {
      dispatch(checkAuth());
    }
  }, [dispatch, status]);

  /*
  =====================================================
  LOADING
  =====================================================
  */
  if (status === "idle" || status === "checking") return <Loader />;

  /*
  =====================================================
  SESSION CHECK ERROR
  =====================================================
  */

  if (status === "error") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
        <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-lg">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-red-100 text-red-600">
            <span className="text-xl font-bold">
              !
            </span>
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            Unable to verify session
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {error || "Something went wrong while connecting to Tiger-App."}
          </p>
          <button
            type="button"
            onClick={() => dispatch(checkAuth())}
            className="mt-6 h-11 w-full rounded-lg bg-amber-600 px-4 text-sm font-semibold text-white transition hover:bg-amber-700"
          >
            Retry
          </button>
        </section>
      </main>
    );
  }

  /*
  =====================================================
  APPLICATION
  =====================================================
  */

  return (
    <>
      <Router />
      <Snackbar />
    </>
  );
};

export default App;
