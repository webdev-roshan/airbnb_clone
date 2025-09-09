"use client"

import { useSingupModel } from "@/app/hooks/useSignupModal"
import { useState } from "react"
import Modal from "./Modal"
import CustomButton from "../forms/CustomButton"


const SignupModal = () => {
    const { isOpen, closeSignupModal } = useSingupModel()

    const content = (
        <>
            <form className="space-y-4">
                <input placeholder="Your e-mail address" type="email" className="w-full h-[54px] border border-gray-300 px-4 rounded-xl" />
                <input placeholder="Your password" type="password" className="w-full h-[54px] border border-gray-300 px-4 rounded-xl" />
                <input placeholder="Repeat password" type="password" className="w-full h-[54px] border border-gray-300 px-4 rounded-xl" />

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
            close={closeSignupModal}
            label="Sign Up"
            content={content}
        ></Modal>
    )
}

export default SignupModal