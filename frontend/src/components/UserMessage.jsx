import { useEffect, useRef, useState } from "react"
import { FaChevronDown } from "react-icons/fa"

export function UserMessage({message})
{
    const [isExtended, setIsExtended] = useState(false)
    const [shouldSeeButton, setShouldSeeButton] = useState(false)
    const boxRef = useRef(null)


    useEffect(()=>{

        if(boxRef && boxRef.current)
        {
            boxRef.current.offsetHeight >= 72 ? setShouldSeeButton(true) : setShouldSeeButton(false)
        }

        const handleResize = ()=>{

            if(boxRef && boxRef.current)
            {
                boxRef.current.offsetHeight >= 72 ? setShouldSeeButton(true) : setShouldSeeButton(false)

                console.log(shouldSeeButton, boxRef.current.offsetHeight)

            }
        }

        window.addEventListener('resize', handleResize)

        return ()=>{
            window.removeEventListener('resize', handleResize)
        }
    }, [])

    return <div ref={boxRef} className={`user-mesage ${!isExtended ? 'line-clamp-2' : ''} ml-auto pt-3 px-3 pb-3 bg-[#F9FAFA] max-w-[300px] flex transition-all h-auto relative rounded-tl-2xl rounded-b-2xl`} >
            <p className={`${!isExtended ? 'line-clamp-2' : ''}`}>
                {message.text}
            </p>
            { shouldSeeButton && <button onClick={()=> setIsExtended(!isExtended)} className="float-right extend-button shrink-0 -mt-2 cursor-pointer top-1 right-2 size-8 transition-all center-content hover:bg-white/90  rounded-full ">
                <FaChevronDown className="text-gray-500" size={15} />
            </button>}
    </div>
}