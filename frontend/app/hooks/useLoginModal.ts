import { useAppDispatch, useAppSelector } from "./reduxHooks"
import { open, close } from "@/app/features/modals/LoginModalSlice"

export const useLoginModal = () => {
    const dispatch = useAppDispatch()
    const isOpen = useAppSelector((state) => state.loginModal.isOpen)

    const openModal = () => dispatch(open())
    const closeModal = () => dispatch(close())

    return {
        isOpen,
        openModal,
        closeModal,
    }
}
