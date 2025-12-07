import React, { useState } from 'react';
import { 
  Users, 
  Star, 
  UserPlus, 
  MoreVertical, 
  Dumbbell, 
  Mail, 
  Phone,
  CheckCircle2
} from 'lucide-react';
import { MOCK_TRAINERS, MOCK_MEMBERS } from '../constants';
import { Trainer, Member } from '../types';

interface TrainerManagementProps {
  isOffline: boolean;
}

const TrainerManagement: React.FC<TrainerManagementProps> = ({ isOffline }) => {
  const [selectedTrainerId, setSelectedTrainerId] = useState<string | null>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assignSearch, setAssignSearch] = useState('');

  const activeTrainers = MOCK_TRAINERS.filter(t => t.status === 'Active').length;
  const totalClients = MOCK_TRAINERS.reduce((acc, curr) => acc + curr.activeClients, 0);

  const handleAssignClick = (trainerId: string) => {
    setSelectedTrainerId(trainerId);
    setShowAssignModal(true);
  };

  const closeModal = () => {
    setShowAssignModal(false);
    setSelectedTrainerId(null);
    setAssignSearch('');
  };

  const getStatusColor = (status: Trainer['status']) => {
    switch (status) {
      case 'Active': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Busy': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'On Leave': return 'bg-slate-100 text-slate-700 border-slate-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6 relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Trainers & Staff</h2>
          <p className="text-slate-500 text-sm">Manage roster, assign personal trainers, and track performance.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm flex items-center gap-2">
            <UserPlus size={16} /> Add Trainer
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
             <Dumbbell size={24} />
           </div>
           <div>
             <p className="text-slate-500 text-xs font-semibold uppercase tracking-wide">Total Trainers</p>
             <p className="text-xl font-bold text-slate-900">{MOCK_TRAINERS.length}</p>
           </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
             <CheckCircle2 size={24} />
           </div>
           <div>
             <p className="text-slate-500 text-xs font-semibold uppercase tracking-wide">Active Staff</p>
             <p className="text-xl font-bold text-slate-900">{activeTrainers}</p>
           </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
             <Users size={24} />
           </div>
           <div>
             <p className="text-slate-500 text-xs font-semibold uppercase tracking-wide">Clients Assigned</p>
             <p className="text-xl font-bold text-slate-900">{totalClients}</p>
           </div>
        </div>
      </div>

      {/* Trainers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_TRAINERS.map((trainer) => (
          <div key={trainer.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-lg border-2 border-white shadow-sm">
                    {trainer.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{trainer.name}</h3>
                    <p className="text-xs text-slate-500">{trainer.specialization}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(trainer.status)}`}>
                  {trainer.status}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                 <div className="bg-slate-50 p-2 rounded-lg text-center">
                    <span className="block text-xl font-bold text-slate-800">{trainer.activeClients}</span>
                    <span className="text-[10px] text-slate-500 font-medium uppercase">Active Clients</span>
                 </div>
                 <div className="bg-slate-50 p-2 rounded-lg text-center">
                    <div className="flex items-center justify-center gap-1 text-slate-800">
                      <span className="text-xl font-bold">{trainer.rating}</span>
                      <Star size={14} className="fill-amber-400 text-amber-400" />
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium uppercase">Avg Rating</span>
                 </div>
              </div>

              <div className="space-y-2">
                 <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Mail size={14} />
                    <span className="truncate">{trainer.email}</span>
                 </div>
                 <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Dumbbell size={14} />
                    <span>{trainer.totalSessions} Sessions Completed</span>
                 </div>
              </div>
            </div>
            
            <div className="bg-slate-50 p-4 border-t border-slate-100 flex items-center gap-3">
               <button 
                 onClick={() => handleAssignClick(trainer.id)}
                 className="flex-1 bg-white border border-slate-300 text-slate-700 py-2 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors"
               >
                 Assign Client
               </button>
               <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">
                 <MoreVertical size={18} />
               </button>
            </div>
          </div>
        ))}
      </div>

      {/* Assign Modal (Mock) */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-5 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">Assign Client to Trainer</h3>
              <p className="text-sm text-slate-500">
                Assigning to: <span className="font-medium text-blue-600">{MOCK_TRAINERS.find(t => t.id === selectedTrainerId)?.name}</span>
              </p>
            </div>
            <div className="p-5">
               <label className="block text-sm font-medium text-slate-700 mb-2">Select Member</label>
               <input 
                 type="text" 
                 placeholder="Search member..." 
                 className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                 value={assignSearch}
                 onChange={(e) => setAssignSearch(e.target.value)}
               />
               
               <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                 {MOCK_MEMBERS
                   .filter(m => m.name.toLowerCase().includes(assignSearch.toLowerCase()))
                   .map(member => (
                   <button 
                     key={member.id}
                     className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-blue-300 hover:bg-blue-50 transition-all text-left group"
                     onClick={() => {
                        alert(`Assigned ${member.name} to trainer!`);
                        closeModal();
                     }}
                   >
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                            {member.name.charAt(0)}
                         </div>
                         <div>
                            <p className="text-sm font-medium text-slate-900 group-hover:text-blue-800">{member.name}</p>
                            <p className="text-xs text-slate-500">{member.plan}</p>
                         </div>
                      </div>
                      <div className="text-xs text-slate-400 group-hover:text-blue-600">Select</div>
                   </button>
                 ))}
               </div>
            </div>
            <div className="p-5 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
               <button 
                 onClick={closeModal}
                 className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
               >
                 Cancel
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainerManagement;