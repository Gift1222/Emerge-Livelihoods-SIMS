import { Package, ClipboardCheck, AlertCircle, Clock, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { mockDashboardStats, mockItems, mockAssignments, mockApprovalRequests, mockConditionChecks } from '../../lib/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Link } from 'react-router';

const monthlyData = [
  { month: 'Jan', assignments: 45, returns: 38 },
  { month: 'Feb', assignments: 52, returns: 48 },
  { month: 'Mar', assignments: 61, returns: 54 },
  { month: 'Apr', assignments: 48, returns: 42 },
];

const categoryData = [
  { category: 'Electronics', count: 45 },
  { category: 'Furniture', count: 67 },
  { category: 'Vehicles', count: 12 },
];

export default function AdminDashboard() {
  const stats = mockDashboardStats;
  const lowStockItems = mockItems.filter(item => item.qtyOnHand < item.minQty);
  const pendingApprovals = mockApprovalRequests.filter(req => req.status === 'Pending');
  const activeAssignments = mockAssignments.filter(a => a.status === 'Active');
  const upcomingChecks = mockConditionChecks.slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold" style={{ color: '#3B4167' }}>System Administration Dashboard</h2>
        <p className="text-slate-600 mt-1">Complete system overview - inventory, assignments, approvals and monitoring</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <Package className="w-8 h-8" style={{ color: '#4C808A' }} />
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-sm text-slate-600 mb-1">Total Items</p>
          <p className="text-3xl font-bold text-slate-900">{stats.totalItems}</p>
          <Link to="/inventory" className="text-xs mt-2 inline-block" style={{ color: '#4C808A' }}>
            View All →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <p className="text-sm text-slate-600 mb-1">Low Stock Alerts</p>
          <p className="text-3xl font-bold text-red-600">{lowStockItems.length}</p>
          <Link to="/inventory" className="text-xs mt-2 inline-block text-red-600">
            Review Now →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <Clock className="w-8 h-8 text-amber-600" />
          </div>
          <p className="text-sm text-slate-600 mb-1">Pending Approvals</p>
          <p className="text-3xl font-bold text-amber-600">{pendingApprovals.length}</p>
          <Link to="/approvals" className="text-xs mt-2 inline-block text-amber-600">
            Process →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <ClipboardCheck className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-sm text-slate-600 mb-1">Active Assignments</p>
          <p className="text-3xl font-bold text-green-600">{activeAssignments.length}</p>
          <Link to="/assignments" className="text-xs mt-2 inline-block text-green-600">
            Manage →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <Users className="w-8 h-8" style={{ color: '#4C808A' }} />
          </div>
          <p className="text-sm text-slate-600 mb-1">Total Users</p>
          <p className="text-3xl font-bold text-slate-900">45</p>
          <Link to="/users" className="text-xs mt-2 inline-block" style={{ color: '#4C808A' }}>
            Manage →
          </Link>
        </div>
      </div>

      {/* Pending Approvals and Inventory Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Approvals - Priority Section */}
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-semibold">Pending Approval Requests</h3>
            <Link to="/approvals" className="text-sm" style={{ color: '#4C808A' }}>View All</Link>
          </div>
          <div className="divide-y divide-slate-200 max-h-[300px] overflow-y-auto">
            {pendingApprovals.length > 0 ? (
              pendingApprovals.map((request) => (
                <div key={request.requestId} className="p-4 hover:bg-slate-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{request.itemName}</p>
                      <p className="text-sm text-slate-600">Type: {request.requestType}</p>
                      <p className="text-xs text-slate-500 mt-1">{request.requestedBy}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      request.priority === 'High' ? 'bg-red-100 text-red-800' :
                      request.priority === 'Medium' ? 'bg-amber-100 text-amber-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {request.priority}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-500">
                <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                <p>No pending approvals</p>
              </div>
            )}
          </div>
        </div>

        {/* Inventory by Category */}
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h3 className="font-semibold text-lg mb-4">Inventory by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#4C808A" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Trends */}
      <div className="bg-white p-6 rounded-lg border border-slate-200">
        <h3 className="font-semibold text-lg mb-4">Monthly Assignments & Returns</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="assignments" stroke="#4C808A" strokeWidth={2} />
            <Line type="monotone" dataKey="returns" stroke="#10b981" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Section: Low Stock & Condition Checks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low Stock Items */}
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-4 border-b border-slate-200">
            <h3 className="font-semibold text-red-600">Low Stock Items - Action Required</h3>
          </div>
          <div className="divide-y divide-slate-200 max-h-[300px] overflow-y-auto">
            {lowStockItems.map((item) => (
              <div key={item.itemId} className="p-4 hover:bg-slate-50">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-600">{item.category}</p>
                    <p className="text-xs text-slate-500 mt-1">{item.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-red-600">{item.qtyOnHand} / {item.minQty}</p>
                    <p className="text-xs text-slate-500">units</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Condition Checks */}
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-semibold">Recent Condition Checks</h3>
            <Link to="/condition" className="text-sm" style={{ color: '#4C808A' }}>View All</Link>
          </div>
          <div className="divide-y divide-slate-200">
            {upcomingChecks.map((check) => (
              <div key={check.checkId} className="p-4 hover:bg-slate-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{check.itemName}</p>
                    <p className="text-sm text-slate-600">Inspector: {check.inspector}</p>
                    <p className="text-xs text-slate-500 mt-1">{new Date(check.checkDate).toLocaleDateString()}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    check.conditionRating === 'Excellent' ? 'bg-green-100 text-green-800' :
                    check.conditionRating === 'Good' ? 'bg-blue-100 text-blue-800' :
                    check.conditionRating === 'Fair' ? 'bg-amber-100 text-amber-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {check.conditionRating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-semibold text-lg">Recent System Activity</h3>
        </div>
        <div className="divide-y divide-slate-200">
          {stats.recentActivity.map((activity) => (
            <div key={activity.id} className="p-4 hover:bg-slate-50">
              <p className="text-sm text-slate-900">{activity.action}</p>
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs text-slate-600">{activity.user}</p>
                <p className="text-xs text-slate-500">
                  {new Date(activity.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
