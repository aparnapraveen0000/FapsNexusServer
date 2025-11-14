import React, { useState } from 'react';
import { FileText } from 'lucide-react';

const ScheduleReportsPage = () => {
  const [schedules] = useState([
    {
      id: 1,
      name: 'Workday schedule',
      runType: 'Time Event',
      frequency: 'Every Day',
      runAt: '2:00 Am',
      active: true,
      reports: true,
      emails: true,
      sites: true
    },
    {
      id: 2,
      name: 'Daily schedule',
      runType: 'Time Event',
      frequency: 'Every Day',
      runAt: '2:00 Am',
      active: true,
      reports: true,
      emails: true,
      sites: true
    },
    {
      id: 3,
      name: 'Workday schedule',
      runType: 'Time Event',
      frequency: 'Every Day',
      runAt: '2:00 Am',
      active: true,
      reports: true,
      emails: true,
      sites: true
    },
    {
      id: 4,
      name: 'Daily schedule',
      runType: 'Time Event',
      frequency: 'Every Day',
      runAt: '2:00 Am',
      active: true,
      reports: true,
      emails: true,
      sites: true
    }
  ]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="bg-white rounded-lg shadow-sm">
        {/* Breadcrumb */}
        <div className="px-6 pt-6 pb-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500">Settings</span>
            <span className="text-gray-400">→</span>
            <span className="text-yellow-500 font-medium">Reason & Development</span>
          </div>
        </div>

        {/* Title */}
        <div className="px-6 pb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="text-blue-600" size={20} />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Schedule Reports</h2>
          </div>
        </div>

        {/* Navy Blue Container with Buttons */}
        <div className="bg-indigo-950 px-6 py-4">
          <div className="flex justify-end gap-2">
            <button className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded font-medium text-sm">
              Edit
            </button>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium text-sm">
              Add
            </button>
            <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded font-medium text-sm">
              Delete
            </button>
            <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded font-medium text-sm">
              Refresh
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Schedule Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Run Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Frequency</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Run At</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-gray-300 accent-yellow-400"
                    />
                    Active
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {schedules.map((schedule, index) => (
                <tr key={schedule.id} className={`${index === 1 || index === 3 ? 'bg-yellow-50' : 'bg-white'} hover:opacity-80`}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{schedule.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{schedule.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{schedule.runType}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{schedule.frequency}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{schedule.runAt}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-5 h-5 bg-yellow-400 rounded"></div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-3">
                      <StatusBadge icon="📊" label="Reports" active={schedule.reports} />
                      <StatusBadge icon="✉️" label="Emails" active={schedule.emails} />
                      <StatusBadge icon="🌐" label="Sites" active={schedule.sites} />
                      <button className="text-gray-600 hover:text-gray-900 text-sm">Run Manually</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ icon, label, active }) => (
  <div className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${
    active ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
  }`}>
    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
    <span>{label}</span>
  </div>
);

export default ScheduleReportsPage;