import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../src/components/Icon';
import { BottomNav } from '../src/components/BottomNav';
import { Message } from '../types';

export const Messages: React.FC = () => {
    const navigate = useNavigate();
    const [messages, setMessages] = useState<Message[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem('petbuddy_messages');
        if (saved) {
            setMessages(JSON.parse(saved));
        } else {
            // Default message
            const initial: Message[] = [{
                id: '1',
                sender: 'PetBuddy 助手',
                avatar: 'https://cdn-icons-png.flaticon.com/512/4712/4712035.png',
                content: '欢迎来到 PetBuddy！这里可以查看您的领养申请进度。',
                time: '刚刚',
                unread: true,
                type: 'system'
            }];
            setMessages(initial);
            localStorage.setItem('petbuddy_messages', JSON.stringify(initial));
        }
    }, []);

    return (
        <div className="relative flex min-h-screen w-full flex-col max-w-[480px] mx-auto bg-white shadow-2xl overflow-x-hidden">
            {/* Header */}
            <header className="flex items-center bg-white p-4 pb-2 justify-between sticky top-0 z-10 border-b border-gray-50">
                <h2 className="text-[#111812] text-xl font-bold">消息</h2>
                <div className="flex gap-4">
                    <Icon name="search" className="text-[#111812]" />
                    <Icon name="more_vert" className="text-[#111812]" />
                </div>
            </header>

            <div className="flex-1 overflow-y-auto pb-28">
                {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[50vh] text-gray-400">
                        <Icon name="chat_bubble_outline" className="text-5xl mb-2 opacity-20" />
                        <p>暂无消息</p>
                    </div>
                ) : (
                    messages.map(msg => (
                        <div key={msg.id} className="flex items-center gap-3 p-4 border-b border-gray-50 active:bg-gray-50 transition-colors cursor-pointer">
                            <div className="relative">
                                <img src={msg.avatar} alt={msg.sender} className="w-12 h-12 rounded-full object-cover border border-gray-100" />
                                {msg.unread && <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-1">
                                    <h3 className="font-bold text-[#111812] truncate">{msg.sender}</h3>
                                    <span className="text-xs text-gray-400">{msg.time}</span>
                                </div>
                                <p className="text-sm text-gray-500 truncate">{msg.content}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <BottomNav />
        </div>
    );
};