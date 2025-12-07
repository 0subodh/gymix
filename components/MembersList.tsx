import React from 'react';
import { Search, Filter, MoreVertical, AlertCircle, CheckCircle2 } from 'lucide-react';
import { MOCK_MEMBERS } from '../constants';
import { MemberStatus, RiskLevel } from '../types';

interface MembersListProps {
  isOffline: boolean;
}

const MembersList: React.FC<MembersListProps> = ({ isOffline }) => {
  const getRiskColor = (level: RiskLevel) => {
    switch(level) {
      case RiskLevel.Critical: return 'text-rose-600 bg-rose-50 border-rose-200';
      case RiskLevel.High: return 'text-amber-600 bg-amber-50 border-amber-200';
      case RiskLevel.Medium: return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    }
  };

  const getStatusColor = (status: MemberStatus) => {
    switch(status) {
      case MemberStatus.Active: return 'text-emerald-700 bg-emerald-100';
      case MemberStatus.Pending: return 'text-blue-700 bg-blue-100';
      case MemberStatus.Frozen: return 'text-slate-700 bg-slate-200';
      case MemberStatus.Expired: return 'text-rose-700 bg-rose-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h2 className="text-2xl font-bold text-slate-900">Members</h2>
           <p className="text-slate-500 text-sm">Manage subscriptions, track risk, and handle onboarding.</p>
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2">
             <Filter size={16} /> Filter
           </button>
           <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm">
             Add Member
           </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
        <Search className="text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Search by name, phone, or member ID..." 
          className="flex-1 outline-none text-sm text-slate-700 placeholder:text-slate-400"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Member Info</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Plan</th>
                <th className="px-6 py-4">Churn Risk Score</th>
                <th className="px-6 py-4">Last Visit</th>
                <th className="px-6 py-4">Balance</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_MEMBERS.map((member) => (
                <tr key={member.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">{member.name}</div>
                        <div className="text-xs text-slate-500">{member.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{member.plan}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <span className={`px-2 py-1 rounded text-xs font-bold border ${getRiskColor(member.riskLevel)}`}>
                         {member.churnRiskScore}%
                       </span>
                       {member.riskLevel === RiskLevel.Critical && (
                         <AlertCircle size={14} className="text-rose-500" />
                       )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{member.lastVisit}</td>
                  <td className="px-6 py-4">
                    {member.outstandingBalance > 0 ? (
                      <span className="text-rose-600 font-medium">₹{member.outstandingBalance}</span>
                    ) : (
                      <span className="text-slate-400 flex items-center gap-1"><CheckCircle2 size={14}/> Paid</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600 p-2">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center text-xs text-slate-500">
           <span>Showing 5 of 1,245 members</span>
           <div className="flex gap-2">
             <button className="px-3 py-1 border border-slate-300 rounded bg-white hover:bg-slate-50 disabled:opacity-50">Previous</button>
             <button className="px-3 py-1 border border-slate-300 rounded bg-white hover:bg-slate-50">Next</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MembersList;
