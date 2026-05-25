import React, { useState } from 'react';
import { mockTickets } from '../../data/mockData';
import { calculateSLAStatus, formatDate } from '../../utils/slaUtils';
import { AlertTriangle, Clock, CheckCircle, Upload } from 'lucide-react';

const TicketCard = ({ ticket }) => {
  const slaStatus = calculateSLAStatus(ticket.deadline);

  const getIconComponent = () => {
    if (slaStatus.icon === 'warning') return <AlertTriangle size={16} />;
    if (slaStatus.icon === 'clock') return <Clock size={16} />;
    if (slaStatus.icon === 'check') return <CheckCircle size={16} />;
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition p-4 mb-4">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <span className="text-sm font-semibold text-emerald-700">{ticket.id}</span>
        <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xs">
          {ticket.adminAvatar}
        </div>
      </div>

      {/* Title & Description */}
      <div className="mb-3">
        <h3 className="font-bold text-gray-900 text-sm mb-1">{ticket.title}</h3>
        <p className="text-xs text-gray-500 line-clamp-2">{ticket.description}</p>
      </div>

      {/* SLA Badge */}
      <div className={`flex items-center gap-2 px-3 py-2 rounded-full ${slaStatus.bgColor} ${slaStatus.textColor} text-xs font-semibold mb-3`}>
        {getIconComponent()}
        <span>{slaStatus.label}</span>
      </div>

      {/* Action Button - Upload or Action */}
      <button className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-emerald-200 text-emerald-700 py-3 rounded-lg hover:bg-green-50 transition font-semibold text-sm">
        <Upload size={16} />
        Upload File
      </button>
    </div>
  );
};

export const ClientTickets = () => {
  const [tickets, setTickets] = useState(mockTickets);

  const columnGroups = {
    todo: { title: 'To-Do (Missing)', tickets: tickets.filter((t) => t.status === 'todo') },
    inprogress: {
      title: 'In Progress (Under Review)',
      tickets: tickets.filter((t) => t.status === 'inprogress'),
    },
    done: { title: 'Done (Verified)', tickets: tickets.filter((t) => t.status === 'done') },
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Tickets</h1>
      <p className="text-gray-500 mb-8">Track your credential requirements and submissions</p>

      {/* Kanban Board */}
      <div className="grid grid-cols-3 gap-6">
        {Object.entries(columnGroups).map(([key, column]) => (
          <div key={key} className="flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900 text-sm">
                {column.title}
                <span className="ml-2 bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-semibold">
                  {column.tickets.length}
                </span>
              </h2>
            </div>
            <div className="space-y-4">
              {column.tickets.map((ticket) => (
                <TicketCard key={ticket.id} ticket={ticket} />
              ))}
              {column.tickets.length === 0 && (
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center text-gray-400">
                  <p className="text-sm">No tickets here</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
