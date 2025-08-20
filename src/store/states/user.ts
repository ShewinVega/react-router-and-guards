import { createSlice } from "@reduxjs/toolkit";

import { clearLocalStorage, persistLocalStorage } from "../../utilities";
import type { UserInfo } from "../../models";

export const emptyUserState: UserInfo = {
    id: 0,
    name: '',
    email: ''
}

export const UserKey = 'user';

export const userSlice = createSlice({
    name: 'user',
    initialState: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') as string) : emptyUserState,
    reducers: {
        createUser: (_, action) => {
            persistLocalStorage<UserInfo>(UserKey,action.payload);
            return action.payload;
        },
        updateUser: (state, action) => {
            const stateUpdated: UserInfo = {...state, ...action.payload};
            persistLocalStorage(UserKey,stateUpdated);
            return stateUpdated;
        },
        resetUser: () => {
            clearLocalStorage(UserKey);
            return emptyUserState;
        }
    }
});

export const { createUser, updateUser, resetUser } = userSlice.actions;

export default userSlice.reducer;