import { configureStore } from "@reduxjs/toolkit"
import loginModalReducer from "@/app/features/modals/LoginModalSlice"
import signupModalReducer from "@/app/features/modals/SignupModalSlice"

export const store = configureStore({
    reducer: {
        loginModal: loginModalReducer,
        signupModal: signupModalReducer,
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
