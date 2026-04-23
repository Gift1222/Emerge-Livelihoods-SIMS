import { useState } from 'react';
import { Search, CheckCircle, XCircle, Clock, AlertCircle, X } from 'lucide-react';
import { mockApprovalRequests } from '../lib/mockData';
import type { ApprovalRequest } from '../types';

export default function Approvals() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<'approve' | 'reject' | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<ApprovalRequest | null>(null);
  const [reason, setReason] = useState('');

  const filteredRequests = mockApprovalRequests.filter(request => {
    const matchesSearch = request.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.requestedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-100 text-amber-800';
      case 'Approved':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-amber-100 text-amber-800';
      case 'Low':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Assignment':
        return '📦';
      case 'Procurement':
        return '🛒';
      case 'Disposal':
        return '🗑️';
      default:
        return '📄';
    }
  };

  const handleOpenModal = (request: ApprovalRequest, action: 'approve' | 'reject') => {
    setSelectedRequest(request);
    setModalAction(action);
    setShowModal(true);
    setReason('');
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedRequest(null);
    setModalAction(null);
    setReason('');
  };

  const handleSubmit = () => {
    if (!selectedRequest || !reason.trim()) {
      alert('Please provide a reason for your decision');
      return;
    }

    // In a real application, this would make an API call to update the request
    // and create a notification for the employee
    console.log({
      requestId: selectedRequest.requestId,
      action: modalAction,
      reason: reason,
      timestamp: new Date().toISOString(),
    });

    // Show success message
    alert(`Request ${modalAction === 'approve' ? 'approved' : 'rejected'} successfully. Employee will be notified.`);

    handleCloseModal();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Approval Workflows</h1>
          <p className="text-slate-600 mt-1">Review and manage approval requests</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-8 h-8 text-amber-600" />
            <p className="text-sm text-slate-600">Pending</p>
          </div>
          <p className="text-3xl font-bold text-amber-600">
            {mockApprovalRequests.filter(r => r.status === 'Pending').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <p className="text-sm text-slate-600">Approved</p>
          </div>
          <p className="text-3xl font-bold text-green-600">
            {mockApprovalRequests.filter(r => r.status === 'Approved').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <XCircle className="w-8 h-8 text-red-600" />
            <p className="text-sm text-slate-600">Rejected</p>
          </div>
          <p className="text-3xl font-bold text-red-600">
            {mockApprovalRequests.filter(r => r.status === 'Rejected').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle className="w-8 h-8 text-blue-600" />
            <p className="text-sm text-slate-600">Total Requests</p>
          </div>
          <p className="text-3xl font-bold text-blue-600">
            {mockApprovalRequests.length}
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg border border-slate-200">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search requests..."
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
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <div key={request.requestId} className="bg-white rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{getTypeIcon(request.requestType)}</div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg text-slate-900">{request.itemName}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(request.priority)}`}>
                        {request.priority} Priority
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">
                      Request ID: <span className="font-mono">{request.requestId}</span>
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      Requested by: <span className="font-medium">{request.requestedBy}</span>
                    </p>
                  </div>
                </div>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                  {request.status}
                </span>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div className="flex items-center gap-4 text-sm text-slate-600">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
                    {request.requestType}
                  </span>
                  <span>{new Date(request.createdAt).toLocaleString()}</span>
                </div>

                {request.status === 'Pending' && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenModal(request, 'reject')}
                      className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                    <button
                      onClick={() => handleOpenModal(request, 'approve')}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </button>
                  </div>
                )}

                {request.status !== 'Pending' && (
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View Details
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Approval/Rejection Modal */}
      {showModal && selectedRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">
                  {modalAction === 'approve' ? 'Approve' : 'Reject'} Request
                </h3>
                <button
                  onClick={handleCloseModal}
                  className="p-1 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-sm text-slate-600 mb-1">Item Name</p>
                <p className="font-medium text-slate-900">{selectedRequest.itemName}</p>
                <p className="text-sm text-slate-600 mt-2 mb-1">Requested By</p>
                <p className="font-medium text-slate-900">{selectedRequest.requestedBy}</p>
                <p className="text-sm text-slate-600 mt-2 mb-1">Request Type</p>
                <p className="font-medium text-slate-900">{selectedRequest.requestType}</p>
              </div>

              <div>
                <label htmlFor="reason" className="block text-sm font-medium text-slate-700 mb-2">
                  Reason for {modalAction === 'approve' ? 'Approval' : 'Rejection'} *
                </label>
                <textarea
                  id="reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder={`Enter the reason for ${modalAction === 'approve' ? 'approving' : 'rejecting'} this request...`}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={4}
                  required
                />
                <p className="text-xs text-slate-500 mt-2">
                  This reason will be shared with the employee via notification.
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                onClick={handleCloseModal}
                className="px-4 py-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className={`px-4 py-2 text-white rounded-lg transition-colors ${
                  modalAction === 'approve'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                {modalAction === 'approve' ? 'Approve' : 'Reject'} Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
