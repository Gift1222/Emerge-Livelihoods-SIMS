import { useState } from 'react';
import { Search, Plus, AlertTriangle, CheckCircle2, AlertCircle } from 'lucide-react';
import { mockConditionChecks } from '../lib/mockData';
import BrandButton from '../components/BrandButton';

export default function Condition() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredChecks = mockConditionChecks.filter(check =>
    check.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    check.inspector.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getConditionColor = (rating: string) => {
    switch (rating) {
      case 'Excellent':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Good':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Fair':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Poor':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Damaged':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getConditionIcon = (rating: string) => {
    switch (rating) {
      case 'Excellent':
      case 'Good':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'Fair':
        return <AlertCircle className="w-5 h-5" />;
      case 'Poor':
      case 'Damaged':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <AlertCircle className="w-5 h-5" />;
    }
  };

  const conditionStats = {
    excellent: mockConditionChecks.filter(c => c.conditionRating === 'Excellent').length,
    good: mockConditionChecks.filter(c => c.conditionRating === 'Good').length,
    fair: mockConditionChecks.filter(c => c.conditionRating === 'Fair').length,
    poor: mockConditionChecks.filter(c => c.conditionRating === 'Poor').length,
    damaged: mockConditionChecks.filter(c => c.conditionRating === 'Damaged').length,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Condition Monitoring</h1>
          <p className="text-slate-600 mt-1">Track asset condition checks and maintenance</p>
        </div>
        <BrandButton>
          <Plus className="w-4 h-4" />
          New Condition Check
        </BrandButton>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white p-6 rounded-lg border border-green-200">
          <p className="text-sm text-slate-600 mb-1">Excellent</p>
          <p className="text-3xl font-bold text-green-600">{conditionStats.excellent}</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-blue-200">
          <p className="text-sm text-slate-600 mb-1">Good</p>
          <p className="text-3xl font-bold text-blue-600">{conditionStats.good}</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-amber-200">
          <p className="text-sm text-slate-600 mb-1">Fair</p>
          <p className="text-3xl font-bold text-amber-600">{conditionStats.fair}</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-orange-200">
          <p className="text-sm text-slate-600 mb-1">Poor</p>
          <p className="text-3xl font-bold text-orange-600">{conditionStats.poor}</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-red-200">
          <p className="text-sm text-slate-600 mb-1">Damaged</p>
          <p className="text-3xl font-bold text-red-600">{conditionStats.damaged}</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg border border-slate-200">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by item or inspector..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredChecks.map((check) => (
          <div key={check.checkId} className="bg-white rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-slate-900 mb-2">{check.itemName}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Inspector</p>
                      <p className="text-sm font-medium text-slate-700">{check.inspector}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Check Date</p>
                      <p className="text-sm font-medium text-slate-700">
                        {new Date(check.checkDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Check ID</p>
                      <p className="text-sm font-mono text-slate-700">{check.checkId}</p>
                    </div>
                  </div>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${getConditionColor(check.conditionRating)}`}>
                  {getConditionIcon(check.conditionRating)}
                  <span className="font-semibold">{check.conditionRating}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <p className="text-xs text-slate-500 mb-2">Notes</p>
                <p className="text-sm text-slate-700">{check.notes}</p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4">
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  View Full Report
                </button>
                <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 text-sm font-medium">
                  Schedule Maintenance
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          Scheduled Checks Due
        </h3>
        <div className="space-y-2">
          <div className="bg-white p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-900">Toyota Hilux Fleet - Monthly Inspection</p>
                <p className="text-sm text-slate-600">8 vehicles due for inspection</p>
              </div>
              <span className="text-sm text-amber-600 font-medium">Due in 2 days</span>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-900">IT Equipment - Quarterly Audit</p>
                <p className="text-sm text-slate-600">45 items pending review</p>
              </div>
              <span className="text-sm text-red-600 font-medium">Overdue by 1 day</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
