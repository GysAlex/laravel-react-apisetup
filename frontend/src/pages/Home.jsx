import { useLocation } from "react-router-dom";
import { LogoutHeader } from "../components/Header";
import { useEffect } from "react";
import { waitAndResolve } from "../utils/waitAndResolve";

export function Home()
{

    const location = useLocation()
    useEffect(()=>{

        const waitAndNotify = async () =>{

            await waitAndResolve(1000)
            const params = new URLSearchParams(location.search)
            const errorMessageValue = params.get('error');
             
            if(errorMessageValue)
            {
                toast.error(errorMessageValue, {
                    description: "Erreur de connexion avec le provider veillez réessayer plutard"
                })
                window.history.replaceState(null, '', location.pathname);
            }
        }

        waitAndNotify()

    }, [location])


    return (
        <LogoutHeader />

    )
}
