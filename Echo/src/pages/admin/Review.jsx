import React from 'react';
import { mockVerificationQueue } from '../../data/mockData';
import { calculateSLAStatus, formatDateTime } from '../../utils/slaUtils';
import { Eye, CheckCircle, XCircle, AlertTriangle, Clock } from 'lucide-react';

const getSLABadgeStyles = (status) => {
  const slaStatus = calculateSLAStatus(new Date(Date.now() + (status === 'critical' ? 12 : status === 'warning' ? 48 : status === 'overdue' ? -48 : 120) * 60 * 60 * 1000));
  return slaStatus;
};

export const AdminReview = () => {
  const getSLAStatus = (status, deadline) => {
    if (status === 'overdue') {
      return {
        label: 'Overdue by 2 days',
        bgColor: 'bg-red-50',
        textColor: 'text-red-600',
        borderColor: 'border-red-200',
      };
    } else if (status === 'critical') {
      return {
        label: '12h Remaining',
        bgColor: 'bg-red-50',
        textColor: 'text-red-600',
        borderColor: 'border-red-200',
      };
    } else if (status === 'warning') {
      return {
        label: '2 Days Left',
        bgColor: 'bg-amber-50',
        textColor: 'text-amber-600',
        borderColor: 'border-amber-200',
      };
    } else {
      return {
        label: '5 Days Left',
        bgColor: 'bg-green-50',
        textColor: 'text-green-600',
        borderColor: 'border-green-200',
      };
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Verification Queue</h1>
      <p className="text-gray-500 mb-8">Review and approve submitted documents</p>

      {/* Data Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">
                  Client Info
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">
                  Document
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">
                  Submitted
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">
                  SLA Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {mockVerificationQueue.map((item, idx) => {
                const slaStatus = getSLAStatus(item.status, item.deadline);
                return (
                  <tr key={item.id} className={`border-b border-gray-100 hover:bg-gray-50 transition ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    {/* Client Info */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-sm">
                          {item.clientAvatar}
                        </div>
                        <p className="font-semibold text-gray-900 text-sm">{item.clientName}</p>
                      </div>
                    </td>

                    {/* Document */}
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">{item.document}</p>
                    </td>

                    {/* Submitted Date */}
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">
                        {formatDateTime(item.submitted)}
                      </p>
                    </td>

                    {/* SLA Status Badge */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${slaStatus.bgColor} ${slaStatus.textColor}`}
                      >
                        {item.status === 'overdue' ? (
                          <AlertTriangle size={14} />
                        ) : item.status === 'critical' ? (
                          <AlertTriangle size={14} />
                        ) : item.status === 'warning' ? (
                          <Clock size={14} />
                        ) : (
                          <CheckCircle size={14} />
                        )}
                        {slaStatus.label}
                      </span>
                    </td>

                    {/* Action Buttons */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View Document">
                          <Eye size={18} />
                        </button>
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition" title="Approve">
                          <CheckCircle size={18} />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition" title="Reject">
                          <XCircle size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
