import { FaTelegramPlane } from "react-icons/fa"
import { useChat } from "../hooks/useMessage"
import { useState } from "react"



export function PromptInput()
{

    const [userPrompt, setUserPrompt] = useState('')
    const { handleUserSend, isBotTyping} = useChat()

    const handleClick = async ()=>{
        await handleUserSend(userPrompt.trim())
        setUserPrompt('')
    }

    return <div className="border-2 border-[#96E7E5] p-5 rounded-3xl bg-white w-full h-[150px]">
        <textarea value={userPrompt} onChange={(e)=> setUserPrompt(e.target.value)} name="prompt"  placeholder="Demander à profile ai"  role="textbox" aria-multiline="true" style={{resize: "none"}}  id="" className="w-full p-3 outline-0 border-0 min-h-6 h-auto " />
        <div className="flex items-center justify-between">
            <div className="tools">
                <select name="model outline-0" >
                    <option value="1">
                        Gemini 2.5
                    </option>
                    <option value="1">
                        ChatGPT 3.5
                    </option>
                </select>
            </div>
            <button disabled={isBotTyping} onClick={handleClick} className={`p-2 transition-all ${!isBotTyping ? 'bg-[#DDF4F0]' : 'bg-gray-200'}  cursor-pointer rounded-full`}>
                <FaTelegramPlane size={25} className="text-[#23538F]" />
            </button>
        </div>

    </div>
}