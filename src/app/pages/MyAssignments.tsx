import { Package, Calendar, MapPin, FileText, Download } from 'lucide-react';
import { mockAssignments } from '../lib/mockData';
import { useAuth } from '../context/AuthContext';
import BrandButton from '../components/BrandButton';

export default function MyAssignments() {
  const { user } = useAuth();

  // Filter all assignments for current user
  const myAssignments = mockAssignments.filter(a => a.userName === user?.fullName);
  const activeAssignments = myAssignments.filter(a => a.status === 'Active');
  const returnedAssignments = myAssignments.filter(a => a.status === 'Returned');

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold" style={{ color: '#3B4167' }}>My Asset Assignments</h2>
          <p className="text-slate-600 mt-1">Complete history of assets assigned to you</p>
        </div>
        <BrandButton>
          <Download className="w-4 h-4" />
          Export Report
        </BrandButton>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <Package className="w-8 h-8" style={{ color: '#4C808A' }} />
          </div>
          <p className="text-sm text-slate-600 mb-1">Active Assignments</p>
          <p className="text-3xl font-bold text-slate-900">{activeAssignments.length}</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <FileText className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-sm text-slate-600 mb-1">Total Assignments</p>
          <p className="text-3xl font-bold text-slate-900">{myAssignments.length}</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <Package className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-sm text-slate-600 mb-1">Returned Items</p>
          <p className="text-3xl font-bold text-slate-900">{returnedAssignments.length}</p>
        </div>
      </div>

      {/* Active Assignments */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-semibold text-lg">Currently Assigned Assets</h3>
          <p className="text-sm text-slate-600 mt-1">Items you are currently responsible for</p>
        </div>
        <div className="divide-y divide-slate-200">
          {activeAssignments.length > 0 ? (
            activeAssignments.map((assignment) => (
              <div key={assignment.assignmentId} className="p-6 hover:bg-slate-50">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center">
                      <Package className="w-8 h-8" style={{ color: '#4C808A' }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 text-lg">{assignment.itemName}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                        <div>
                          <p className="text-xs text-slate-500">Assignment ID</p>
                          <p className="text-sm text-slate-700 font-mono mt-1">{assignment.assignmentId}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Assigned Date</p>
                          <p className="text-sm text-slate-700 flex items-center gap-1 mt-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(assignment.assignedDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Condition at Issue</p>
                          <p className="text-sm text-slate-700 mt-1">{assignment.conditionAtIssue}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Issued By</p>
                          <p className="text-sm text-slate-700 mt-1">{assignment.issuedBy}</p>
                        </div>
                      </div>
                      {assignment.notes && (
                        <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-100">
                          <p className="text-xs text-blue-600 font-medium">Notes</p>
                          <p className="text-sm text-blue-900 mt-1">{assignment.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {assignment.status}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-slate-500">
              <Package className="w-16 h-16 mx-auto mb-4 text-slate-300" />
              <p className="text-lg font-medium">No Active Assignments</p>
              <p className="text-sm mt-2">You don't have any assets currently assigned to you</p>
            </div>
          )}
        </div>
      </div>

      {/* Assignment History */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-semibold text-lg">Assignment History</h3>
          <p className="text-sm text-slate-600 mt-1">All past assignments including returned items</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Assignment ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Item Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Assigned Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Return Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Condition at Issue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Condition at Return
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {myAssignments.length > 0 ? (
                myAssignments.map((assignment) => (
                  <tr key={assignment.assignmentId} className="hover:bg-slate-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-slate-700">
                      {assignment.assignmentId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                      {assignment.itemName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                      {new Date(assignment.assignedDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                      {assignment.returnedDate ? new Date(assignment.returnedDate).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                      {assignment.conditionAtIssue}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                      {assignment.conditionAtReturn || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        assignment.status === 'Active' ? 'bg-green-100 text-green-800' :
                        assignment.status === 'Returned' ? 'bg-blue-100 text-blue-800' :
                        'bg-slate-100 text-slate-800'
                      }`}>
                        {assignment.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    <FileText className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                    <p className="text-sm">No assignment history found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
