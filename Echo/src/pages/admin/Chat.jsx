import React, { useState } from 'react';
import { Send } from 'lucide-react';

export const AdminChat = () => {
  const [selectedClient, setSelectedClient] = useState('dr-maria');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'user',
      text: "Hi Dr. Santos, I've received your PRC License update. Just verifying the document now.",
      timestamp: '09:15 AM',
    },
    {
      id: 2,
      sender: 'client',
      text: 'Great! Thank you for confirming. Let me know if you need anything else from me.',
      timestamp: '09:17 AM',
    },
    {
      id: 3,
      sender: 'user',
      text: 'Perfect! Everything looks good. Your document has been verified successfully.',
      timestamp: '09:20 AM',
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
    <div className="p-8 h-full flex gap-6">
      {/* Clients List Sidebar */}
      <div className="w-64 bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col">
        <h3 className="font-bold text-gray-900 text-sm mb-4">Conversations</h3>
        <div className="space-y-2 flex-1 overflow-y-auto">
          {[
            { id: 'dr-maria', name: 'Dr. Maria Santos' },
            { id: 'dr-james', name: 'Dr. James Wilson' },
            { id: 'dr-emily', name: 'Dr. Emily Chen' },
            { id: 'dr-robert', name: 'Dr. Robert Kim' },
          ].map((client) => (
            <button
              key={client.id}
              onClick={() => setSelectedClient(client.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                selectedClient === client.id
                  ? 'bg-emerald-50 text-emerald-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {client.name}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
          <h2 className="font-bold text-gray-900">
            {selectedClient === 'dr-maria'
              ? 'Dr. Maria Santos'
              : selectedClient === 'dr-james'
                ? 'Dr. James Wilson'
                : selectedClient === 'dr-emily'
                  ? 'Dr. Emily Chen'
                  : 'Dr. Robert Kim'}
          </h2>
          <p className="text-xs text-gray-500">Healthcare Professional</p>
        </div>

        {/* Messages */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4 overflow-y-auto space-y-4">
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
    </div>
  );
};
