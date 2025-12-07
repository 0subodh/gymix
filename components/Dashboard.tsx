import React from 'react';
import { Users, TrendingUp, AlertTriangle, IndianRupee } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  Legend
} from 'recharts';

interface DashboardProps {
  isOffline: boolean;
}

const dataRevenue = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

const dataAttendance = [
  { name: '6am', count: 45 },
  { name: '9am', count: 30 },
  { name: '12pm', count: 20 },
  { name: '3pm', count: 25 },
  { name: '6pm', count: 80 },
  { name: '9pm', count: 50 },
];

const StatCard: React.FC<{ 
  title: string; 
  value: string; 
  trend: string; 
  icon: React.ReactNode; 
  color: string;
}> = ({ title, value, trend, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-lg ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
        {icon}
      </div>
      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${trend.includes('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
        {trend}
      </span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ isOffline }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Admin Dashboard</h2>
          <p className="text-slate-500 text-sm mt-1">Overview of your gym's performance and operational health.</p>
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
             Export Report
           </button>
           <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm">
             + New Member
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Active Members" 
          value="1,245" 
          trend="+12% vs last month" 
          icon={<Users className="text-blue-600" size={24} />} 
          color="bg-blue-500"
        />
        <StatCard 
          title="Monthly Revenue" 
          value="₹12.4L" 
          trend="+8.2% vs last month" 
          icon={<IndianRupee className="text-emerald-600" size={24} />} 
          color="bg-emerald-500"
        />
        <StatCard 
          title="High Risk Churn" 
          value="48" 
          trend="-2.4% vs last month" 
          icon={<AlertTriangle className="text-amber-600" size={24} />} 
          color="bg-amber-500"
        />
        <StatCard 
          title="Avg. Daily Visits" 
          value="320" 
          trend="+5% vs last week" 
          icon={<TrendingUp className="text-purple-600" size={24} />} 
          color="bg-purple-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Revenue Overview (Weekly)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataRevenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                />
                <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Peak Attendance Hours</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dataAttendance}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#8b5cf6" strokeWidth={3} dot={{r: 4, fill: '#8b5cf6', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* AI Churn Insight Teaser */}
      {!isOffline && (
        <div className="bg-gradient-to-r from-indigo-900 to-slate-900 rounded-xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
             <div>
               <div className="flex items-center gap-2 mb-2">
                 <span className="bg-indigo-500/30 text-indigo-200 text-xs font-bold px-2 py-1 rounded border border-indigo-400/30">AI PREDICTION</span>
               </div>
               <h3 className="text-xl font-bold">Churn Risk Alert: 12 High-Value Members</h3>
               <p className="text-slate-300 mt-2 max-w-xl text-sm leading-relaxed">
                 Our predictive model (Random Forest, PR-AUC 0.94) has identified 12 Platinum tier members showing early signs of churn. Immediate intervention recommended.
               </p>
             </div>
             <button className="bg-white text-slate-900 hover:bg-indigo-50 px-5 py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-lg">
               View Risk Report
             </button>
          </div>
          {/* Decorative background element */}
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
