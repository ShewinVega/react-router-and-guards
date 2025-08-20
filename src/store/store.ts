import { configureStore } from "@reduxjs/toolkit";

import userSliceReducer from "./states/user";
import type { UserInfo } from "../models";

export interface AppStore {
    user: UserInfo;
}


const store = configureStore<AppStore>({
    reducer: {
        user: userSliceReducer
    }
});

export default store;

// Infer these types from the store itself
export type AppDispatch = typeof store.dispatch;