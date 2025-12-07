import React from 'react';
import { MOCK_SESSIONS } from '../constants';
import { Clock, MapPin, Users, Video } from 'lucide-react';

interface ScheduleProps {
  isOffline: boolean;
}

const Schedule: React.FC<ScheduleProps> = ({ isOffline }) => {
  return (
    <div className="space-y-6">
       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Schedule</h2>
          <p className="text-slate-500 text-sm">Manage classes, trainers, and resource allocation.</p>
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm">
             + Create Session
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Column (Simplified List for this demo) */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-semibold text-slate-800 mb-2">Today's Sessions</h3>
          {MOCK_SESSIONS.map((session) => (
             <div key={session.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                   <div className="flex flex-col items-center justify-center w-14 h-14 bg-slate-100 rounded-lg text-slate-700">
                      <span className="text-xs font-bold uppercase">{session.time.split(' ')[1]}</span>
                      <span className="text-lg font-bold">{session.time.split(' ')[0]}</span>
                   </div>
                   <div>
                      <h4 className="font-bold text-slate-900">{session.title}</h4>
                      <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                        <span className="flex items-center gap-1"><Users size={12}/> {session.trainer}</span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <span className="flex items-center gap-1"><Clock size={12}/> {session.duration} min</span>
                      </p>
                      {session.type === 'HybridStream' && (
                        <span className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-700">
                          <Video size={10} /> Hybrid Stream
                        </span>
                      )}
                   </div>
                </div>
                
                <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 sm:gap-1">
                   <div className="flex items-center gap-1 text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded">
                     <MapPin size={12} /> {session.location}
                   </div>
                   <div className="text-xs font-medium">
                     <span className={session.enrolled >= session.capacity ? 'text-rose-600' : 'text-emerald-600'}>
                       {session.enrolled}/{session.capacity} Filled
                     </span>
                   </div>
                   <button className="text-xs text-blue-600 hover:underline">Manage</button>
                </div>
             </div>
          ))}
        </div>

        {/* Resource Conflict Widget */}
        <div className="space-y-6">
           <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4">Resource Status</h3>
              <div className="space-y-4">
                 <div className="flex items-center justify-between text-sm">
                   <span className="text-slate-600">Studio A</span>
                   <span className="text-rose-600 font-medium text-xs">Booked 06:00 - 10:00</span>
                 </div>
                 <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-rose-500 h-full w-3/4"></div>
                 </div>
                 
                 <div className="flex items-center justify-between text-sm pt-2">
                   <span className="text-slate-600">Studio B</span>
                   <span className="text-emerald-600 font-medium text-xs">Available</span>
                 </div>
                 <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-1/4"></div>
                 </div>
              </div>
           </div>

           <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
             <h3 className="font-bold text-blue-900 text-sm mb-2">Automated Conflict Check</h3>
             <p className="text-xs text-blue-700 mb-3">
               No double bookings detected for the next 48 hours. Drag-and-drop optimization is active.
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
