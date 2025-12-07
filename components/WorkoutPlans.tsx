
import React, { useState } from 'react';
import { 
  BookOpen, 
  Dumbbell, 
  Flame, 
  Clock, 
  CalendarDays, 
  ChevronRight, 
  Info,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  PlayCircle,
  Check
} from 'lucide-react';
import { MOCK_WORKOUTS } from '../constants';
import { WorkoutPlan, Exercise } from '../types';

interface WorkoutPlansProps {
  isOffline: boolean;
}

const WorkoutPlans: React.FC<WorkoutPlansProps> = ({ isOffline }) => {
  const [activeTab, setActiveTab] = useState<'plans' | 'guide'>('plans');
  const [selectedPlan, setSelectedPlan] = useState<WorkoutPlan | null>(null);

  const getLevelColor = (level: string) => {
    switch(level) {
      case 'Beginner': return 'bg-emerald-100 text-emerald-700';
      case 'Intermediate': return 'bg-amber-100 text-amber-700';
      case 'Advanced': return 'bg-rose-100 text-rose-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getGoalIcon = (goal: string) => {
    switch(goal) {
      case 'Weight Loss': return <Flame size={16} className="text-rose-500" />;
      case 'Muscle Building': return <Dumbbell size={16} className="text-blue-500" />;
      default: return <ActivityIcon />;
    }
  };

  const ActivityIcon = () => <div className="w-4 h-4 rounded-full border-2 border-emerald-500" />;

  const renderPlans = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_WORKOUTS.map((plan) => (
          <div 
            key={plan.id} 
            className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all cursor-pointer group flex flex-col"
            onClick={() => setSelectedPlan(plan)}
          >
            <div className="p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide ${getLevelColor(plan.level)}`}>
                  {plan.level}
                </span>
                <span className="text-slate-400 group-hover:text-indigo-600 transition-colors">
                  <ChevronRight size={20} />
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.title}</h3>
              <p className="text-sm text-slate-500 line-clamp-2 mb-4">{plan.description}</p>
              
              <div className="flex items-center gap-4 text-xs text-slate-600 font-medium">
                <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded">
                   {getGoalIcon(plan.goal)}
                   {plan.goal}
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded">
                   <Clock size={14} />
                   {plan.durationWeeks} Weeks
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-between items-center">
               <span className="text-xs font-semibold text-slate-500">{plan.daysPerWeek} Days / Week</span>
               <span className="text-xs font-bold text-indigo-600 group-hover:underline">View Routine</span>
            </div>
          </div>
        ))}
        
        {/* Create New Placeholder */}
        <div className="border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center p-6 text-slate-400 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all cursor-pointer min-h-[250px]">
           <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-indigo-100">
             <Dumbbell size={24} />
           </div>
           <p className="font-bold">Create Custom Plan</p>
           <p className="text-xs mt-1">Design a new routine for members</p>
        </div>
      </div>
    </div>
  );

  const renderGuide = () => (
    <div className="max-w-4xl mx-auto space-y-8">
       <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-xl p-6 md:p-8">
          <h3 className="text-2xl font-bold text-emerald-900 mb-4 flex items-center gap-3">
             <BookOpen className="text-emerald-600" /> 
             Gym Beginner's Guide 101
          </h3>
          <p className="text-emerald-800 leading-relaxed mb-6">
             Welcome to the gym! Starting your fitness journey can be intimidating, but understanding the basics will boost your confidence and safety. Here is everything you need to know before your first workout.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-white/60 p-4 rounded-lg">
                <h4 className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                   <CheckCircle2 size={16} /> Gym Etiquette
                </h4>
                <ul className="list-disc list-inside text-sm text-emerald-800 space-y-1">
                   <li>Always re-rack your weights after use.</li>
                   <li>Wipe down equipment with a towel after sweating on it.</li>
                   <li>Don't hog equipment while looking at your phone.</li>
                   <li>Give people space while they are lifting.</li>
                </ul>
             </div>
             <div className="bg-white/60 p-4 rounded-lg">
                <h4 className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                   <AlertTriangle size={16} /> Safety First
                </h4>
                <ul className="list-disc list-inside text-sm text-emerald-800 space-y-1">
                   <li>Warm up for 5-10 minutes before lifting.</li>
                   <li>Start with light weights to perfect your form.</li>
                   <li>Ask a trainer if you are unsure how to use a machine.</li>
                   <li>Stay hydrated throughout your session.</li>
                </ul>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
             <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">Common Vocabulary</h3>
             <div className="space-y-4">
                {[
                  { term: 'Reps (Repetitions)', def: 'The number of times you perform a specific exercise movement.' },
                  { term: 'Sets', def: 'A group of repetitions done back-to-back without rest.' },
                  { term: 'Rest Period', def: 'Time taken to recover between sets (usually 30s to 2 mins).' },
                  { term: 'Spotter', def: 'Someone who watches over you to ensure safety during heavy lifts.' },
                  { term: 'HIIT', def: 'High Intensity Interval Training - short bursts of intense effort.' },
                ].map((item, i) => (
                   <div key={i}>
                      <span className="font-bold text-indigo-700 text-sm block">{item.term}</span>
                      <span className="text-slate-600 text-sm">{item.def}</span>
                   </div>
                ))}
             </div>
          </div>
          
          <div>
             <h3 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">What to Bring</h3>
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <ul className="space-y-3">
                   {['Water Bottle', 'Towel', 'Comfortable Shoes', 'Headphones (Optional)', 'Padlock (for locker)'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-700 text-sm">
                         <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                           <Check size={12} />
                         </div>
                         {item}
                      </li>
                   ))}
                </ul>
             </div>
          </div>
       </div>
    </div>
  );

  const ExerciseRow: React.FC<{ ex: Exercise }> = ({ ex }) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasInstructions = ex.detailedInstructions && ex.detailedInstructions.length > 0;

    return (
      <React.Fragment>
        <tr 
          className={`hover:bg-slate-50 transition-colors ${hasInstructions ? 'cursor-pointer' : ''}`}
          onClick={() => hasInstructions && setIsOpen(!isOpen)}
        >
          <td className="px-6 py-4">
             <div className="flex items-center gap-2">
                {hasInstructions && (
                  <span className="text-slate-400">
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </span>
                )}
                <span className="font-semibold text-slate-800">{ex.name}</span>
                {ex.videoUrl && <PlayCircle size={14} className="text-indigo-500 ml-1" />} 
             </div>
          </td>
          <td className="px-6 py-4 text-slate-600">{ex.sets}</td>
          <td className="px-6 py-4 text-slate-600">{ex.reps}</td>
          <td className="px-6 py-4 text-slate-500 italic text-xs">{ex.notes}</td>
        </tr>
        {isOpen && hasInstructions && (
          <tr className="bg-slate-50/50">
            <td colSpan={4} className="px-6 py-4">
              <div className="bg-indigo-50/50 border border-indigo-100 rounded-lg p-4 ml-6">
                
                <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1">
                        <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wide mb-2 flex items-center gap-2">
                        <Info size={14} /> Detailed Instructions
                        </h4>
                        <ol className="list-decimal list-inside space-y-1 text-sm text-slate-700">
                        {ex.detailedInstructions?.map((step, idx) => (
                            <li key={idx} className="leading-relaxed pl-1 marker:text-indigo-500 marker:font-bold">
                            {step}
                            </li>
                        ))}
                        </ol>
                    </div>

                    <div className="w-full md:w-1/3 shrink-0">
                        <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wide mb-2 flex items-center gap-2">
                            <PlayCircle size={14} /> Demonstration
                        </h4>
                        {ex.videoUrl ? (
                            <div className="rounded-lg overflow-hidden shadow-sm border border-slate-200 bg-black">
                                <video 
                                    src={ex.videoUrl} 
                                    controls 
                                    className="w-full aspect-video object-cover" 
                                    poster="https://placehold.co/600x400/e2e8f0/64748b?text=Video+Preview"
                                />
                            </div>
                        ) : (
                            <div className="w-full aspect-video bg-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-400 border border-slate-300">
                                <PlayCircle size={32} className="mb-2 opacity-50" />
                                <span className="text-xs font-medium">No video available</span>
                            </div>
                        )}
                    </div>
                </div>

              </div>
            </td>
          </tr>
        )}
      </React.Fragment>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Workout Plans & Learning</h2>
          <p className="text-slate-500 text-sm">Access training routines and beginner resources.</p>
        </div>
        
        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-lg">
           <button 
             onClick={() => { setActiveTab('plans'); setSelectedPlan(null); }}
             className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'plans' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
           >
             Workout Plans
           </button>
           <button 
             onClick={() => { setActiveTab('guide'); setSelectedPlan(null); }}
             className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'guide' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
           >
             Beginner's Guide
           </button>
        </div>
      </div>

      {activeTab === 'plans' && !selectedPlan && renderPlans()}
      {activeTab === 'guide' && !selectedPlan && renderGuide()}

      {/* Plan Detail View */}
      {selectedPlan && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden animate-in fade-in duration-200">
           <div className="p-6 border-b border-slate-100 bg-slate-50 flex justify-between items-start">
              <div>
                 <button 
                   onClick={() => setSelectedPlan(null)} 
                   className="text-sm text-indigo-600 hover:underline mb-2 flex items-center gap-1"
                 >
                   &larr; Back to Plans
                 </button>
                 <h2 className="text-2xl font-bold text-slate-900">{selectedPlan.title}</h2>
                 <p className="text-slate-500 mt-1">{selectedPlan.description}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                 <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${getLevelColor(selectedPlan.level)}`}>
                    {selectedPlan.level}
                 </span>
                 <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                    <CalendarDays size={14} /> {selectedPlan.durationWeeks} Weeks
                 </span>
              </div>
           </div>
           
           <div className="p-0">
              <table className="w-full text-left text-sm">
                 <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                    <tr>
                       <th className="px-6 py-4">Exercise</th>
                       <th className="px-6 py-4">Sets</th>
                       <th className="px-6 py-4">Reps</th>
                       <th className="px-6 py-4">Notes</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                    {selectedPlan.exercises.map((ex, idx) => (
                       <ExerciseRow key={idx} ex={ex} />
                    ))}
                 </tbody>
              </table>
           </div>
           
           <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                 Start This Plan
              </button>
           </div>
        </div>
      )}

    </div>
  );
};

export default WorkoutPlans;
