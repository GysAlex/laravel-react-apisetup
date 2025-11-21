import { useEffect, useRef } from "react"
import { Header } from "../components/Header"
import { useLocation } from "react-router-dom"
import { toast } from "sonner"
import { waitAndResolve } from "../utils/waitAndResolve"
import { MobileAISideBar, useMobileAIMenu } from "../components/MobileAISideBar"
import { PromptInput } from "../components/PromptInput"
import { useAuth } from "../hooks/useAuth"
import { ChatboxWindow } from "../components/ChatboxWindow"
import { useChat } from "../hooks/useMessage"

export function Dashboard()
{

    const { user } = useAuth()

    const { messagesEndRef } = useChat()

    const { isExpanded, toggleMenu } = useMobileAIMenu()   
    const location = useLocation()
	
    useEffect(()=>{

        const waitAndNotify = async () =>{

            await waitAndResolve(1000)
            const params = new URLSearchParams(location.search)
            const successMessageValue = params.get('success');
             
            if(successMessageValue)
            {
                toast.info(successMessageValue, {
                    description: "Connexion réussi, bienvenu"
                })
                window.history.replaceState(null, '', location.pathname);
            }
        }

        waitAndNotify()

    }, [location])

    return <div className="">

        <Header toggleMenu={toggleMenu} />

        <div className="flex ">
            <MobileAISideBar  isExpanded={isExpanded} onClose={toggleMenu}  />

            <div className="h-[calc(100vh-80px)] w-full overflow-y-auto auto px-5 center-content relative">
                <div className="max-w-[800px] mx-auto w-full mt-20 h-[80%] ">
                    <div className="max-w-[800px] mx-auto pb-[220px]">
                        <div className="my-2 mx-auto absolute left-[50%] top-[30%] translate-x-[-50%] translate-y-[-50%] text-center">
                            <span className="text-4xl">Bonjour</span><span className="text-4xl text-gradient"> {user.name}</span>
                        </div>
                        <ChatboxWindow />
                        <div ref={messagesEndRef} />
                    </div>
                </div>
                <div className="max-w-[862px] mx-auto px-5 w-full pb-8 fixed bottom-0 " style={{boxShadow: "5px 10px 10px rgb(255, 255, 255)"}}>
                    <PromptInput />
                </div>
            </div>
        </div>

        
    </div>
}