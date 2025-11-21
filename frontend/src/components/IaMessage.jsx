import { HiSparkles } from "react-icons/hi2"

export function IaMessage({message})
{

    return <div className="ia-message w-[95%] mx-auto md-w-full relative p-3 bg-blue-50 rounded-tr-2xl rounded-b-2xl">
            {message.text}

        <span className="absolute top-0 left-0 grid place-items-center lg:size-10 md:size-8 size-6 rounded-full bg-blue-300 -translate-x-[80%] -translate-y-[80%] ">
            <HiSparkles size={15}  className="text-white" />
        </span>
    </div>
}