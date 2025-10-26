
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { SystemData, ChatMessage } from '../types';
import { ArrowLeftIcon, SendIcon, LoadingSpinnerIcon } from './icons';

interface ReviewSessionProps {
  system: SystemData;
  onBack: () => void;
}

const ReviewSession: React.FC<ReviewSessionProps> = ({ system, onBack }) => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const startChat = useCallback(async () => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const newChat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: system.systemInstruction,
        },
      });
      setChat(newChat);

      const responseStream = await newChat.sendMessageStream({ message: "Olá! Vamos começar a revisão." });
      
      setIsLoading(false);
      let currentModelMessage: ChatMessage = { role: 'model', parts: [{ text: '' }] };
      setMessages([currentModelMessage]);
      
      for await (const chunk of responseStream) {
        const text = chunk.text;
        currentModelMessage.parts[0].text += text;
        setMessages(prev => [...prev.slice(0,-1), { ...currentModelMessage }]);
      }

    } catch (error) {
      console.error("Failed to start chat session:", error);
      setIsLoading(false);
      setMessages([{ role: 'model', parts: [{ text: 'Desculpe, ocorreu um erro ao iniciar a sessão. Por favor, tente novamente.' }] }]);
    }
  }, [system.systemInstruction]);


  useEffect(() => {
    startChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [system]);


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading || !chat) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: userInput }] };
    setMessages(prev => [...prev, userMessage]);
    setUserInput('');
    setIsLoading(true);

    try {
      const responseStream = await chat.sendMessageStream({ message: userInput });
      
      let currentModelMessage: ChatMessage = { role: 'model', parts: [{ text: '' }] };
      setMessages(prev => [...prev, currentModelMessage]);

      for await (const chunk of responseStream) {
        const text = chunk.text;
        currentModelMessage.parts[0].text += text;
        setMessages(prev => [...prev.slice(0, -1), { ...currentModelMessage }]);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
       setMessages(prev => [...prev, { role: 'model', parts: [{ text: 'Oops! Algo deu errado. Vamos tentar de novo?' }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-grow flex flex-col bg-gray-800 rounded-lg shadow-2xl h-[calc(100vh-150px)] max-h-[800px]">
      <div className="flex items-center p-4 border-b border-gray-700 flex-shrink-0">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-700 transition-colors">
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
        <h2 className="text-xl font-bold ml-4">{system.name}</h2>
      </div>
      <div className="flex-grow p-4 overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'model' && <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">AI</div>}
            <div
              className={`max-w-xs md:max-w-md lg:max-w-2xl rounded-2xl p-3 text-white ${
                msg.role === 'user' ? 'bg-blue-600 rounded-br-none' : 'bg-gray-700 rounded-bl-none'
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.parts[0].text}</p>
            </div>
          </div>
        ))}
         {isLoading && (
            <div className="flex justify-start items-end gap-2">
                <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">AI</div>
                <div className="bg-gray-700 rounded-2xl rounded-bl-none p-3">
                    <LoadingSpinnerIcon className="h-5 w-5 animate-spin"/>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-gray-700 flex-shrink-0">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Digite sua resposta..."
            className="w-full bg-gray-700 border border-gray-600 rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !userInput.trim()}
            className="bg-cyan-500 rounded-full p-3 text-white hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
          >
            <SendIcon className="h-6 w-6" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReviewSession;
