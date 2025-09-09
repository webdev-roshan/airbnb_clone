import { useAppDispatch, useAppSelector } from "./reduxHooks";
import { open, close } from "@/app/features/modals/SignupModalSlice";

export const useSingupModel = () => {

    const dispatch = useAppDispatch()
    const isOpen = useAppSelector((state) => state.signupModal.isOpen)

    const openSignupModal = () => dispatch(open());
    const closeSignupModal = () => dispatch(close());

    return {
        isOpen,
        openSignupModal,
        closeSignupModal,
    }
}