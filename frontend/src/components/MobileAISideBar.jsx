
import { useEffect, useState } from 'react'
import { FaAngleDoubleRight, FaPlusSquare} from 'react-icons/fa'
import { MdSettings } from "react-icons/md"
import { useMediaQuery } from "react-responsive"


export function MobileAISideBar({ isExpanded, onClose }) {

    const isSmallerScreen = useMediaQuery({ maxWidth: 1110 })

    return (
        <div className={`${isExpanded ? 'w-[300px]' : 'w-[60px]' } ${isSmallerScreen ? 'fixed z-50' : ''} ${!isExpanded && isSmallerScreen ? 'opacity-0 pointer-events-none' : ''} bg-[#ddf4f0] shrink-0 transition-all duration-400 h-[calc(100vh-64px)]`}>
            <div className='flex  h-full flex-col gap-4 pt-4 items-center justify-between'>
                {!isSmallerScreen && <button onClick={onClose} className='w-full relative  h-[35px] cursor-pointer'>
                    <FaAngleDoubleRight className={`left-4 bottom-0  absolute transition-all duration-400  text-[#23538F] text-2xl ${isExpanded ? 'translate-x-[245px] rotate-180 -translate-y-[80%] delay-200' : "hover:translate-x-2" }`} />
                </button>}

                <button onClick={()=> console.log('Bonjour tout le monde !')} className={`mt-4 flex cursor-pointer flex-row transition-all hover:bg-white/70 rounded-xl h-10 relative w-[90%] items-center `}>
                    <FaPlusSquare className='duration-400 ms-4  text-[#23538F] text-xl' size={20} />
                    <span className={`text-[#23538F] absolute left-12 min-w-max pointer-events-none transition-all duration-400 ${isExpanded ? 'opacity-100' : 'opacity-0'} `}>Nouvelle discussion</span>
                </button>

                <button className={`mb-4 mt-auto flex-row cursor-pointer transition-all hover:bg-white/70 rounded-xl h-10 relative w-[90%] items-center `} >
                    <MdSettings className='duration-400 ms-4  text-[#23538F] text-xl' size={25} />
                    <span className={`text-[#23538F] absolute left-12 top-[50%] -translate-y-[50%] min-w-max transition-all duration-400 ${isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'} `}> Paramètres</span>
                </button>
            </div>
        </div>
    )
}



// Hook personnalisé pour gérer l'état du menu mobile
export function useMobileAIMenu() {
    const [isExpanded, setIsExpanded] = useState(false)

    const isSmallerScreen = useMediaQuery({ maxWidth: 1110 })

    const ajustExpand = ()=>{
        if(isSmallerScreen)
            setIsExpanded(false)
    }
    useEffect(()=>{
        ajustExpand()
    }, [isSmallerScreen])

    const openMenu = () => setIsExpanded(true)
    const closeMenu = () => setIsExpanded(false)
    const toggleMenu = () => setIsExpanded(prev => !prev)

    return { isExpanded, openMenu, closeMenu, toggleMenu }
}
