import { createSlice } from "@reduxjs/toolkit";

interface SignupModalStore {
    isOpen: boolean
}

const initialState: SignupModalStore = {
    isOpen: false
}

const SignupModalSlice = createSlice({

    name: "SignupModal",
    initialState,

    reducers: {
        open: (state) => {
            state.isOpen = true
        },
        close: (state) => {
            state.isOpen = false
        }
    }
})

export const { open, close } = SignupModalSlice.actions
export default SignupModalSlice.reducer