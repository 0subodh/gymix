import React, { useState } from 'react';
import { FileText, Download, IndianRupee, ShieldCheck, AlertOctagon } from 'lucide-react';
import { MOCK_INVOICES, MOCK_COMPLIANCE } from '../constants';

interface FinancialProps {
  isOffline: boolean;
}

const FinancialCompliance: React.FC<FinancialProps> = ({ isOffline }) => {
  const [activeTab, setActiveTab] = useState<'invoices' | 'compliance'>('invoices');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Financial & Compliance</h2>
          <p className="text-slate-500 text-sm">GST automation, Payroll compliance (PF/ESI), and Billing.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('invoices')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'invoices'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            Invoices & Revenue
          </button>
          <button
            onClick={() => setActiveTab('compliance')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'compliance'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            Regulatory Compliance (GST/PF/ESI)
          </button>
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'invoices' ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
            <h3 className="font-semibold text-slate-800">Recent Transactions</h3>
            <button className="text-sm text-blue-600 hover:underline flex items-center gap-1">
              <Download size={14} /> Export GSTR-1 Data
            </button>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 font-medium">Invoice ID</th>
                <th className="px-6 py-3 font-medium">Member</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Type</th>
                <th className="px-6 py-3 font-medium">Amount</th>
                <th className="px-6 py-3 font-medium">GST (18%)</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_INVOICES.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-700">{inv.id}</td>
                  <td className="px-6 py-4">{inv.memberName}</td>
                  <td className="px-6 py-4 text-slate-500">{inv.date}</td>
                  <td className="px-6 py-4 text-slate-500">{inv.type}</td>
                  <td className="px-6 py-4 font-semibold">₹{inv.amount.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4 text-slate-500">₹{inv.gstAmount.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      inv.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' :
                      inv.status === 'Overdue' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                 <div className="p-2 bg-blue-100 rounded text-blue-600">
                    <ShieldCheck size={20} />
                 </div>
                 <h3 className="font-bold text-slate-800">Compliance Status</h3>
              </div>
              <p className="text-sm text-slate-500 mb-6">
                Automated calculation and filing status for mandatory statutory deductions.
              </p>
              
              <div className="space-y-4">
                {MOCK_COMPLIANCE.map((rec) => (
                  <div key={rec.id} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:bg-slate-50">
                     <div className="flex items-center gap-3">
                       <div className={`w-2 h-2 rounded-full ${rec.status === 'Filed' ? 'bg-emerald-500' : rec.status === 'Overdue' ? 'bg-rose-500' : 'bg-amber-500'}`}></div>
                       <div>
                         <p className="font-semibold text-sm text-slate-800">{rec.type} Filing</p>
                         <p className="text-xs text-slate-500">{rec.period}</p>
                       </div>
                     </div>
                     <div className="text-right">
                       <p className="font-medium text-sm">₹{rec.amount.toLocaleString('en-IN')}</p>
                       <span className={`text-xs ${rec.status === 'Filed' ? 'text-emerald-600' : rec.status === 'Overdue' ? 'text-rose-600' : 'text-amber-600'}`}>
                         {rec.status}
                       </span>
                     </div>
                  </div>
                ))}
              </div>
           </div>

           <div className="bg-slate-900 rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <AlertOctagon className="text-rose-400" size={20} />
                  <h3 className="font-bold">Risk Alert System</h3>
                </div>
                <div className="space-y-4">
                   <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                      <p className="text-sm font-medium text-rose-300">PF Payment Overdue</p>
                      <p className="text-xs text-slate-400 mt-1">Oct 2023 payment for 4 scheduled employees is overdue by 2 days. Penalty risk detected.</p>
                      <button className="mt-3 text-xs bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded transition-colors">
                        Resolve Now
                      </button>
                   </div>
                   <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                      <p className="text-sm font-medium text-amber-300">GST Input Credit Mismatch</p>
                      <p className="text-xs text-slate-400 mt-1">Potential mismatch of ₹4,500 in 2B vs Purchase Register.</p>
                      <button className="mt-3 text-xs bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded transition-colors">
                        View Report
                      </button>
                   </div>
                </div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default FinancialCompliance;
