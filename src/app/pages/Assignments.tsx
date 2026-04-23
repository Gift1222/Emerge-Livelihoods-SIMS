import { useState } from 'react';
import { Search, Plus, Calendar, User, Package, ArrowLeft } from 'lucide-react';
import { mockAssignments } from '../lib/mockData';
import BrandButton from '../components/BrandButton';

export default function Assignments() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredAssignments = mockAssignments.filter(assignment => {
    const matchesSearch = assignment.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.userName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || assignment.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Returned':
        return 'bg-slate-100 text-slate-800';
      case 'Overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Asset Assignments</h1>
          <p className="text-slate-600 mt-1">Track and manage asset assignments to employees</p>
        </div>
        <BrandButton>
          <Plus className="w-4 h-4" />
          New Assignment
        </BrandButton>
      </div>

      <div className="bg-white p-4 rounded-lg border border-slate-200">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by item or employee name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Returned">Returned</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <p className="text-sm text-slate-600 mb-1">Active Assignments</p>
          <p className="text-3xl font-bold text-green-600">
            {mockAssignments.filter(a => a.status === 'Active').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <p className="text-sm text-slate-600 mb-1">Overdue Returns</p>
          <p className="text-3xl font-bold text-red-600">
            {mockAssignments.filter(a => a.status === 'Overdue').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <p className="text-sm text-slate-600 mb-1">Returned This Month</p>
          <p className="text-3xl font-bold text-slate-600">
            {mockAssignments.filter(a => a.status === 'Returned').length}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Assignment ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Item
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Employee
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Assigned Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Return Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Condition
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredAssignments.map((assignment) => (
                <tr key={assignment.assignmentId} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-slate-600">{assignment.assignmentId}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-slate-400" />
                      <span className="font-medium text-slate-900">{assignment.itemName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-900">{assignment.userName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Calendar className="w-4 h-4" />
                      {new Date(assignment.assignedDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {assignment.returnDate ? (
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <ArrowLeft className="w-4 h-4" />
                        {new Date(assignment.returnDate).toLocaleDateString()}
                      </div>
                    ) : (
                      <span className="text-sm text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600">{assignment.conditionAtIssue}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(assignment.status)}`}>
                      {assignment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {assignment.status === 'Active' && (
                      <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                        Return
                      </button>
                    )}
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
