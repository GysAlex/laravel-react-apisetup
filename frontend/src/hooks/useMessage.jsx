import React, { 
    createContext, 
    useContext, 
    useState, 
    useRef, 
    useEffect, 
    useCallback 
} from 'react'
import { waitAndResolve } from '../utils/waitAndResolve';




const ChatContext = createContext(null);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat doit être utilisé à l\'intérieur d\'un ChatProvider');
  }
  return context;
};



export const ChatProvider = ({ children }) => {
    // --- État de la Conversation ---
    const [messages, setMessages] = useState([])
    
    const [isBotTyping, setIsBotTyping] = useState(false);
    
    // --- Référence pour l'Auto-Scroll ---
    const messagesEndRef = useRef(null); 


    // Fonction pour l'ajout d'un message
    const addMessage = useCallback((text, sender) => {
        const newMessage = {
            id: Date.now() + Math.random(), 
            text: text,
            sender: sender,
            timestamp: Date.now(),
        };

        setMessages(prevMessages => [...prevMessages, newMessage]);
    }, []);

    const handleUserSend = useCallback(async (userQuery) => {
        if (!userQuery.trim() || isBotTyping) return;

        addMessage(userQuery, 'user');

        setIsBotTyping(true);
        await waitAndResolve(Math.random() * 1000 + 1000); 

        const botResponseText = `J'ai traité votre requête : "${userQuery}". Voici la réponse simulée.`;
        
        addMessage(botResponseText, 'bot');

        setIsBotTyping(false);
    }, [addMessage, isBotTyping]); // Dépendances : addMessage et isBotTyping

    // --- Logique d'Auto-Scroll ---
    
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        const timer = setTimeout(scrollToBottom, 50); 
        return () => clearTimeout(timer); 
    }, [messages]); // Se déclenche à chaque mise à jour du tableau `messages`

    const value = {
        messages,
        isBotTyping,
        handleUserSend,
        messagesEndRef,
    };

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
};