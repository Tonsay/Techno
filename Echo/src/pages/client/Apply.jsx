import React from 'react';
import { mockHospitals } from '../../data/mockData';
import { AlertCircle, Building2 } from 'lucide-react';

const HospitalCard = ({ hospital }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col">
      {/* Hospital Header/Logo */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 h-32 flex items-center justify-center">
        <Building2 size={48} className="text-emerald-700" />
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-bold text-gray-900 text-lg mb-1">{hospital.name}</h3>
        <p className="text-xs text-gray-500 mb-4">{hospital.location}</p>

        {/* Missing Requirements */}
        {hospital.missingRequirements.length > 0 ? (
          <div className="mb-6 p-3 bg-red-50 rounded-lg border border-red-100">
            <div className="flex items-start gap-2 mb-2">
              <AlertCircle size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
              <p className="text-xs font-semibold text-red-600">Missing Requirements</p>
            </div>
            <ul className="space-y-1">
              {hospital.missingRequirements.map((req, idx) => (
                <li key={idx} className="text-xs text-red-600 ml-6">
                  • {req}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mb-6 p-3 bg-green-50 rounded-lg border border-green-100">
            <p className="text-xs font-semibold text-green-600">✓ All requirements met</p>
          </div>
        )}

        {/* Apply Button */}
        <button
          className={`w-full py-3 rounded-lg font-semibold text-sm transition ${
            hospital.canApply
              ? 'bg-emerald-700 text-white hover:bg-emerald-800'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
          disabled={!hospital.canApply}
        >
          {hospital.canApply ? '1-Click Apply' : 'Complete Profile to Apply'}
        </button>
      </div>
    </div>
  );
};

export const ClientApply = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Hospital Job Openings</h1>
      <p className="text-gray-500 mb-8">Browse available positions and apply with one click</p>

      {/* Hospitals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockHospitals.map((hospital) => (
          <HospitalCard key={hospital.id} hospital={hospital} />
        ))}
      </div>
    </div>
  );
};
