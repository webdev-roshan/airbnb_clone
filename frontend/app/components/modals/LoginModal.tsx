"use client"

import { useLoginModal } from "@/app/hooks/useLoginModal"
import { useState } from "react"
import Modal from "./Modal"
import CustomButton from "../forms/CustomButton"


const LoginModal = () => {
    const { isOpen, closeModal } = useLoginModal()

    const content = (
        <>
            <form className="space-y-4">
                <input placeholder="Your e-mail address" type="email" className="w-full h-[54px] border border-gray-300 px-4 rounded-xl" />
                <input placeholder="Your password" type="password" className="w-full h-[54px] border border-gray-300 px-4 rounded-xl" />

                {/* <div className="p-5 bg-airbnb text-white rounded-xl opacity-80">
                    The error message
                </div> */}

                <CustomButton label="Submmit" onClick={() => {
                    console.log("clicked")
                }}></CustomButton>
            </form>
        </>

    )

    return (
        <Modal
            isOpen={isOpen}
            close={closeModal}
            label="Log in"
            content={content}
        ></Modal>
    )
}

export default LoginModal