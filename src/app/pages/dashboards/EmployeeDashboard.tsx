import { Package, Calendar, AlertCircle, CheckCircle, FileText } from 'lucide-react';
import { mockAssignments, mockApprovalRequests } from '../../lib/mockData';
import { Link } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import BrandButton from '../../components/BrandButton';

export default function EmployeeDashboard() {
  const { user } = useAuth();

  // Filter assignments for current user
  const myAssignments = mockAssignments.filter(a => a.userName === user?.fullName);
  const myActiveAssignments = myAssignments.filter(a => a.status === 'Active');
  const myRequests = mockApprovalRequests.filter(r => r.requestedBy === user?.fullName);
  const pendingRequests = myRequests.filter(r => r.status === 'Pending');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold" style={{ color: '#3B4167' }}>Welcome, {user?.fullName}</h2>
          <p className="text-slate-600 mt-1">Your assigned assets and requests</p>
        </div>
        <BrandButton>
          <FileText className="w-4 h-4" />
          New Request
        </BrandButton>
      </div>

      {/* KPI Cards for Employee */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <Package className="w-8 h-8" style={{ color: '#4C808A' }} />
          </div>
          <p className="text-sm text-slate-600 mb-1">My Active Assets</p>
          <p className="text-3xl font-bold text-slate-900">{myActiveAssignments.length}</p>
          <Link to="/my-assignments" className="text-xs mt-2 inline-block" style={{ color: '#4C808A' }}>
            View All →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <AlertCircle className="w-8 h-8 text-amber-600" />
          </div>
          <p className="text-sm text-slate-600 mb-1">Pending Requests</p>
          <p className="text-3xl font-bold text-amber-600">{pendingRequests.length}</p>
          <p className="text-xs mt-2 text-slate-500">Awaiting approval</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-sm text-slate-600 mb-1">Total Assignments</p>
          <p className="text-3xl font-bold text-green-600">{myAssignments.length}</p>
          <p className="text-xs mt-2 text-slate-500">All time</p>
        </div>
      </div>

      {/* My Active Assignments */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-semibold text-lg">My Assigned Assets</h3>
          <p className="text-sm text-slate-600 mt-1">Items currently assigned to you</p>
        </div>
        <div className="divide-y divide-slate-200">
          {myActiveAssignments.length > 0 ? (
            myActiveAssignments.map((assignment) => (
              <div key={assignment.assignmentId} className="p-6 hover:bg-slate-50">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                      <Package className="w-6 h-6" style={{ color: '#4C808A' }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900">{assignment.itemName}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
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
                          <p className="text-xs text-slate-500">Assignment ID</p>
                          <p className="text-sm text-slate-700 font-mono mt-1">{assignment.assignmentId}</p>
                        </div>
                      </div>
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

      {/* My Requests */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-semibold text-lg">My Requests</h3>
          <p className="text-sm text-slate-600 mt-1">Status of your equipment requests</p>
        </div>
        <div className="divide-y divide-slate-200">
          {myRequests.length > 0 ? (
            myRequests.map((request) => (
              <div key={request.requestId} className="p-6 hover:bg-slate-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900">{request.itemName}</h4>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-sm text-slate-600">Type: {request.requestType}</span>
                      <span className="text-sm text-slate-500">•</span>
                      <span className="text-sm text-slate-600">{new Date(request.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      request.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                      request.status === 'Approved' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {request.status}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-slate-500">
              <FileText className="w-16 h-16 mx-auto mb-4 text-slate-300" />
              <p className="text-lg font-medium">No Requests Yet</p>
              <p className="text-sm mt-2">You haven't submitted any equipment requests</p>
              <BrandButton className="mt-4">Submit New Request</BrandButton>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-lg border border-slate-200 p-6">
        <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 bg-white rounded-lg border border-slate-200 hover:border-slate-300 text-left transition-all hover:shadow-md">
            <FileText className="w-6 h-6 mb-2" style={{ color: '#4C808A' }} />
            <p className="font-medium text-slate-900">Request Equipment</p>
            <p className="text-xs text-slate-600 mt-1">Submit a new request</p>
          </button>
          <button className="p-4 bg-white rounded-lg border border-slate-200 hover:border-slate-300 text-left transition-all hover:shadow-md">
            <AlertCircle className="w-6 h-6 mb-2 text-amber-600" />
            <p className="font-medium text-slate-900">Report Issue</p>
            <p className="text-xs text-slate-600 mt-1">Report damaged item</p>
          </button>
          <Link to="/my-assignments" className="p-4 bg-white rounded-lg border border-slate-200 hover:border-slate-300 text-left transition-all hover:shadow-md">
            <Package className="w-6 h-6 mb-2 text-green-600" />
            <p className="font-medium text-slate-900">View All Assets</p>
            <p className="text-xs text-slate-600 mt-1">See assignment history</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
