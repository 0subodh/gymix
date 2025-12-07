import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  IndianRupee, 
  Settings, 
  Wifi, 
  WifiOff, 
  Bot, 
  Menu,
  Activity,
  ShieldCheck,
  UserCog,
  User,
  ShoppingBag,
  Dumbbell,
  Utensils,
  ScanLine,
  X,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { MOCK_MEMBERS } from '../constants';
import { MemberStatus } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  isOffline: boolean;
  toggleOffline: () => void;
  toggleAi: () => void;
  language: string;
}

const Layout: React.FC<LayoutProps> = ({ children, isOffline, toggleOffline, toggleAi, language }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [scanInput, setScanInput] = useState('');
  const [scanResult, setScanResult] = useState<{status: 'success' | 'error' | 'idle', message: string, member?: any}>({ status: 'idle', message: '' });

  // Translations for sidebar
  const translations: Record<string, Record<string, string>> = {
    English: {
      dashboard: 'Dashboard',
      members: 'Members & CRM',
      store: 'Store & Inventory',
      nutrition: 'Nutrition & Diet',
      trainers: 'Trainers & Staff',
      workouts: 'Workout Plans',
      schedule: 'Scheduling',
      financials: 'Financials & GST',
      profile: 'My Profile',
      ai: 'AI Assistant',
    },
    Hindi: {
      dashboard: 'डैशबोर्ड',
      members: 'सदस्य और CRM',
      store: 'स्टोर और इन्वेंटरी',
      nutrition: 'पोषण और आहार',
      trainers: 'प्रशिक्षक और स्टाफ',
      workouts: 'व्यायाम योजना',
      schedule: 'शेड्यूलिंग',
      financials: 'वित्त और GST',
      profile: 'मेरी प्रोफाइल',
      ai: 'AI सहायक',
    },
    Bengali: {
      dashboard: 'ড্যাশবোর্ড',
      members: 'সদস্য এবং CRM',
      store: 'স্টোর এবং ইনভেন্টরি',
      nutrition: 'পুষ্টি এবং ডায়েট',
      trainers: 'প্রশিক্ষক এবং স্টাফ',
      workouts: 'ওয়ার্কআউট পরিকল্পনা',
      schedule: 'সময়সূচী',
      financials: 'আর্থিক এবং GST',
      profile: 'আমার প্রোফাইল',
      ai: 'AI সহকারী',
    },
    Telugu: {
      dashboard: 'డాష్‌బోర్డ్',
      members: 'సభ్యులు & CRM',
      store: 'స్టోర్ & ఇన్వెంటరీ',
      nutrition: 'పోషకాహారం & డైట్',
      trainers: 'శిక్షకులు & సిబ్బంది',
      workouts: 'వ్యాయామ ప్రణాళికలు',
      schedule: 'షెడ్యూలింగ్',
      financials: 'ఆర్థిక & GST',
      profile: 'నా ప్రొఫైల్',
      ai: 'AI అసిస్టెంట్',
    },
    Marathi: {
      dashboard: 'डॅशबोर्ड',
      members: 'सदस्य आणि CRM',
      store: 'स्टोअर आणि इन्व्हेंटरी',
      nutrition: 'पोषण आणि आहार',
      trainers: 'प्रशिक्षक आणि कर्मचारी',
      workouts: 'व्यायाम योजना',
      schedule: 'वेळापत्रक',
      financials: 'आर्थिक आणि GST',
      profile: 'माझी प्रोफाइल',
      ai: 'AI सहाय्यक',
    },
    Tamil: {
      dashboard: 'டாஷ்போர்டு',
      members: 'உறுப்பினர்கள் & CRM',
      store: 'கடை & சரக்கு',
      nutrition: 'ஊட்டச்சத்து & உணவு',
      trainers: 'பயிற்சியாளர்கள்',
      workouts: 'உடற்பயிற்சி திட்டங்கள்',
      schedule: 'அட்டவணை',
      financials: 'நிதி & GST',
      profile: 'என் சுயவிவரம்',
      ai: 'AI உதவியாளர்',
    },
    Urdu: {
      dashboard: 'ڈیش بورڈ',
      members: 'ممبرز اور CRM',
      store: 'اسٹور اور انوینٹری',
      nutrition: 'غذائیت اور غذا',
      trainers: 'ٹرینرز اور عملہ',
      workouts: 'ورزش کے منصوبے',
      schedule: 'شیڈولنگ',
      financials: 'مالیات اور جی ایس ٹی',
      profile: 'میری پروفائل',
      ai: 'AI اسسٹنٹ',
    },
    Gujarati: {
      dashboard: 'ડેશબોર્ડ',
      members: 'સભ્યો અને CRM',
      store: 'સ્ટોર અને ઇન્વેન્ટરી',
      nutrition: 'પોષણ અને આહાર',
      trainers: 'ટ્રેનર્સ અને સ્ટાફ',
      workouts: 'વર્કઆઉટ પ્લાન્સ',
      schedule: 'શેડ્યુલિંગ',
      financials: 'ફાઇનાન્શિયલ અને GST',
      profile: 'મારી પ્રોફાઇલ',
      ai: 'AI સહાયક',
    },
    Kannada: {
      dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      members: 'ಸದಸ್ಯರು & CRM',
      store: 'ಅಂಗಡಿ & ದಾಸ್ತಾನು',
      nutrition: 'ಪೋಷಣೆ & ಆಹಾರ',
      trainers: 'ತರಬೇತುದಾರರು & ಸಿಬ್ಬಂದಿ',
      workouts: 'ವ್ಯಾಯಾಮ ಯೋಜನೆಗಳು',
      schedule: 'ವೇಳಾಪಟ್ಟಿ',
      financials: 'ಹಣಕಾಸು & GST',
      profile: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
      ai: 'AI ಸಹಾಯಕ',
    },
    Malayalam: {
      dashboard: 'ഡാഷ്‌ബോർഡ്',
      members: 'അംഗങ്ങൾ & CRM',
      store: 'സ്റ്റോർ & ഇൻവെന്ററി',
      nutrition: 'പോഷകാഹാരം & ഡയറ്റ്',
      trainers: 'പരിശീലകർ & സ്റ്റാഫ്',
      workouts: 'വർക്ക്ഔട്ട് പ്ലാനുകൾ',
      schedule: 'ഷെഡ്യൂളിംഗ്',
      financials: 'ഫിനാൻഷ്യൽ & GST',
      profile: 'എന്റെ പ്രൊഫൈൽ',
      ai: 'AI അസിസ്റ്റന്റ്',
    }
  };

  const t = translations[language] || translations['English'];

  const navItems = [
    { name: t.dashboard, icon: <LayoutDashboard size={20} />, path: '/dashboard' },
    { name: t.members, icon: <Users size={20} />, path: '/members' },
    { name: t.store, icon: <ShoppingBag size={20} />, path: '/store' },
    { name: t.nutrition, icon: <Utensils size={20} />, path: '/nutrition' },
    { name: t.trainers, icon: <UserCog size={20} />, path: '/trainers' },
    { name: t.workouts, icon: <Dumbbell size={20} />, path: '/workouts' },
    { name: t.schedule, icon: <Calendar size={20} />, path: '/schedule' },
    { name: t.financials, icon: <IndianRupee size={20} />, path: '/financials' },
    { name: t.profile, icon: <User size={20} />, path: '/profile' },
  ];

  const handleCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    const member = MOCK_MEMBERS.find(m => m.id.toLowerCase() === scanInput.toLowerCase() || m.name.toLowerCase().includes(scanInput.toLowerCase()));
    
    if (member) {
      if (member.status === MemberStatus.Active) {
        setScanResult({ 
          status: 'success', 
          message: 'Access Granted', 
          member 
        });
      } else {
        setScanResult({ 
          status: 'error', 
          message: `Access Denied: Member is ${member.status}`, 
          member 
        });
      }
    } else {
      setScanResult({ 
        status: 'error', 
        message: 'Member not found', 
      });
    }
    setScanInput('');
  };

  return (
    <div className="flex w-full min-h-screen bg-slate-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed md:sticky top-0 left-0 z-30 h-screen w-64 bg-slate-900 text-slate-100 flex flex-col transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-slate-700 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Activity className="text-white" size={20} />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">Gymix</h1>
            <p className="text-xs text-slate-400">Enterprise Edition</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
          
          <div className="mt-8 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Modules
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 cursor-not-allowed opacity-60">
             <ShieldCheck size={20} />
             <span>Access Control (Sync)</span>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
           <button 
             onClick={toggleAi}
             className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-3 rounded-lg font-medium shadow-lg hover:shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
           >
             <Bot size={18} />
             <span>{t.ai}</span>
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 md:px-8 shadow-sm">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md"
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-4 ml-auto">
             {/* Check-in Scanner Button */}
             <button 
               onClick={() => { setShowScanner(true); setScanResult({ status: 'idle', message: '' }); }}
               className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-full text-sm font-semibold border border-indigo-200 transition-colors"
             >
               <ScanLine size={16} />
               <span>Check-in</span>
             </button>

             {/* Offline Toggle Simulator */}
             <div className="flex items-center gap-3 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
                <span className="text-xs font-medium text-slate-500 hidden sm:inline">System Mode:</span>
                <button 
                  onClick={toggleOffline}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                    isOffline 
                      ? 'bg-amber-100 text-amber-700 border border-amber-200' 
                      : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                  }`}
                >
                  {isOffline ? <WifiOff size={14} /> : <Wifi size={14} />}
                  {isOffline ? 'Offline Mode' : 'Online'}
                </button>
             </div>
             
             <Link 
               to="/profile"
               className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs border-2 border-white shadow-sm ring-1 ring-slate-100 hover:ring-indigo-300 transition-all cursor-pointer"
               title={t.profile}
             >
               SC
             </Link>
          </div>
        </header>
        
        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
           {isOffline && (
             <div className="mb-6 bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
               <WifiOff className="text-amber-600 mt-0.5" size={20} />
               <div>
                 <h3 className="text-sm font-semibold text-amber-800">You are working offline</h3>
                 <p className="text-sm text-amber-700 mt-1">
                   Changes will be cached locally and synchronized with the Cloud GMS once internet connectivity is restored. Access Control remains operational.
                 </p>
               </div>
             </div>
           )}
           {children}
        </div>
      </main>

      {/* Check-in Scanner Modal */}
      {showScanner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                   <ScanLine size={20} className="text-indigo-600" /> Member Check-in
                </h3>
                <button onClick={() => setShowScanner(false)} className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200">
                   <X size={20} />
                </button>
             </div>
             
             <div className="p-6">
                <form onSubmit={handleCheckIn} className="mb-6">
                   <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Scan QR or Enter Member ID (e.g. M001)" 
                        className="w-full border-2 border-slate-300 rounded-xl px-4 py-3 text-lg font-mono focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all text-center uppercase"
                        value={scanInput}
                        onChange={(e) => setScanInput(e.target.value)}
                        autoFocus
                      />
                      <button 
                         type="submit"
                         className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 rounded-lg font-bold text-sm transition-colors"
                      >
                         Check
                      </button>
                   </div>
                </form>

                <div className="min-h-[160px] flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50 p-4">
                   {scanResult.status === 'idle' && (
                      <div className="text-center text-slate-400">
                         <ScanLine size={48} className="mx-auto mb-2 opacity-20" />
                         <p className="text-sm">Ready to scan...</p>
                      </div>
                   )}
                   
                   {scanResult.status === 'success' && (
                      <div className="text-center animate-in zoom-in duration-300">
                         <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                            <CheckCircle2 size={32} />
                         </div>
                         <h4 className="text-xl font-bold text-emerald-700">{scanResult.message}</h4>
                         {scanResult.member && (
                            <div className="mt-2 text-slate-600">
                               <p className="font-semibold text-lg">{scanResult.member.name}</p>
                               <p className="text-xs uppercase tracking-wide bg-slate-200 inline-block px-2 py-0.5 rounded mt-1">{scanResult.member.plan}</p>
                            </div>
                         )}
                      </div>
                   )}

                   {scanResult.status === 'error' && (
                      <div className="text-center animate-in zoom-in duration-300">
                         <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-3">
                            <AlertCircle size={32} />
                         </div>
                         <h4 className="text-xl font-bold text-rose-700">{scanResult.message}</h4>
                         {scanResult.member && (
                            <p className="mt-2 font-semibold text-slate-700">{scanResult.member.name}</p>
                         )}
                      </div>
                   )}
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;