
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../config/axiosInstance";

/*
=========================================================
INITIAL STATE
=========================================================
*/

const initialState = {
    user: null,
    isAuthenticated: false,

    // idle | checking | authenticated |
    // unauthenticated | error
    status: "idle",

    logoutLoading: false,
    error: null,
};

/*
=========================================================
CHECK EXISTING BROWSER SESSION
GET /api/auth/session
=========================================================
*/

export const checkAuth = createAsyncThunk(
    "auth/checkAuth",

    async (_, thunkAPI) => {
        try {
            const response = await axiosInstance.get("/auth/session");

            return response.data;

        } catch (error) {
            const status = error.response?.status;

            // A 401 means there is no valid session.
            // It is not a server/network failure.
            if (status === 401) {
                return {
                    success: true,
                    authenticated: false,
                    user: null,
                };
            }

            return thunkAPI.rejectWithValue({
                message:
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to verify your session.",

                status: status || null,
            });
        }
    },

    {
        // Prevent duplicate requests, including the
        // React StrictMode development effect cycle.
        condition: (_, { getState }) => {
            const status = getState().auth.status;

            return status === "idle" || status === "error";
        },
    }
);

/*
=========================================================
LOGOUT
POST /api/auth/logout
=========================================================
*/

export const logout = createAsyncThunk(
    "auth/logout",

    async (_, thunkAPI) => {
        try {
            const response = await axiosInstance.post("/auth/logout");

            const data = response.data;

            if (!data?.success || !data?.logoutUrl) {
                throw new Error(
                    data?.message || "Unable to complete logout."
                );
            }

            // Backend has already invalidated the
            // application session and cleared cookies.
            // Continue to Keycloak's logout endpoint.
            window.location.assign(data.logoutUrl);

            return data;

        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                "Logout failed."
            );
        }
    }
);

/*
=========================================================
AUTH SLICE
=========================================================
*/

const authSlice = createSlice({
    name: "auth",

    initialState,

    reducers: {
        clearAuthState(state) {
            state.user = null;
            state.isAuthenticated = false;
            state.status = "unauthenticated";
            state.logoutLoading = false;
            state.error = null;
        },

        resetAuthError(state) {
            state.error = null;
        },
    },

    extraReducers: (builder) => {

        /*
        ---------------------------------------------
        SESSION CHECK
        ---------------------------------------------
        */

        builder
            .addCase(checkAuth.pending, (state) => {
                state.status = "checking";
                state.error = null;
            })

            .addCase(checkAuth.fulfilled, (state, action) => {
                const authenticated =
                    action.payload?.authenticated === true &&
                    Boolean(action.payload?.user);

                state.isAuthenticated = authenticated;

                state.user = authenticated
                    ? action.payload.user
                    : null;

                state.status = authenticated
                    ? "authenticated"
                    : "unauthenticated";

                state.error = null;
            })

            .addCase(checkAuth.rejected, (state, action) => {
                state.user = null;
                state.isAuthenticated = false;
                state.status = "error";

                state.error =
                    action.payload?.message ||
                    action.error?.message ||
                    "Unable to verify your session.";
            });

        /*
        ---------------------------------------------
        LOGOUT
        ---------------------------------------------
        */

        builder
            .addCase(logout.pending, (state) => {
                state.logoutLoading = true;
                state.error = null;
            })

            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                state.isAuthenticated = false;
                state.status = "unauthenticated";
                state.logoutLoading = false;
                state.error = null;
            })

            .addCase(logout.rejected, (state, action) => {
                state.logoutLoading = false;

                // Do not falsely mark the user as logged out
                // when the backend logout request fails.
                state.error =
                    action.payload || "Logout failed.";
            });
    },
});

export const {
    clearAuthState,
    resetAuthError,
} = authSlice.actions;

export default authSlice.reducer;
