"use client"

import CustomButton from "../forms/CustomButton";

const ConversationDetail = () => {

    return (
        <>
            <div
                className="max-h-[400px] overflow-auto flex flex-col space-y-4"
            >
                <div
                    className={`w-[80%] py-4 px-6 rounded-xl bg-gray-200`}
                >
                    <p className="font-bold text-gray-500">Roshan Shrestha</p>
                    <p>I want to buy property</p>
                </div>

                <div
                    className={`w-[80%] py-4 px-6 rounded-xl bg-blue-200 ml-[20%]`}
                >
                    <p className="font-bold text-gray-500 ">Rahul Gupts</p>
                    <p>Okay</p>
                </div>
            </div>

            <div className="mt-4 py-4 px-6 flex border border-gray-300 space-x-4 rounded-xl">
                <input
                    type="text"
                    placeholder="Type your message..."
                    className="w-full p-2 bg-gray-200 rounded-xl"
                />

                <CustomButton label="Send" className="w-[100px]" onClick={() => console.log("Clicked")} />
            </div>
        </>
    )
}

export default ConversationDetail;