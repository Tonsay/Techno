import React, { useState } from 'react';
import { Send } from 'lucide-react';

export const ClientChat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'admin',
      text: 'Hi Dr. Martinez! I wanted to follow up on your PRC License submission.',
      timestamp: '10:30 AM',
    },
    {
      id: 2,
      sender: 'user',
      text: 'Hi Sarah! I just uploaded it this morning. Is there any issue with it?',
      timestamp: '10:32 AM',
    },
    {
      id: 3,
      sender: 'admin',
      text: 'No issues at all! Just wanted to confirm receipt. It looks perfect. Thanks!',
      timestamp: '10:33 AM',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      setMessages([
        ...messages,
        {
          id: messages.length + 1,
          sender: 'user',
          text: input,
          timestamp: new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      ]);
      setInput('');
    }
  };

  return (
    <div className="p-8 h-full flex flex-col">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Chat with Admin</h1>
      <p className="text-gray-500 mb-6">Get real-time support on your credentials</p>

      {/* Chat Container */}
      <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-md px-4 py-3 rounded-xl ${
                msg.sender === 'user'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <p
                className={`text-xs mt-1 ${
                  msg.sender === 'user' ? 'text-emerald-100' : 'text-gray-500'
                }`}
              >
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type your message..."
          className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button
          onClick={handleSend}
          className="px-6 py-3 bg-emerald-700 text-white rounded-xl hover:bg-emerald-800 transition font-semibold flex items-center gap-2"
        >
          <Send size={18} />
          Send
        </button>
      </div>
    </div>
  );
};
