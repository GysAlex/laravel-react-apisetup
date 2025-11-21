
import { useState } from "react";
import { HiSparkles } from "react-icons/hi2";
import { UserMessage } from "./UserMessage";
import { IaMessage } from "./IaMessage";
import { useChat } from "../hooks/useMessage";
import ThreeDots from "react-loading-icons/dist/esm/components/three-dots";


export function ChatboxWindow()
{

    const {messages, isBotTyping } = useChat()

    return (
        <div className="w-full flex items-stretch flex-col gap-8 min-h-max">
            {messages.map((message, index)=>{
                return message.sender == "user" ? <UserMessage key={message.id} message={message} /> : <IaMessage key={message.id} message={message} />
            })}
            {isBotTyping && (
                <div className="ia-typing-indicator w-[95%] mx-auto md-w-full relative p-3 bg-blue-50 rounded-tr-2xl rounded-b-2xl">
                    <ThreeDots width="30px" className="text-xs" fill="#3b82f6" /> 

                    <span className="absolute top-0 left-0 grid place-items-center lg:size-10 md:size-8 size-6 rounded-full bg-blue-300 -translate-x-[80%] -translate-y-[80%] ">
                        <HiSparkles size={15} className="text-white" />
                    </span>
                </div>
            )}

        </div>
    )
}