import React from 'react';
import { TrendingUp, Clock, AlertCircle, CheckCircle, BarChart3 } from 'lucide-react';

export const AdminReports = () => {
  const stats = [
    {
      label: 'Total Documents',
      value: '156',
      change: '+12%',
      icon: CheckCircle,
      color: 'emerald',
    },
    {
      label: 'Pending Review',
      value: '23',
      change: '-5%',
      icon: Clock,
      color: 'amber',
    },
    {
      label: 'Overdue',
      value: '4',
      change: '+2%',
      icon: AlertCircle,
      color: 'red',
    },
    {
      label: 'Completed This Month',
      value: '89',
      change: '+18%',
      icon: TrendingUp,
      color: 'blue',
    },
  ];

  const colorMap = {
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: 'text-emerald-600' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-700', icon: 'text-amber-600' },
    red: { bg: 'bg-red-50', text: 'text-red-700', icon: 'text-red-600' },
    blue: { bg: 'bg-blue-50', text: 'text-blue-700', icon: 'text-blue-600' },
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports</h1>
      <p className="text-gray-500 mb-8">Platform analytics and metrics</p>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => {
          const colors = colorMap[stat.color];
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className={`${colors.bg} rounded-2xl border border-gray-100 p-6`}
            >
              <div className="flex items-start justify-between mb-4">
                <Icon size={24} className={colors.icon} />
                <span className="text-xs font-semibold text-gray-600 bg-white px-2 py-1 rounded">
                  {stat.change}
                </span>
              </div>
              <p className="text-xs text-gray-600 mb-1">{stat.label}</p>
              <p className={`text-3xl font-bold ${colors.text}`}>{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Document Processing Timeline */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Document Processing Timeline</h2>
        <div className="space-y-4">
          {[
            { day: 'Monday', docs: 12 },
            { day: 'Tuesday', docs: 18 },
            { day: 'Wednesday', docs: 14 },
            { day: 'Thursday', docs: 22 },
            { day: 'Friday', docs: 16 },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <p className="text-sm font-semibold text-gray-600 w-20">{item.day}</p>
              <div className="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg"
                  style={{ width: `${(item.docs / 22) * 100}%` }}
                ></div>
              </div>
              <p className="text-sm font-semibold text-gray-900 w-12 text-right">
                {item.docs}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* SLA Performance */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">SLA Compliance</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">On Time</span>
                <span className="text-sm font-bold text-emerald-600">87%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: '87%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">At Risk</span>
                <span className="text-sm font-bold text-amber-600">10%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-amber-600 rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Overdue</span>
                <span className="text-sm font-bold text-red-600">3%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-red-600 rounded-full" style={{ width: '3%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Document Types</h3>
          <div className="space-y-4">
            {[
              { type: 'PRC License', count: 42 },
              { type: 'Board Certificate', count: 38 },
              { type: 'NBI Clearance', count: 35 },
              { type: 'DEA Registration', count: 31 },
              { type: 'Medical Diploma', count: 10 },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{item.type}</span>
                <span className="text-sm font-bold text-emerald-700">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
