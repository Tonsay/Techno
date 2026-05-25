import React from 'react';
import { mockUser } from '../../data/mockData';
import { Mail, Phone, MapPin, Edit2, CheckCircle, Clock } from 'lucide-react';

export const ClientAccount = () => {
  const user = mockUser.client;

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Account Settings</h1>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-8">
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-4xl">
              {user.avatar}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-500">{user.role}</p>
              <p className="text-sm text-emerald-700 font-semibold mt-1">✓ Verified</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-emerald-700 border border-emerald-200 rounded-lg hover:bg-green-50 transition font-semibold">
            <Edit2 size={18} />
            Edit Profile
          </button>
        </div>

        <div className="space-y-4 border-t border-gray-100 pt-6">
          <div className="flex items-center gap-4">
            <Mail size={20} className="text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="text-gray-900 font-semibold">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Phone size={20} className="text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Phone</p>
              <p className="text-gray-900 font-semibold">+63 917 123 4567</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <MapPin size={20} className="text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Location</p>
              <p className="text-gray-900 font-semibold">Manila, Philippines</p>
            </div>
          </div>
        </div>
      </div>

      {/* Documents Section */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
        <h3 className="text-lg font-bold text-gray-900 mb-6">My Documents</h3>
        <div className="space-y-3">
          {[
            { name: 'PRC License', status: 'Verified', date: 'Jan 15, 2026' },
            { name: 'Board Certificate', status: 'Pending Review', date: 'Jan 10, 2026' },
            { name: 'Medical Diploma', status: 'Verified', date: 'Jan 5, 2026' },
          ].map((doc, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-semibold text-gray-900">{doc.name}</p>
                <p className="text-xs text-gray-500">{doc.date}</p>
              </div>
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  doc.status === 'Verified'
                    ? 'bg-green-50 text-green-600'
                    : 'bg-amber-50 text-amber-600'
                }`}
              >
                {doc.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
