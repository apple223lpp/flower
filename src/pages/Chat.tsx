import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';

interface ChatMessage {
  id: number;
  text?: string;
  img?: string;
  sender: 'me' | 'them';
  time: string;
}

const initialMessages: ChatMessage[] = [
  { id: 1, text: "Hey! How are you doing?", sender: 'them', time: "10:00 AM" },
  { id: 2, text: "I'm doing great, thanks! Just working on the new design.", sender: 'me', time: "10:05 AM" },
  { id: 3, text: "That sounds exciting. Can I see a preview?", sender: 'them', time: "10:06 AM" },
  { id: 4, text: "Sure, let me send it over.", sender: 'me', time: "10:07 AM" },
  { id: 5, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2pspzJH8Mmlu9pJFfOEt_HE3EIrjsFrrNB7T68XPXaujOAfcjlAr8GwPPJ4Ke69g2A3Vcf6x3Xr-VJhzsGbI1FWDza7MsUfjNx-RSnWrDvwuSYTJQPFl5F4bxE7HVCw0rB_mibDrDAerT_Wwbg78lTdjTqYw8vil4_-QRhnHwF1JfBj8v4Ag3PCmFUlGds4OdkfdrngZm5_3xxdy6c71m7mv4Bynij2mDm-OdoEOS_4CcdEIkfQhDt4wbymzHG2T6XuZuH53qZiM', sender: 'me', time: "10:07 AM" },
  { id: 6, text: "Wow, that looks amazing! 🌸", sender: 'them', time: "10:08 AM" },
];

const Chat: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const newMessage: ChatMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setInputValue('');

    // Simulate reply
    setTimeout(() => {
      const reply: ChatMessage = {
        id: messages.length + 2,
        text: "That's cool!",
        sender: 'them',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-light dark:text-text-dark flex flex-col transition-colors duration-300">
      {/* Header */}
      <div className="fixed top-0 w-full bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md z-50 border-b border-gray-100 dark:border-gray-800">
        <StatusBar />
        <div className="px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span className="material-icons-round text-2xl">arrow_back</span>
            </button>
            <div className="relative">
              <img 
                alt="User Avatar" 
                className="w-10 h-10 rounded-full object-cover ring-1 ring-gray-200 dark:ring-gray-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBT8AZC23ASXzyxzsXCAcUH_OubnS-oqC_56lULFaXHcwc3pIeHtKucRWfpbqa6pLkIeB2bfY3gYhPC9YhVMGDTdlMcZO7GkjvEzPsfEfnnizaa0VPehkJFv3eGl0UfW16M1XPotp857y9sMVpK7CZJbGMEJ-U5owqmWYq0yG-JJB0bWmzjd7tRYV3LmOZcFBRUoHyXcS2mDdXHo60xntwixIQEdufbQqMHre0kHKpGMxRJ42PJds7rUMFC297LIm-dnq80IB3ymXY" 
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-black rounded-full"></span>
            </div>
            <div className="flex flex-col">
              <h3 className="font-bold text-base leading-tight">Bark & Meow</h3>
              <span className="text-xs text-primary-ios font-medium">Online</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <button className="text-primary-ios hover:opacity-80 transition-opacity">
                <span className="material-icons-round text-2xl">videocam</span>
             </button>
             <button className="text-primary-ios hover:opacity-80 transition-opacity">
                <span className="material-icons-round text-2xl">call</span>
             </button>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 pt-32 pb-24 px-4 overflow-y-auto no-scrollbar">
        <div className="text-center mb-6">
            <span className="text-xs font-semibold text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">Today</span>
        </div>
        
        <div className="space-y-4 max-w-4xl mx-auto">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex w-full ${msg.sender === 'me' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
            >
              <div className={`flex flex-col max-w-[75%] ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                {msg.text && (
                    <div 
                    className={`px-4 py-2.5 rounded-2xl shadow-sm text-[15px] leading-relaxed relative group
                        ${msg.sender === 'me' 
                        ? 'bg-primary-ios text-white rounded-br-none' 
                        : 'bg-white dark:bg-surface-dark text-text-light dark:text-text-dark rounded-bl-none border border-gray-100 dark:border-gray-800'
                        }`}
                    >
                    {msg.text}
                    {/* Time tooltip */}
                    <div className={`absolute bottom-0 ${msg.sender === 'me' ? '-left-12' : '-right-12'} opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-gray-400 mb-2.5`}>
                        {msg.time}
                    </div>
                    </div>
                )}
                {msg.img && (
                    <div className={`mt-1 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 max-w-xs ${msg.sender === 'me' ? 'rounded-br-none' : 'rounded-bl-none'}`}>
                        <img src={msg.img} alt="Shared" className="w-full h-auto" />
                    </div>
                )}
                {msg.sender === 'me' && msg.id === messages[messages.length - 1].id && (
                    <span className="text-[10px] text-gray-400 mt-1 mr-1">Delivered</span>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 w-full bg-background-light dark:bg-background-dark border-t border-gray-100 dark:border-gray-800 p-2 z-50">
        <div className="max-w-4xl mx-auto flex items-end gap-2 px-2 pb-4 pt-2">
            <button className="p-2 text-gray-400 hover:text-primary-ios transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 flex-shrink-0">
                <span className="material-icons-round text-2xl">add_circle</span>
            </button>
            <button className="p-2 text-gray-400 hover:text-primary-ios transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 flex-shrink-0">
                <span className="material-icons-round text-2xl">photo_camera</span>
            </button>
            <form className="flex-1 relative" onSubmit={handleSend}>
                <input 
                    type="text" 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="iMessage"
                    className="w-full py-2.5 pl-4 pr-10 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-ios/50 focus:border-primary-ios transition-all"
                />
                <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1">
                    <span className="material-icons-round text-xl">tag_faces</span>
                </button>
            </form>
            {inputValue.trim() ? (
                <button 
                    onClick={() => handleSend()}
                    className="p-2.5 bg-primary-ios text-white rounded-full hover:bg-blue-600 transition-colors shadow-md active:scale-95 flex-shrink-0 animate-scale-in"
                >
                    <span className="material-icons-round text-xl">arrow_upward</span>
                </button>
            ) : (
                <button className="p-2.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex-shrink-0">
                    <span className="material-icons-round text-xl">mic</span>
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default Chat;