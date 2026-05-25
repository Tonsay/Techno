import React, { useState } from 'react';
import { Send, Clock, FileText } from 'lucide-react';

export const AdminTickets = () => {
  const [recentTickets, setRecentTickets] = useState([
    {
      id: 'REQ-105',
      clientName: 'Dr. Lisa Anderson',
      documentType: 'DEA Registration',
      sentDate: '2 hours ago',
      status: 'pending',
    },
    {
      id: 'REQ-104',
      clientName: 'Dr. Robert Kim',
      documentType: 'Medical Diploma',
      sentDate: '5 hours ago',
      status: 'completed',
    },
    {
      id: 'REQ-103',
      clientName: 'Dr. Emily Chen',
      documentType: 'NBI Clearance',
      sentDate: '1 day ago',
      status: 'pending',
    },
  ]);

  const [form, setForm] = useState({
    client: '',
    documentType: '',
    deadline: '',
    instructions: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', form);
    setForm({ client: '', documentType: '', deadline: '', instructions: '' });
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Request Client Documents</h1>
      <p className="text-gray-500 mb-8">Manage document requests and track submissions</p>

      <div className="grid grid-cols-3 gap-8">
        {/* Left: Recent Tickets */}
        <div className="col-span-2">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Tickets Sent</h2>
            <div className="space-y-3">
              {recentTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-4">
                    <FileText size={20} className="text-emerald-700" />
                    <div>
                      <p className="font-semibold text-gray-900">{ticket.clientName}</p>
                      <p className="text-xs text-gray-500">
                        {ticket.documentType} • {ticket.sentDate}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      ticket.status === 'completed'
                        ? 'bg-green-50 text-green-600'
                        : 'bg-amber-50 text-amber-600'
                    }`}
                  >
                    {ticket.status === 'completed' ? '✓ Received' : '⏳ Pending'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Create New Ticket Form */}
        <div className="col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Create New Ticket</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Client Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  Select Client/Doctor
                </label>
                <select
                  value={form.client}
                  onChange={(e) => setForm({ ...form, client: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">Choose a client...</option>
                  <option value="dr-maria">Dr. Maria Santos</option>
                  <option value="dr-james">Dr. James Wilson</option>
                  <option value="dr-emily">Dr. Emily Chen</option>
                </select>
              </div>

              {/* Document Type Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  Document Type
                </label>
                <select
                  value={form.documentType}
                  onChange={(e) => setForm({ ...form, documentType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">Choose document...</option>
                  <option value="prc">PRC License</option>
                  <option value="board">Board Certificate</option>
                  <option value="dea">DEA Registration</option>
                  <option value="nbi">NBI Clearance</option>
                </select>
              </div>

              {/* Deadline */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  Set SLA Deadline
                </label>
                <input
                  type="datetime-local"
                  value={form.deadline}
                  onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Instructions */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  Additional Instructions
                </label>
                <textarea
                  value={form.instructions}
                  onChange={(e) => setForm({ ...form, instructions: e.target.value })}
                  placeholder="Any specific details or notes..."
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-emerald-700 text-white py-2 rounded-lg hover:bg-emerald-800 transition font-semibold flex items-center justify-center gap-2 text-sm"
              >
                <Send size={16} />
                Send Ticket
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
