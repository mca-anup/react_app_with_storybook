import { configureStore } from "@reduxjs/toolkit";
import productsReducer from '../../src/components/productsSlice' // adjust path if slice is elsewhere

export const store = configureStore({
    reducer: {
        products: productsReducer,
    },
});

// Types for TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
