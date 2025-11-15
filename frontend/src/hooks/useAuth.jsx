import { createContext, useContext, useEffect, useState} from "react"
import axios from "axios"
import { toast } from "sonner"
import { formatImageUrl } from "../utils/imageUtils"

axios.defaults.baseURL = 'http://localhost:8000'


const authContext = createContext()


export function AuthContextProvider({children})
{
    const [user, setUser] = useState(null)

    const [role, setRole] = useState([])

    const [state, setUserState] = useState(undefined)

    const [loading, setLoading] = useState(false)

    const [otpFlowState, setOtpFlowState] = useState({
        isActive: false, 
        userId: null, 
        email: null, 
        message: null
    });

    const [authLoadings, setAuthLoadings] = useState({
        isSendingCode: false,
        isConfirmingCode: false,
        isResendingCode: false,
    });

    const setSpecificLoading = (key, value) => {
        setAuthLoadings(prev => ({ ...prev, [key]: value }));
    };


    const checkAuth = async () => {
    try {
        await axios.get('/sanctum/csrf-cookie');
        const response = await axios.get('/api/user');
        console.log(response)

        if (response.status === 200) {
            
            const userData = {
                ...response.data,
                profile_image: formatImageUrl(response.data.profile_image, response.data.name)
            }
            setUser(userData);
            //setRole(response.data.roles.map((el) => el.name))
            //console.log(role)
            setUserState(true);
        } else {
            setUserState(false);
            setUser(null);
        }
    } catch (error) {
        setUserState(false);
        setUser(null);
        console.log("Vous n'êtes pas connecté", error)

    } finally {
        setLoading(false)
    }
};

    useEffect(()=>{

        checkAuth()  
        
    }, [state])

    console.log(user)

    const logout = async () => {
        const logoutPromise = new Promise(async (resolve, reject) => {
            try {
                await axios.post("/api/logout"); // Appel à l'endpoint de déconnexion

                setUser(null);
                
                setRole([]);
                
                setUserState(false);
                

                resolve('Déconnexion réussie !'); // Résout la promesse en cas de succès
            } catch (error) {
                console.error("Erreur détaillée lors de la déconnexion :", error);
                // Gérer les messages d'erreur spécifiques de l'API si disponibles
                const errorMessage = error.response?.data?.message || "Une erreur est survenue lors de la déconnexion.";
                reject(errorMessage); // Rejette la promesse en cas d'erreur
            }
        });

        // Utilisation de toast.promise pour afficher les notifications de manière élégante
        toast.promise(logoutPromise, {
            loading: 'Déconnexion en cours...', // Message affiché pendant l'opération
            success: (message) => message,     // Message affiché en cas de succès (vient de la résolution de la promesse)
            error: (error) => error,           // Message affiché en cas d'erreur (vient du rejet de la promesse)
        });

        try {
            await logoutPromise

        } catch (error) {
            // L'erreur est déjà gérée par toast.promise, pas besoin de la gérer ici sauf si vous voulez un traitement additionnel.
        }
    };


    const sendAuthCode = async (email) => {
        setSpecificLoading('isSendingCode', true);
        try {
            const response = await axios.post('/api/auth/passwordless/send-code', { email });
            
            const { user, message } = response.data;
            
            // Met à jour l'état pour passer à l'étape de confirmation
            setOtpFlowState({
                isActive: true, 
                userId: user.id, // Utilise l'ID de l'objet user
                email: user.email, // Utilise l'EMAIL de l'objet user
                message: 'Code envoyé !'
            });

            toast.success(message);
            return { success: true, user_id: user.id };

        } catch (error) {
            setLoading(false);
            setOtpFlowState({ isActive: false, userId: null, email: null, message: null }); 

            // Gestion des erreurs de validation 422
            if (error.response && error.response.status === 422) {
                const errorMessages = error.response.data.errors;
                const firstError = Object.values(errorMessages)[0][0];
                toast.error(firstError);
                return { success: false, errors: errorMessages };
            }

            toast.error("Échec de l'envoi du code. Veuillez réessayer.");
            throw error;

        } finally {
            setSpecificLoading('isSendingCode', false);
        }
    }


    const confirmAuthCode = async (code, userId) => {
        setSpecificLoading('isConfirmingCode', true);
        try {
            const idToUse = userId || otpFlowState.userId;

            if (!idToUse) {
                toast.error("Erreur : ID utilisateur manquant pour la confirmation.");
                return { success: false };
            }
            
            const response = await axios.post('/api/auth/passwordless/confirm-code', {
                user_id: idToUse,
                code: code
            });
            
            // Connexion réussie, Sanctum a mis à jour le cookie
            const { user, message } = response.data;

            // Réinitialise l'état OTP
            setOtpFlowState({ isActive: false, userId: null, message: null });
            
            // Met à jour l'état utilisateur pour React
            const userData = {
                ...user,
                profile_image: formatImageUrl(user.profile_image, user.name)
            }
            setUser(userData);
            setUserState(true);
            
            toast.success(message);
            return { success: true };

        } catch (error) {
            setLoading(false);
            // Gère les erreurs 422 (Code incorrect/expiré)
            if (error.response && error.response.status === 422) {
                const errorMessages = error.response.data.errors;
                const firstError = Object.values(errorMessages)[0][0];
                toast.error(firstError);
                return { success: false, errors: errorMessages };
            }

            toast.error("Erreur lors de la confirmation du code.");
            throw error;

        } finally {
            setSpecificLoading('isConfirmingCode', false);
        }
    }


    const resendAuthCode = async () => {
        setSpecificLoading('isResendingCode', true);
        try {
            if (!otpFlowState.userId) {
                toast.error("Impossible de renvoyer : ID utilisateur manquant.");
                return { success: false };
            }

            const response = await axios.post('/api/auth/passwordless/resend-code', {
                user_id: otpFlowState.userId
            });

            toast.success(response.data.message);
            return { success: true };
            
        } catch (error) {
            setLoading(false);
            // Gère l'erreur 422 anti-abus
            if (error.response && error.response.status === 422) {
                const errorMessages = error.response.data.errors;
                const firstError = Object.values(errorMessages)[0][0];
                toast.error(firstError);
                return { success: false, errors: errorMessages };
            }

            toast.error("Échec du renvoi du code.");
            throw error;
            
        } finally {
            setSpecificLoading('isResendingCode', false);
        }
    }

    const login = async (formData) =>{
        try {
            const response = await axios.post('/api/login', {
                'email': formData.email,
                'password': formData.password
            })

            const userData = {
                ...response.data,
                profile_image: formatImageUrl(response.data.profile_image)
            }
            setUser(userData.user)
            //setRole(response.data.roles.map((el) => el.name))
            //console.log(role)
            
            toast.success("Connexion réussie ! Bienvenue."); // <-- Toast de succès
            return true;

            
        } catch(error) {
            let errorMessage = "Échec de la connexion. Veuillez réessayer.";
            if (error.response && error.response.status === 422 && error.response.data.errors) {
                // Erreurs de validation de Laravel (ex: email/password requis)
                // Ces erreurs sont déjà gérées par Precognition au niveau du champ,
                // mais on peut ajouter un toast générique si on veut en plus.
                errorMessage = "Veuillez vérifier vos informations de connexion.";
            } else if (error.response && error.response.status === 401) {
                // Erreur d'authentification (ex: identifiants invalides)
                errorMessage = error.response.data.message || "Email ou mot de passe incorrect.";
            } else if (error.response) {
                // Autres erreurs serveur
                errorMessage = `Erreur du serveur : ${error.response.status}`;
            }

            toast.error(errorMessage); // <-- Toast d'erreur
            setUser(null);
            setUserState(false);
            throw error; // Important pour que LoginPage puisse gérer la redirection ou d'autres logiques.
        } finally{
            setLoading(false)
        }
    }   


    return <authContext.Provider value={{user, setUser, loading, sendAuthCode, resendAuthCode, confirmAuthCode, authLoadings, otpFlowState, logout, setUserState, setOtpFlowState, state, role, setRole}}>
        {children}
    </authContext.Provider>
}

export const useAuth = ()=>{
    return useContext(authContext)
}
