import { FileText, Download, Calendar, TrendingUp, Package, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import BrandButton from '../components/BrandButton';

const inventoryByCategory = [
  { name: 'IT Equipment', value: 45 },
  { name: 'Furniture', value: 67 },
  { name: 'Vehicles', value: 12 },
  { name: 'Communications', value: 32 },
];

const assignmentTrend = [
  { month: 'Nov', count: 42 },
  { month: 'Dec', count: 48 },
  { month: 'Jan', count: 55 },
  { month: 'Feb', count: 52 },
  { month: 'Mar', count: 61 },
  { month: 'Apr', count: 58 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const reportTemplates = [
  {
    id: 1,
    name: 'Inventory Summary Report',
    description: 'Complete overview of all inventory items with stock levels and locations',
    icon: Package,
    color: 'blue',
  },
  {
    id: 2,
    name: 'Asset Assignment Report',
    description: 'Detailed report of all asset assignments, returns, and pending items',
    icon: Users,
    color: 'green',
  },
  {
    id: 3,
    name: 'Condition Monitoring Report',
    description: 'Summary of condition checks, maintenance schedules, and asset health',
    icon: TrendingUp,
    color: 'amber',
  },
  {
    id: 4,
    name: 'Financial Valuation Report',
    description: 'Asset valuation and depreciation analysis for accounting purposes',
    icon: FileText,
    color: 'purple',
  },
];

export default function Reports() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Reports & Analytics</h1>
        <p className="text-slate-600 mt-1">Generate and export comprehensive reports</p>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2">Quick Export</h2>
            <p className="text-blue-100">Generate a comprehensive report for the selected period</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
              <Calendar className="w-5 h-5" />
              <select className="bg-transparent border-none text-white focus:outline-none">
                <option className="text-slate-900">Last 7 days</option>
                <option className="text-slate-900">Last 30 days</option>
                <option className="text-slate-900">Last 90 days</option>
                <option className="text-slate-900">Custom Range</option>
              </select>
            </div>
            <BrandButton size="lg" variant="outline" style={{ backgroundColor: '#ffffff' }}>
              <Download className="w-5 h-5" />
              Export All Data
            </BrandButton>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTemplates.map((template) => {
          const Icon = template.icon;
          const iconColorClass =
            template.color === 'blue' ? 'bg-blue-100' :
            template.color === 'green' ? 'bg-green-100' :
            template.color === 'amber' ? 'bg-amber-100' :
            'bg-purple-100';
          const iconTextClass =
            template.color === 'blue' ? 'text-blue-600' :
            template.color === 'green' ? 'text-green-600' :
            template.color === 'amber' ? 'text-amber-600' :
            'text-purple-600';
          return (
            <div key={template.id} className="bg-white rounded-lg border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${iconColorClass}`}>
                    <Icon className={`w-6 h-6 ${iconTextClass}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-slate-900 mb-1">{template.name}</h3>
                    <p className="text-sm text-slate-600">{template.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-4 border-t border-slate-200">
                  <BrandButton className="flex-1">
                    <FileText className="w-4 h-4" />
                    Generate PDF
                  </BrandButton>
                  <BrandButton className="flex-1" variant="secondary">
                    <Download className="w-4 h-4" />
                    Export Excel
                  </BrandButton>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h2 className="font-semibold text-lg mb-4">Assignment Trends (6 Months)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={assignmentTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <h2 className="font-semibold text-lg mb-4">Inventory Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={inventoryByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {inventoryByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h2 className="font-semibold text-lg">Recent Generated Reports</h2>
        </div>
        <div className="divide-y divide-slate-200">
          {[
            { name: 'Q1 2026 Inventory Summary', date: '2026-04-15', size: '2.4 MB', type: 'PDF' },
            { name: 'March Asset Assignments', date: '2026-04-01', size: '1.8 MB', type: 'Excel' },
            { name: 'Vehicle Fleet Condition Report', date: '2026-03-28', size: '3.1 MB', type: 'PDF' },
          ].map((report, index) => (
            <div key={index} className="p-4 hover:bg-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">{report.name}</p>
                  <p className="text-sm text-slate-600">
                    {new Date(report.date).toLocaleDateString()} • {report.size} • {report.type}
                  </p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
