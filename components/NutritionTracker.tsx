
import React, { useState, useRef } from 'react';
import { 
  Upload, 
  Camera, 
  Loader2, 
  Utensils, 
  Flame, 
  Wheat, 
  Droplet, 
  Beef, 
  AlertCircle,
  Clock,
  PlusCircle,
  Calendar,
  ChevronRight,
  Sun,
  Moon,
  Coffee,
  Check,
  User
} from 'lucide-react';
import { analyzeFoodImage } from '../services/geminiService';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { MOCK_FOOD_LOG, MOCK_MEMBERS } from '../constants';
import { FoodLogEntry } from '../types';

interface NutritionTrackerProps {
  isOffline: boolean;
}

interface AnalysisResult {
  foodName: string;
  calories: number;
  macros: {
    protein: string;
    carbs: string;
    fat: string;
  };
  breakdown: string[];
  healthTip: string;
}

const NutritionTracker: React.FC<NutritionTrackerProps> = ({ isOffline }) => {
  const [selectedMemberId, setSelectedMemberId] = useState<string>(MOCK_MEMBERS[0].id);
  const [logs, setLogs] = useState<FoodLogEntry[]>(MOCK_FOOD_LOG);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedMember = MOCK_MEMBERS.find(m => m.id === selectedMemberId);
  const memberLogs = logs.filter(log => log.memberId === selectedMemberId);

  // Stats Calculation
  const dailyGoal = 2200;
  const totalCalories = memberLogs.reduce((acc, curr) => acc + curr.calories, 0);
  const totalProtein = memberLogs.reduce((acc, curr) => acc + curr.macros.protein, 0);
  const totalCarbs = memberLogs.reduce((acc, curr) => acc + curr.macros.carbs, 0);
  const totalFat = memberLogs.reduce((acc, curr) => acc + curr.macros.fat, 0);

  const remainingCalories = dailyGoal - totalCalories;
  const progressPercent = Math.min(100, (totalCalories / dailyGoal) * 100);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage || isOffline) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      // Extract base64 data
      const base64Data = selectedImage.split(',')[1];
      const mimeType = selectedImage.split(';')[0].split(':')[1];

      const jsonString = await analyzeFoodImage(base64Data, mimeType);
      
      const cleanedJson = jsonString.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsedResult = JSON.parse(cleanedJson);
      
      setResult(parsedResult);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze image. Please try again or use a clearer photo.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveToLog = () => {
    if (!result) return;
    
    // Parse macros from string "40g" to number 40
    const p = parseInt(result.macros.protein) || 0;
    const c = parseInt(result.macros.carbs) || 0;
    const f = parseInt(result.macros.fat) || 0;

    // Determine meal type based on current time
    const hour = new Date().getHours();
    let mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack' = 'Snack';
    if (hour < 11) mealType = 'Breakfast';
    else if (hour < 16) mealType = 'Lunch';
    else if (hour < 21) mealType = 'Dinner';

    const newEntry: FoodLogEntry = {
      id: Date.now().toString(),
      memberId: selectedMemberId,
      timestamp: Date.now().toString(),
      mealType,
      foodName: result.foodName,
      calories: result.calories,
      macros: { protein: p, carbs: c, fat: f },
      imageUrl: selectedImage || undefined
    };

    setLogs(prev => [newEntry, ...prev]); // Add to top
    setResult(null);
    setSelectedImage(null);
  };

  const getMacroData = () => [
    { name: 'Protein', value: totalProtein, color: '#3b82f6' },
    { name: 'Carbs', value: totalCarbs, color: '#10b981' },
    { name: 'Fat', value: totalFat, color: '#f59e0b' },
  ];

  const getHistoryData = () => [
    { day: 'Mon', cal: 1800 },
    { day: 'Tue', cal: 2100 },
    { day: 'Wed', cal: 1950 },
    { day: 'Thu', cal: 2300 },
    { day: 'Fri', cal: 2050 },
    { day: 'Sat', cal: totalCalories }, // Today
    { day: 'Sun', cal: 0 },
  ];

  const getMealIcon = (type: string) => {
    switch(type) {
      case 'Breakfast': return <Coffee size={16} className="text-amber-600" />;
      case 'Lunch': return <Sun size={16} className="text-orange-500" />;
      case 'Dinner': return <Moon size={16} className="text-indigo-500" />;
      default: return <Utensils size={16} className="text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Utensils className="text-indigo-600" /> Nutrition Tracker
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Track daily calories and macros for members.
          </p>
        </div>
        
        {/* Member Selector */}
        <div className="bg-white border border-slate-300 rounded-lg p-1 flex items-center gap-2">
           <div className="px-2 text-slate-400">
             <User size={16} />
           </div>
           <select 
             className="bg-transparent text-sm font-medium text-slate-700 outline-none pr-4 cursor-pointer"
             value={selectedMemberId}
             onChange={(e) => setSelectedMemberId(e.target.value)}
           >
             {MOCK_MEMBERS.map(m => (
               <option key={m.id} value={m.id}>{m.name}</option>
             ))}
           </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Dashboard & Logs */}
        <div className="lg:col-span-2 space-y-6">
           {/* Daily Summary Card */}
           <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                 <div>
                    <h3 className="font-bold text-slate-900 text-lg">Daily Summary</h3>
                    <p className="text-xs text-slate-500">Member: <span className="font-semibold text-indigo-600">{selectedMember?.name}</span></p>
                 </div>
                 <div className="text-right">
                    <p className="text-3xl font-bold text-indigo-600">{totalCalories}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase">Consumed</p>
                 </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-xs font-medium mb-1">
                   <span>Progress</span>
                   <span className={remainingCalories < 0 ? 'text-rose-500' : 'text-slate-500'}>
                     {remainingCalories} kcal remaining
                   </span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                   <div 
                     className={`h-full rounded-full transition-all duration-500 ${remainingCalories < 0 ? 'bg-rose-500' : 'bg-indigo-600'}`} 
                     style={{ width: `${progressPercent}%` }}
                   ></div>
                </div>
              </div>

              {/* Macros Row */}
              <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                 <div className="text-center">
                    <p className="text-xs text-slate-400 font-bold uppercase mb-1">Protein</p>
                    <p className="font-bold text-slate-800 text-lg">{totalProtein}g</p>
                    <div className="h-1 w-12 bg-blue-100 rounded-full mx-auto mt-2 overflow-hidden">
                       <div className="h-full bg-blue-500 w-3/4"></div>
                    </div>
                 </div>
                 <div className="text-center">
                    <p className="text-xs text-slate-400 font-bold uppercase mb-1">Carbs</p>
                    <p className="font-bold text-slate-800 text-lg">{totalCarbs}g</p>
                    <div className="h-1 w-12 bg-emerald-100 rounded-full mx-auto mt-2 overflow-hidden">
                       <div className="h-full bg-emerald-500 w-1/2"></div>
                    </div>
                 </div>
                 <div className="text-center">
                    <p className="text-xs text-slate-400 font-bold uppercase mb-1">Fat</p>
                    <p className="font-bold text-slate-800 text-lg">{totalFat}g</p>
                    <div className="h-1 w-12 bg-amber-100 rounded-full mx-auto mt-2 overflow-hidden">
                       <div className="h-full bg-amber-500 w-1/3"></div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Today's Timeline */}
           <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                 <h3 className="font-bold text-slate-900">Today's Timeline</h3>
                 <Calendar size={16} className="text-slate-400" />
              </div>
              <div className="divide-y divide-slate-100">
                 {memberLogs.length === 0 ? (
                    <div className="p-8 text-center text-slate-400 text-sm">No meals logged for {selectedMember?.name} today.</div>
                 ) : (
                    memberLogs.sort((a, b) => Number(b.timestamp) - Number(a.timestamp)).map((log) => {
                      const date = new Date(Number(log.timestamp));
                      const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                      return (
                        <div key={log.id} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                           <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 overflow-hidden border border-slate-200">
                              {log.imageUrl ? (
                                <img src={log.imageUrl} alt={log.foodName} className="w-full h-full object-cover" />
                              ) : (
                                getMealIcon(log.mealType)
                              )}
                           </div>
                           <div className="flex-1 min-w-0">
                              <div className="flex justify-between">
                                 <h4 className="font-semibold text-slate-900 truncate">{log.foodName}</h4>
                                 <span className="font-bold text-indigo-600 text-sm">{log.calories} kcal</span>
                              </div>
                              <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                                 <span className="flex items-center gap-1">
                                    {getMealIcon(log.mealType)} {log.mealType}
                                 </span>
                                 <span>•</span>
                                 <span className="flex items-center gap-1">
                                    <Clock size={10} /> {timeStr}
                                 </span>
                              </div>
                              <div className="flex gap-2 text-[10px] text-slate-400 mt-1">
                                 <span>P: {log.macros.protein}g</span>
                                 <span>C: {log.macros.carbs}g</span>
                                 <span>F: {log.macros.fat}g</span>
                              </div>
                           </div>
                        </div>
                      );
                    })
                 )}
              </div>
           </div>
           
           {/* Weekly Chart */}
           <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 hidden md:block">
              <h3 className="font-bold text-slate-900 mb-6">Calorie Consistency (Last 7 Days)</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={getHistoryData()}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                      <RechartsTooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '8px', border: 'none'}} />
                      <Bar dataKey="cal" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={32} />
                   </BarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>

        {/* Right Column: Add Meal */}
        <div className="space-y-6">
           <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm sticky top-6">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                 <Camera className="text-indigo-600" size={20} /> Add New Meal
              </h3>
              
              {!result ? (
                 <div className="space-y-4">
                    <div 
                      className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center transition-all bg-slate-50 relative overflow-hidden h-48 cursor-pointer ${
                        selectedImage ? 'border-indigo-300' : 'border-slate-300 hover:border-indigo-400'
                      }`}
                      onClick={() => !isAnalyzing && fileInputRef.current?.click()}
                    >
                      {selectedImage ? (
                        <img src={selectedImage} alt="Preview" className="w-full h-full object-cover rounded-lg" />
                      ) : (
                        <div className="text-center">
                          <Upload className="mx-auto text-slate-400 mb-2" />
                          <p className="text-xs text-slate-500">Tap to upload photo</p>
                        </div>
                      )}
                      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileSelect} />
                    </div>

                    <button
                      onClick={handleAnalyze}
                      disabled={!selectedImage || isAnalyzing || isOffline}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-2.5 rounded-lg font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      {isAnalyzing ? <Loader2 className="animate-spin" size={16} /> : <Flame size={16} />}
                      {isAnalyzing ? 'Analyzing...' : 'Calculate Calories'}
                    </button>
                    
                    {isOffline && (
                      <p className="text-xs text-amber-600 flex items-center gap-1 justify-center">
                        <AlertCircle size={12} /> Offline Mode: AI Analysis unavailable
                      </p>
                    )}
                 </div>
              ) : (
                 <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 mb-4">
                       <h4 className="font-bold text-indigo-900 text-lg mb-1">{result.foodName}</h4>
                       <div className="flex items-center gap-2 mb-3">
                          <span className="text-3xl font-bold text-indigo-600">{result.calories}</span>
                          <span className="text-xs font-bold text-indigo-400 uppercase">Kcal</span>
                       </div>
                       
                       <div className="grid grid-cols-3 gap-2 text-center mb-4">
                          <div className="bg-white/60 p-1 rounded">
                             <span className="block text-[10px] text-indigo-400 font-bold uppercase">Protein</span>
                             <span className="block text-sm font-bold text-indigo-800">{result.macros.protein}</span>
                          </div>
                          <div className="bg-white/60 p-1 rounded">
                             <span className="block text-[10px] text-indigo-400 font-bold uppercase">Carbs</span>
                             <span className="block text-sm font-bold text-indigo-800">{result.macros.carbs}</span>
                          </div>
                          <div className="bg-white/60 p-1 rounded">
                             <span className="block text-[10px] text-indigo-400 font-bold uppercase">Fat</span>
                             <span className="block text-sm font-bold text-indigo-800">{result.macros.fat}</span>
                          </div>
                       </div>

                       {/* Ingredients Breakdown */}
                       {result.breakdown && result.breakdown.length > 0 && (
                          <div className="mb-3">
                             <p className="text-[10px] font-bold text-indigo-400 uppercase mb-1">Ingredients</p>
                             <ul className="text-xs text-indigo-800 space-y-1">
                                {result.breakdown.map((item, idx) => (
                                   <li key={idx} className="flex items-start gap-1.5">
                                      <span className="mt-1 w-1 h-1 rounded-full bg-indigo-400 shrink-0"></span>
                                      {item}
                                   </li>
                                ))}
                             </ul>
                          </div>
                       )}

                       {/* Health Tip */}
                       {result.healthTip && (
                          <div className="bg-indigo-100/50 border border-indigo-100 p-2 rounded-lg flex gap-2">
                             <span className="text-indigo-500">💡</span>
                             <p className="text-xs text-indigo-800 italic leading-relaxed">
                                {result.healthTip}
                             </p>
                          </div>
                       )}
                    </div>
                    
                    <div className="flex gap-2">
                       <button 
                         onClick={handleSaveToLog}
                         className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2"
                       >
                         <Check size={16} /> Log Meal
                       </button>
                       <button 
                         onClick={() => { setResult(null); setSelectedImage(null); }}
                         className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-600 px-3 rounded-lg"
                       >
                         Cancel
                       </button>
                    </div>
                 </div>
              )}
           </div>
           
           {/* Macro Donut Chart (Small) */}
           <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-4 text-sm">Today's Macro Split</h3>
              <div className="h-40 relative">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                       <Pie
                          data={getMacroData()}
                          innerRadius={30}
                          outerRadius={45}
                          paddingAngle={5}
                          dataKey="value"
                       >
                         {getMacroData().map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                         ))}
                       </Pie>
                       <RechartsTooltip />
                    </PieChart>
                 </ResponsiveContainer>
                 {/* Center Text */}
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                       <span className="text-xs text-slate-400 block">Total</span>
                       <span className="text-sm font-bold text-slate-800 block">{totalCalories}</span>
                    </div>
                 </div>
              </div>
              <div className="flex justify-center gap-3 mt-2">
                 <div className="flex items-center gap-1 text-[10px] text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span> Protein
                 </div>
                 <div className="flex items-center gap-1 text-[10px] text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Carbs
                 </div>
                 <div className="flex items-center gap-1 text-[10px] text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span> Fat
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default NutritionTracker;
