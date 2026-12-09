import { combineReducers, configureStore } from "@reduxjs/toolkit";
import storageImport from "redux-persist/lib/storage";
const storage = storageImport.default ?? storageImport;
import {
    persistStore,
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from "redux-persist";
import snackbarReducer from "./slices/snackbarSlice";
import authReducer from "./slices/authSlice";

/*
=========================================================
REDUX PERSIST CONFIGURATION
=========================================================
*/
// Only snackbar state is persisted.
// Authentication must always be verified
// against the backend session.
const persistConfig = {
    key: "root",
    storage,
    whitelist: [
        "snackbar",
    ],
};

/*
=========================================================
ROOT REDUCER
=========================================================
*/
const rootReducer = combineReducers({
    auth: authReducer,
    snackbar: snackbarReducer,
});

/*
=========================================================
PERSISTED REDUCER
=========================================================
*/
const persistedReducer = persistReducer(persistConfig, rootReducer);

/*
=========================================================
STORE
=========================================================
*/
const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [
                    FLUSH,
                    REHYDRATE,
                    PAUSE,
                    PERSIST,
                    PURGE,
                    REGISTER,
                ],
            },
        }),
});

/*
=========================================================
PERSISTOR
=========================================================
*/
export const persistor = persistStore(store);

export default store;
