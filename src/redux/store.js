import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // localStorage
import { combineReducers } from "redux";

import hardwareReducer from "./hardwareSlice";
import softwareReducer from "./softwareSlice";
import accessoriesReducer from "./accessoriesSlice";

// 🔁 Combine reducers
const rootReducer = combineReducers({
  hardware: hardwareReducer,
  software: softwareReducer,
  accessories: accessoriesReducer,
});

// ❌ Don't persist accessories (fixes stale UI)
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["accessories"], // ✅ accessories removed
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// 🧠 Create store
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
export default store;
