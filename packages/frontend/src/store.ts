import { configureStore } from "@reduxjs/toolkit";
import { colorsApi } from "./services/colors/colorsApi";

export const store = configureStore({
  reducer: {
    [colorsApi.reducerPath]: colorsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(colorsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
